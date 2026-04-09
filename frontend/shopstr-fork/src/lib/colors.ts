// =============================================
// TIANGUIS BITCOIN MÉRIDA - COLOR SYSTEM
// =============================================
// Identidad visual: Bitcoin + Cultura Yucateca

export const colors = {
  // =============================================
  // BRAND COLORS
  // =============================================
  brand: {
    primary: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74',
      400: '#fb923c',
      500: '#f97316',   // Bitcoin Orange Principal
      600: '#ea580c',
      700: '#c2410c',
      800: '#9a3412',
      900: '#7c2d12',
    },
    secondary: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',   // Verde Yucatán / Maya
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d',
    },
    accent: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',   // Azul Mérida / Caribe
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
    },
  },

  // =============================================
  // NEUTRAL / GRAY SCALE
  // =============================================
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0a0a0a',
  },

  // =============================================
  // SEMANTIC COLORS
  // =============================================
  status: {
    success: {
      light: '#dcfce7',
      main: '#22c55e',
      dark: '#15803d',
    },
    warning: {
      light: '#fef3c7',
      main: '#f59e0b',
      dark: '#b45309',
    },
    error: {
      light: '#fee2e2',
      main: '#ef4444',
      dark: '#b91c1c',
    },
    info: {
      light: '#dbeafe',
      main: '#3b82f6',
      dark: '#1d4ed8',
    },
  },

  // =============================================
  // BACKGROUND & SURFACES
  // =============================================
  background: {
    default: '#ffffff',
    paper: '#fafafa',
    subtle: '#f5f5f5',
    dark: '#171717',
  },

  // =============================================
  // TEXT
  // =============================================
  text: {
    primary: '#171717',
    secondary: '#525252',
    tertiary: '#737373',
    muted: '#a3a3a3',
    inverse: '#ffffff',
    bitcoin: '#f97316',
  },

  // =============================================
  // BORDERS & DIVIDERS
  // =============================================
  border: {
    light: '#e5e5e5',
    main: '#d4d4d4',
    dark: '#a3a3a3',
  },

  // =============================================
  // BITCOIN & LIGHTNING SPECIFIC
  // =============================================
  bitcoin: {
    orange: '#f97316',
    classic: '#f7931a',
    yellow: '#ffb300',
  },

  lightning: {
    yellow: '#f7931a',
    purple: '#8b5cf6',
    blue: '#3b82f6',
  },

  // =============================================
  // DARK MODE (Preparado para futuro)
  // =============================================
  dark: {
    background: {
      default: '#0a0a0a',
      paper: '#171717',
      subtle: '#262626',
    },
    text: {
      primary: '#f5f5f5',
      secondary: '#d4d4d4',
      tertiary: '#a3a3a3',
    },
  },
} as const;

// =============================================
// TYPES
// =============================================
export type BrandColor = keyof typeof colors.brand;
export type StatusColor = keyof typeof colors.status;
export type ColorPalette = typeof colors;
export type ColorKey = keyof ColorPalette;

export default colors;