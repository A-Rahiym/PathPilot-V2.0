import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Languages } from 'lucide-react-native';
import { colors, typography, spacing, borderRadius } from '../../../theme';

interface Props {
  language?: string;
}

export default function HomeLanguageFooter({ language = 'English' }: Props) {
  return (
    <View style={styles.container}>
      <Languages size={16} color={colors.textSecondary} style={styles.icon} />
      <Text style={styles.label}>Language: {language}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    backgroundColor: colors.surfaceMid,
    borderRadius: borderRadius.medium,
    paddingHorizontal: spacing.md,
  },
  icon: {
    marginRight: spacing.sm,
  },
  label: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
});
