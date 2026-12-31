export const COLORS = {
  background: '#0a0a0f',
  surface: '#13131a',
  surfaceAlt: '#1c1c27',
  border: '#2a2a3d',
  primary: '#4f8ef7',
  primaryDark: '#2e5fc2',
  accent: '#e84545',
  accentOrange: '#f78c4f',
  accentYellow: '#f7c44f',
  accentGreen: '#4fc287',
  text: '#e8e8f0',
  textMuted: '#8888a8',
  textDim: '#555570',
  white: '#ffffff',
  black: '#000000',
  danger: '#e84545',
  warning: '#f7c44f',
  success: '#4fc287',
  info: '#4f8ef7',
  drawerBackground: '#0d0d16',
  headerBackground: '#13131a',
  tabBackground: '#13131a',
  tabActive: '#4f8ef7',
  tabInactive: '#555570',
  cardShadow: 'rgba(0, 0, 0, 0.6)',
  overlay: 'rgba(0, 0, 0, 0.7)',
};

export const SEVERITY = {
  CRITICAL: {
    label: 'Critical',
    color: '#e84545',
    bgColor: 'rgba(232, 69, 69, 0.15)',
    level: 4,
  },
  HIGH: {
    label: 'High',
    color: '#f7764f',
    bgColor: 'rgba(247, 118, 79, 0.15)',
    level: 3,
  },
  MEDIUM: {
    label: 'Medium',
    color: '#f7c44f',
    bgColor: 'rgba(247, 196, 79, 0.15)',
    level: 2,
  },
  LOW: {
    label: 'Low',
    color: '#4fc287',
    bgColor: 'rgba(79, 194, 135, 0.15)',
    level: 1,
  },
};

export const CRIME_TYPES = [
  'Theft',
  'Assault',
  'Vandalism',
  'Burglary',
  'Robbery',
  'Fraud',
  'Drug Activity',
  'Suspicious Activity',
  'Vehicle Break-In',
  'Trespassing',
];

export const ZONES = [
  'Downtown',
  'Northside',
  'Southside',
  'Eastside',
  'Westside',
  'Midtown',
  'Harbor District',
  'University Area',
  'Industrial Zone',
  'Suburb North',
];

export const FONTS = {
  regular: { fontWeight: '400' },
  medium: { fontWeight: '500' },
  semibold: { fontWeight: '600' },
  bold: { fontWeight: '700' },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  round: 999,
};
