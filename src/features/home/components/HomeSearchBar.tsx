import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Search, Mic } from 'lucide-react-native';
import { colors, typography, borderRadius } from '../../../theme';

interface Props {
  value?: string;
  onChangeText?: (text: string) => void;
  onMicPress?: () => void;
}

export default function HomeSearchBar({ value, onChangeText, onMicPress }: Props) {
  return (
    <View style={styles.container}>
      <Search size={20} color={colors.textSecondary} style={styles.searchIcon} />
      <TextInput
        style={styles.input}
        placeholder="Search destination..."
        placeholderTextColor={colors.textSecondary}
        value={value}
        onChangeText={onChangeText}
        accessibilityLabel="Search destination"
      />
      <TouchableOpacity style={styles.micButton} onPress={onMicPress} accessibilityLabel="Search by voice">
        <Mic size={20} color={colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    backgroundColor: colors.surfaceMid,
    borderRadius: borderRadius.medium,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    ...typography.bodyMedium,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  micButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
