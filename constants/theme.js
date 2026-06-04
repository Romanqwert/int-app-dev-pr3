/**
 * Theme Constants — Blue & Beige Premium Dark Theme
 * =================================================
 */

export const COLORS = {
  // Primary Blues
  primary: '#1E3A8A',
  primaryLight: '#3B82F6',
  primaryBright: '#2563EB',
  primaryGlow: 'rgba(59, 130, 246, 0.3)',

  // Beige / Gold accents
  secondary: '#D4A574',
  accent: '#C8956C',
  beigeLight: '#F5E6D3',
  beigeDark: '#A0845C',
  gold: '#E8C17B',

  // Backgrounds
  background: '#0C1B33',
  surface: '#152238',
  card: '#1C2D4A',
  cardAlt: '#1A2740',

  // Text
  textPrimary: '#FFF8F0',
  textSecondary: '#C4B5A0',
  textMuted: '#7A8BA0',

  // Status
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',

  // Tab Bar
  tabBarBackground: '#0A1628',
  tabBarBorder: '#1C2D4A',
  tabActive: '#3B82F6',
  tabInactive: '#5A6A80',

  // Gradients
  gradientStart: '#1E3A8A',
  gradientEnd: '#3B82F6',
  gradientBeige: '#D4A574',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONT_SIZES = {
  xs: 11,
  sm: 13,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 28,
  xxxl: 36,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const SHADOWS = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  button: {
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  glow: {
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
};
