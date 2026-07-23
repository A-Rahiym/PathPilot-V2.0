import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Mic, Navigation, MapPin, Eye } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import Geolocation from '@react-native-community/geolocation';
import HomeAppBar from '../features/home/components/HomeAppBar';
import HomeSearchBar from '../features/home/components/HomeSearchBar';
import SearchSuggestions from '../features/home/components/SearchSuggestions';
import HomeActionCard from '../features/home/components/HomeActionCard';
import HomeLanguageFooter from '../features/home/components/HomeLanguageFooter';
import { speechToText } from '../services/SpeechToTextService';
import { fetchAutocomplete, fetchPlaceDetails } from '../services/placesApi';
import type { PlaceSuggestion } from '../services/placesApi';
import { colors, typography, spacing } from '../theme';

export default function Home() {
  const navigation = useNavigation<any>();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(0);

  const toggleListening = async () => {
    if (isListening) {
      await speechToText.stopListening();
    } else {
      await speechToText.startListening();
    }
  };

  useEffect(() => {
    Geolocation.getCurrentPosition(
      (pos) => setUserLocation({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      }),
      () => {},
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }, []);

  useEffect(() => {
    speechToText.setCallbacks({
      onResult: (text) => {
        setTranscript(text);
        setQuery(text);
      },
      onStart: () => setIsListening(true),
      onEnd: () => setIsListening(false),
      onError: () => setIsListening(false),
    });
    return () => { speechToText.destroy(); };
  }, []);

  const handleChangeText = useCallback((text: string) => {
    setQuery(text);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      const results = await fetchAutocomplete(text, userLocation ?? undefined);
      setSuggestions(results);
    }, 300);
  }, [userLocation]);

  const handleSelectSuggestion = useCallback(async (suggestion: PlaceSuggestion) => {
    setSuggestions([]);
    setQuery(suggestion.description);
    const details = await fetchPlaceDetails(suggestion.place_id);
    console.log('Place details:', details);
    if (details) {
      navigation.navigate('Navigation', {
        destination: details.formatted_address,
        latitude: details.latitude,
        longitude: details.longitude,
      });
    }
  }, [navigation]);

  return (
    <View style={styles.container}>
      <HomeAppBar />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <HomeSearchBar value={query} onChangeText={handleChangeText} onMicPress={toggleListening} />
        <SearchSuggestions suggestions={suggestions} onSelect={handleSelectSuggestion} />

        <View style={styles.micSection}>
          <TouchableOpacity>
            <View style={[styles.micCircle, isListening && styles.micCircleActive]}>
              <Mic size={48} color={colors.textPrimary} />
            </View>
          </TouchableOpacity>
          <Text style={styles.micLabel}>{isListening ? 'Listening...' : transcript || 'Tap the microphone to speak'}</Text>
        </View>

        <View style={styles.cardsContainer}>
          <HomeActionCard
            icon={Navigation}
            title="Start Navigation"
            subtitle="Begin your journey"
            onPress={() => navigation.navigate('Navigation')}
          />
          <HomeActionCard
            icon={MapPin}
            title="Where Am I?"
            subtitle="Check your current location"
          />
          <HomeActionCard
            icon={Eye}
            title="Object Detection"
            subtitle="Detect obstacles ahead"
          />
        </View>

        <HomeLanguageFooter />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceDark,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  micSection: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  micCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  micCircleActive: {
    backgroundColor: colors.accent,
  },
  micLabel: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  cardsContainer: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
});
