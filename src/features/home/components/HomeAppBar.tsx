import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Settings } from 'lucide-react-native';
import { colors, typography, spacing } from '../../../theme';

interface Props {
  onSettingsPress?: () => void;
}

export default function HomeAppBar({ onSettingsPress }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.spacer} />
      <Text style={styles.title}>PATH PILOT</Text>
      <TouchableOpacity
        style={styles.settingsButton}
        onPress={onSettingsPress}
        accessibilityLabel="Open settings"
      >
        <Settings size={24} color={colors.textPrimary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surfaceDark,
  },
  spacer: {
    width: 48,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    ...typography.titleLarge,
    color: colors.textPrimary,
  },
  settingsButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
