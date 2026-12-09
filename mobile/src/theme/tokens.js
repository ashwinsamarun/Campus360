import { Platform } from 'react-native';

/**
 * Lumos Academic Intelligence — CELESTIAL GLASS Design System Tokens
 *
 * Dark Mode: Rich midnight-navy atmosphere with sapphire, indigo, and champagne ambient depth.
 * Light Mode: Frosted airy alabaster surfaces with exact layout and visual hierarchy parity.
 * Role Accents: Distinct icon/indicator/active-state identity per role without screen color-flooding.
 */

export const ROLE_ACCENTS = {
  student: {
    name: 'Sapphire',
    dark: '#60A5FA',
    light: '#2563EB',
    bgDark: 'rgba(96, 165, 250, 0.16)',
    bgLight: 'rgba(37, 99, 235, 0.11)',
    borderDark: 'rgba(96, 165, 250, 0.36)',
    borderLight: 'rgba(37, 99, 235, 0.28)',
    onAccentDark: '#060913',
    onAccentLight: '#FFFFFF',
  },
  faculty_teacher: {
    name: 'Sky Blue',
    dark: '#38BDF8',
    light: '#0284C7',
    bgDark: 'rgba(56, 189, 248, 0.16)',
    bgLight: 'rgba(2, 132, 199, 0.11)',
    borderDark: 'rgba(56, 189, 248, 0.36)',
    borderLight: 'rgba(2, 132, 199, 0.28)',
    onAccentDark: '#060913',
    onAccentLight: '#FFFFFF',
  },
  faculty: {
    name: 'Sky Blue',
    dark: '#38BDF8',
    light: '#0284C7',
    bgDark: 'rgba(56, 189, 248, 0.16)',
    bgLight: 'rgba(2, 132, 199, 0.11)',
    borderDark: 'rgba(56, 189, 248, 0.36)',
    borderLight: 'rgba(2, 132, 199, 0.28)',
    onAccentDark: '#060913',
    onAccentLight: '#FFFFFF',
  },
  class_tutor: {
    name: 'Amber',
    dark: '#F59E0B',
    light: '#D97706',
    bgDark: 'rgba(245, 158, 11, 0.16)',
    bgLight: 'rgba(217, 119, 6, 0.11)',
    borderDark: 'rgba(245, 158, 11, 0.36)',
    borderLight: 'rgba(217, 119, 6, 0.28)',
    onAccentDark: '#060913',
    onAccentLight: '#FFFFFF',
  },
  mentor: {
    name: 'Lavender',
    dark: '#A78BFA',
    light: '#7C3AED',
    bgDark: 'rgba(167, 139, 250, 0.16)',
    bgLight: 'rgba(124, 58, 237, 0.11)',
    borderDark: 'rgba(167, 139, 250, 0.36)',
    borderLight: 'rgba(124, 58, 237, 0.28)',
    onAccentDark: '#060913',
    onAccentLight: '#FFFFFF',
  },
  admin: {
    name: 'Champagne Gold',
    dark: '#D4AF37',
    light: '#B78922',
    bgDark: 'rgba(212, 175, 55, 0.16)',
    bgLight: 'rgba(183, 137, 34, 0.12)',
    borderDark: 'rgba(212, 175, 55, 0.36)',
    borderLight: 'rgba(183, 137, 34, 0.30)',
    onAccentDark: '#060913',
    onAccentLight: '#FFFFFF',
  },
};

export function getRoleAccent(role, isDark = true) {
  const entry = ROLE_ACCENTS[role] || ROLE_ACCENTS.student;
  return {
    name: entry.name,
    color: isDark ? entry.dark : entry.light,
    rawDark: entry.dark,
    bg: isDark ? entry.bgDark : entry.bgLight,
    border: isDark ? entry.borderDark : entry.borderLight,
    onAccent: isDark ? entry.onAccentDark : entry.onAccentLight,
  };
}

export const lightColors = {
  // Canvas & Atmospheric Backgrounds
  background: 'transparent',
  canvas: '#EAF2F6',
  canvasMisty: '#DCE8F0',
  backgroundOverlay: 'rgba(240, 246, 250, 0.36)',
  backgroundGradient: ['rgba(244, 248, 252, 0.48)', 'rgba(226, 238, 246, 0.56)', 'rgba(235, 243, 249, 0.66)'],
  surface: 'rgba(255, 255, 255, 0.78)',
  surfaceSecondary: 'rgba(255, 255, 255, 0.58)',
  surfaceSubtle: 'rgba(255, 255, 255, 0.48)',
  surfaceHighlight: 'rgba(255, 255, 255, 0.90)',
  surfaceElevated: 'rgba(255, 255, 255, 0.88)',
  surfaceBorder: 'rgba(255, 255, 255, 0.85)',
  surfaceVariant: '#E4EEF4',
  mutedBlue: '#C8DAE6',
  mistBlue: '#DCEAF2',

  // Hybrid Glassmorphism Tiers (Strong Hero > Medium Metric/Info > Subtle List)
  glassHero: 'rgba(255, 255, 255, 0.88)',
  glassMedium: 'rgba(255, 255, 255, 0.76)',
  glassSubtle: 'rgba(255, 255, 255, 0.62)',
  glassSurface: 'rgba(255, 255, 255, 0.76)',
  glassSurfaceElevated: 'rgba(255, 255, 255, 0.88)',
  glassSurfaceHero: 'rgba(255, 255, 255, 0.88)',
  glassBorder: 'rgba(255, 255, 255, 0.92)',
  glassBorderHero: 'rgba(59, 130, 246, 0.28)',
  glassBorderSubtle: 'rgba(203, 213, 225, 0.58)',
  glassHighlight: 'rgba(255, 255, 255, 0.96)',
  glassSheen: ['rgba(255, 255, 255, 0.58)', 'rgba(255, 255, 255, 0.10)', 'rgba(255, 255, 255, 0.30)'],

  // Core Brand & Accents
  primary: '#0F172A',
  primaryContainer: '#1E293B',
  primaryLight: 'rgba(15, 23, 42, 0.06)',
  onPrimary: '#FFFFFF',

  // Atmospheric Accents
  accent: '#2563EB',
  accentBlue: '#3B82F6',
  accentSky: '#0284C7',
  accentLavender: '#7C3AED',
  accentMint: '#059669',
  accentGold: '#C9A23F',
  accentLight: 'rgba(59, 130, 246, 0.12)',
  accentSilver: '#64748B',
  accentGoldBg: 'rgba(201, 162, 63, 0.12)',
  accentGoldBorder: 'rgba(201, 162, 63, 0.34)',
  accentGoldText: '#8A6712',
  accentMuted: 'rgba(37, 99, 235, 0.10)',

  // Semantic Status
  emerald: '#059669',
  success: '#059669',
  successBg: 'rgba(5, 150, 105, 0.12)',
  successBorder: 'rgba(5, 150, 105, 0.28)',
  warning: '#D97706',
  amber: '#D97706',
  warningBg: 'rgba(217, 119, 6, 0.12)',
  warningBorder: 'rgba(217, 119, 6, 0.28)',
  warningText: '#92400E',
  danger: '#DC2626',
  dangerBg: 'rgba(220, 38, 38, 0.11)',
  dangerBorder: 'rgba(220, 38, 38, 0.26)',
  dangerText: '#B91C1C',

  // Typography Hierarchy
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  textInverse: '#FFFFFF',

  // Floating Dock & Header Capsule (Opaque surface prevents content bleed-through)
  navBarBg: '#F9FCFF',
  navBarBorder: 'rgba(203, 213, 225, 0.72)',
  navBarActive: '#0F172A',
  navBarInactive: '#64748B',
  navBarIndicator: 'rgba(37, 99, 235, 0.11)',
  tabBarBg: '#F9FCFF',
  tabBarBorder: 'rgba(203, 213, 225, 0.72)',
  tabBarActive: '#0F172A',
  tabBarInactive: '#64748B',

  // Card, Borders & Shadows
  cardBorder: 'rgba(255, 255, 255, 0.85)',
  borderSubtle: 'rgba(148, 163, 184, 0.28)',
  shadow: '#1A353F',
  toastBg: 'rgba(15, 23, 42, 0.94)',
  toastText: '#FFFFFF',
};

export const darkColors = {
  // Canvas & Atmospheric Backgrounds (Rich Midnight Navy Atmosphere)
  background: 'transparent',
  canvas: '#050814',
  canvasMisty: '#0B1328',
  backgroundOverlay: 'rgba(5, 9, 22, 0.70)',
  backgroundGradient: ['rgba(12, 24, 54, 0.56)', 'rgba(6, 11, 26, 0.78)', 'rgba(4, 7, 18, 0.90)'],
  surface: 'rgba(15, 24, 46, 0.62)',
  surfaceSecondary: 'rgba(11, 18, 36, 0.48)',
  surfaceSubtle: 'rgba(255, 255, 255, 0.06)',
  surfaceHighlight: 'rgba(148, 187, 255, 0.12)',
  surfaceElevated: 'rgba(21, 34, 62, 0.76)',
  surfaceBorder: 'rgba(186, 214, 255, 0.22)',
  surfaceVariant: '#0E162B',
  mutedBlue: '#172442',
  mistBlue: '#0C1428',

  // Hybrid Glassmorphism Tiers (Strong Hero > Medium Metric/Info > Subtle List)
  glassHero: 'rgba(22, 35, 66, 0.76)',
  glassMedium: 'rgba(15, 24, 46, 0.62)',
  glassSubtle: 'rgba(11, 18, 36, 0.46)',
  glassSurface: 'rgba(15, 24, 46, 0.60)',
  glassSurfaceElevated: 'rgba(22, 35, 66, 0.76)',
  glassSurfaceHero: 'rgba(20, 33, 62, 0.74)',
  glassBorder: 'rgba(186, 214, 255, 0.28)',
  glassBorderHero: 'rgba(130, 190, 255, 0.44)',
  glassBorderSubtle: 'rgba(186, 214, 255, 0.14)',
  glassHighlight: 'rgba(218, 236, 255, 0.34)',
  glassSheen: ['rgba(200, 224, 255, 0.16)', 'rgba(255, 255, 255, 0.02)', 'rgba(212, 175, 55, 0.07)'],

  // Core Brand & Accents
  primary: '#F8FAFC',
  primaryContainer: '#1E293B',
  primaryLight: 'rgba(248, 250, 252, 0.10)',
  onPrimary: '#050814',

  // Atmospheric Accents (Sapphire, Sky Blue, Lavender & Champagne Gold)
  accent: '#60A5FA',
  accentBlue: '#60A5FA',
  accentSky: '#38BDF8',
  accentLavender: '#A78BFA',
  accentMint: '#34D399',
  accentGold: '#D4AF37',
  accentLight: 'rgba(96, 165, 250, 0.16)',
  accentSilver: '#9AA8C7',
  accentGoldBg: 'rgba(212, 175, 55, 0.15)',
  accentGoldBorder: 'rgba(212, 175, 55, 0.34)',
  accentGoldText: '#E6C67A',
  accentMuted: 'rgba(96, 165, 250, 0.14)',

  // Semantic Status
  emerald: '#34D399',
  success: '#34D399',
  successBg: 'rgba(52, 211, 153, 0.15)',
  successBorder: 'rgba(52, 211, 153, 0.32)',
  warning: '#F59E0B',
  amber: '#F59E0B',
  warningBg: 'rgba(245, 158, 11, 0.15)',
  warningBorder: 'rgba(245, 158, 11, 0.32)',
  warningText: '#FCD34D',
  danger: '#F87171',
  dangerBg: 'rgba(248, 113, 113, 0.15)',
  dangerBorder: 'rgba(248, 113, 113, 0.32)',
  dangerText: '#FCA5A5',

  // Typography Hierarchy
  textPrimary: '#F8FAFC',
  textSecondary: '#A8B6D1',
  textMuted: '#7A8BA8',
  textInverse: '#050814',

  // Floating Dock & Header Capsule (Opaque midnight surface prevents bleed-through)
  navBarBg: '#0B1326',
  navBarBorder: 'rgba(186, 214, 255, 0.28)',
  navBarActive: '#F8FAFC',
  navBarInactive: '#7A8BA8',
  navBarIndicator: 'rgba(96, 165, 250, 0.20)',
  tabBarBg: '#0B1326',
  tabBarBorder: 'rgba(186, 214, 255, 0.28)',
  tabBarActive: '#F8FAFC',
  tabBarInactive: '#7A8BA8',

  // Card, Borders & Shadows
  cardBorder: 'rgba(186, 214, 255, 0.20)',
  borderSubtle: 'rgba(186, 214, 255, 0.13)',
  shadow: '#000000',
  toastBg: 'rgba(13, 21, 42, 0.96)',
  toastText: '#F8FAFC',
};

export const typography = {
  h1: { fontSize: 27, fontWeight: '700', letterSpacing: -0.6, lineHeight: 33 },
  h2: { fontSize: 20, fontWeight: '700', letterSpacing: -0.4, lineHeight: 26 },
  h3: { fontSize: 16, fontWeight: '600', letterSpacing: -0.2, lineHeight: 22 },
  bodyLarge: { fontSize: 15, fontWeight: '500', lineHeight: 22 },
  bodyMedium: { fontSize: 13.5, fontWeight: '400', lineHeight: 19 },
  bodySmall: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
  caption: { fontSize: 11, fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' },
  statHero: { fontSize: 34, fontWeight: '800', letterSpacing: -1.0 },
  badge: { fontSize: 11, fontWeight: '600', letterSpacing: 0.2 },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32,
  cardPadding: 18,
  screenPadding: 20,
  sectionGap: 20,
};

export const radii = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  card: 24,
  xxl: 30,
  pill: 9999,
};

export const shadows = {
  soft: Platform.select({
    ios: {
      shadowColor: '#020617',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.16,
      shadowRadius: 18,
    },
    android: {
      elevation: 0,
    },
    default: {
      shadowColor: '#020617',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 18,
      elevation: 0,
    },
  }),
  floatingNav: Platform.select({
    ios: {
      shadowColor: '#020617',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.24,
      shadowRadius: 22,
    },
    android: {
      elevation: 0,
    },
    default: {
      shadowColor: '#020617',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.20,
      shadowRadius: 22,
      elevation: 0,
    },
  }),
  elevatedCard: Platform.select({
    ios: {
      shadowColor: '#020617',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.20,
      shadowRadius: 20,
    },
    android: {
      elevation: 0,
    },
    default: {
      shadowColor: '#020617',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.16,
      shadowRadius: 20,
      elevation: 0,
    },
  }),
};
