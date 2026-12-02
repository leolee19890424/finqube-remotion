export const WIDTH = 720;
export const HEIGHT = 1280;
export const FPS = 60;
export const TOTAL_FRAMES = 2722;

export const FONT_FAMILY =
  'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const COLORS = {
  // Light ambient
  lightBg: '#FAFFF5',
  lightInk: '#0D140E',
  lightMuted: '#657367',
  highlightStrip: '#D9FA9E',

  // Dark ambient
  darkBg: '#041C10',
  darkBgDeep: '#02120A',
  darkGlow1: 'rgba(42, 138, 56, 0.45)',
  darkGlow2: 'rgba(146, 232, 66, 0.22)',
  darkGlow3: 'rgba(20, 92, 42, 0.5)',

  // Accents
  lime: '#B6F54B',
  limeBright: '#C9FF5E',
  limeStrong: '#9CE62E',
  limeText: '#9EEB34',
  emerald: '#2AD063',
  emeraldDark: '#169C46',
  forestBtn: '#0E3B22',
  forestBtnText: '#F4FFF7',

  // UI
  cardWhite: '#FFFFFF',
  cardDark: '#0C120D',
  cardDarkPanel: '#121B13',
  borderDark: 'rgba(255,255,255,0.08)',
  borderLight: 'rgba(13,20,14,0.08)',
  negativeRed: '#E35B5B',
};

// Exact scene boundaries aligned to reference cuts (60fps)
export const SCENES = {
  hook: {from: 0, duration: 210}, // 0.00s - 3.50s
  pain: {from: 210, duration: 270}, // 3.50s - 8.00s
  funnel: {from: 480, duration: 240}, // 8.00s - 12.00s
  darkDash: {from: 720, duration: 228}, // 12.00s - 15.80s
  builtFor: {from: 948, duration: 192}, // 15.80s - 19.00s
  features: {from: 1140, duration: 360}, // 19.00s - 25.00s
  simpleWorkspace: {from: 1500, duration: 150}, // 25.00s - 27.50s
  bestPart: {from: 1650, duration: 90}, // 27.50s - 29.00s
  freeUpgrade: {from: 1740, duration: 180}, // 29.00s - 32.00s
  pricing: {from: 1920, duration: 270}, // 32.00s - 36.50s
  lifetime: {from: 2190, duration: 130}, // 36.50s - 38.67s
  waitlist: {from: 2320, duration: 402}, // 38.67s - 45.37s
} as const;
