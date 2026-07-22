import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { MapPin } from 'lucide-react-native';
import type { PlaceSuggestion } from '../../../services/placesApi';
import { colors, typography, spacing, borderRadius } from '../../../theme';

interface Props {
  suggestions: PlaceSuggestion[];
  onSelect: (suggestion: PlaceSuggestion) => void;
}

export default function SearchSuggestions({ suggestions, onSelect }: Props) {
  if (suggestions.length === 0) return null;

  return (
    <View style={styles.container}>
      <FlatList
        data={suggestions}
        keyExtractor={(item) => item.place_id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => onSelect(item)}
            accessibilityLabel={item.description}
          >
            <MapPin size={18} color={colors.textSecondary} />
            <Text style={styles.text} numberOfLines={2}>
              {item.description}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceMid,
    borderRadius: borderRadius.medium,
    marginTop: spacing.xs,
    maxHeight: 240,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  text: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    flex: 1,
  },
});
