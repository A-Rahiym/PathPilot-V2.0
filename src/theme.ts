export const colors = {
  primary: '#1566EB',
  primaryDark: '#0D47A1',
  accent: '#00BCD4',

  surfaceDark: '#1A1A2E',
  surfaceMid: '#232323',
  surfaceLight: '#F5F5F5',
  divider: 'rgba(255,255,255,0.12)',

  textPrimary: '#FFFFFF',
  textSecondary: '#B0B0B0',
  textDark: '#1A1A2E',
  textMuted: '#757575',

  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',

  focusRing: '#FFD600',
} as const;

export const typography = {
  displayLarge: { fontSize: 32, fontWeight: '700' as const, letterSpacing: -0.5, lineHeight: 40 },
  headlineLarge: { fontSize: 28, fontWeight: '600' as const, letterSpacing: -0.25, lineHeight: 36 },
  headlineMedium: { fontSize: 24, fontWeight: '600' as const, letterSpacing: 0, lineHeight: 32 },
  titleLarge: { fontSize: 20, fontWeight: '500' as const, letterSpacing: 0.15, lineHeight: 28 },
  titleMedium: { fontSize: 18, fontWeight: '500' as const, letterSpacing: 0.15, lineHeight: 26 },
  bodyLarge: { fontSize: 18, fontWeight: '400' as const, letterSpacing: 0.5, lineHeight: 28 },
  bodyMedium: { fontSize: 16, fontWeight: '400' as const, letterSpacing: 0.5, lineHeight: 24 },
  bodySmall: { fontSize: 14, fontWeight: '400' as const, letterSpacing: 0.25, lineHeight: 20 },
  labelLarge: { fontSize: 16, fontWeight: '500' as const, letterSpacing: 0.5, lineHeight: 24 },
  labelSmall: { fontSize: 12, fontWeight: '500' as const, letterSpacing: 0.5, lineHeight: 16 },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const borderRadius = {
  none: 0,
  small: 8,
  medium: 12,
  large: 16,
  full: 999,
} as const;

export const elevation = {
  none: 0,
  low: 2,
  medium: 6,
  high: 12,
} as const;

export const opacity = {
  solid: 1,
  high: 0.8,
  medium: 0.6,
  low: 0.2,
  none: 0,
} as const;
