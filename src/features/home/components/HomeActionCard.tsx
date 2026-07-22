import React, { type ComponentType } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { LucideProps } from 'lucide-react-native';
import { ChevronRight } from 'lucide-react-native';
import { colors, typography, spacing, borderRadius } from '../../../theme';

interface Props {
  icon: ComponentType<LucideProps>;
  title: string;
  subtitle: string;
  onPress?: () => void;
}

export default function HomeActionCard({ icon: Icon, title, subtitle, onPress }: Props) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${subtitle}`}
    >
      <Icon size={24} color={colors.textPrimary} style={styles.icon} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <ChevronRight size={16} color={colors.textPrimary} style={styles.chevron} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 80,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.large,
  },
  icon: {
    marginRight: spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    ...typography.titleMedium,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    opacity: 0.7,
  },
  chevron: {
    marginLeft: spacing.sm,
    opacity: 0.6,
  },
});
