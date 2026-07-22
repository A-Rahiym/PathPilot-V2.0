import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, Navigation as NavIcon } from 'lucide-react-native';
import Geolocation from '@react-native-community/geolocation';
import type { RootStackParamList } from '../navigation/types';
import AppMapView from '../features/map/components/MapView';
import MyLocationButton from '../features/map/components/MyLocationButton';
import StatusBar from '../components/StatusBar';
import { useMapController } from '../features/map/hooks/useMapController';
import { useAppDispatch } from '../store/hooks';
import { setCenter, setUserLocation } from '../features/map/mapSlice';
import { colors, typography, spacing, borderRadius } from '../theme';

export default function Navigation() {
  const navigation = useNavigation();
  const route = useRoute();
  const { destination, latitude, longitude } =
    (route.params as RootStackParamList['Navigation']) ?? {};
  const { animateTo, addMarker } = useMapController();
  const dispatch = useAppDispatch();

  console.log('Navigation params:', { destination, latitude, longitude });

  useEffect(() => {
    Geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        dispatch(setCenter({ latitude, longitude }));
        dispatch(setUserLocation({ latitude, longitude }));
      },
      () => {},
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }, [dispatch]);

  useEffect(() => {
    if (latitude != null && longitude != null) {
      animateTo(latitude, longitude);
      addMarker(latitude, longitude, destination);
    }
  }, [latitude, longitude, destination, animateTo, addMarker]);



  return (
    <View style={styles.container}>
      <AppMapView style={styles.map} />

      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          accessibilityLabel="Go back"
        >
          <ArrowLeft size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.statusBarWrapper}>
          <StatusBar />
        </View>
      </View>

      <MyLocationButton style={styles.locateButton} />

      {destination && (
        <View style={styles.bottomCard}>
          <View style={styles.destInfo}>
            <NavIcon size={20} color={colors.primary} />
            <Text style={styles.destText} numberOfLines={2}>
              {destination}
            </Text>
          </View>
          <TouchableOpacity style={styles.startButton} accessibilityLabel="Start navigation">
            <Text style={styles.startButtonText}>Start</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surfaceDark,
    paddingTop: spacing.xl + 40, // Adjust for status bar height
  },
  content: {
  },
  map: {
    flex: 1,
    paddingTop: spacing.xl + 40, 
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 40, // Adjust for status bar height
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  locateButton: {
    position: 'absolute',
    bottom: 180,
    right: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceMid,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBarWrapper: {
    flex: 1,
  },
  bottomCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surfaceMid,
    borderTopLeftRadius: borderRadius.large,
    borderTopRightRadius: borderRadius.large,
    padding: spacing.md,
    gap: spacing.sm,
  },
  destInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  destText: {
    ...typography.bodyLarge,
    color: colors.textPrimary,
    flex: 1,
  },
  startButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.medium,
    alignItems: 'center',
  },
  startButtonText: {
    ...typography.labelLarge,
    color: colors.textPrimary,
  },
});