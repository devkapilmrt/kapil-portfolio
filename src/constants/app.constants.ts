/** App-wide constants that are not portfolio content. */
export const APP = {
  introStorageKey: 'kk-portfolio-intro-seen',
  commandPaletteShortcut: 'k',
  loaderDurationMs: 1150,
  loaderReducedMotionDurationMs: 320,
  copyFeedbackDurationMs: 2000,
  sectionScrollRetryMs: 80,
  sectionScrollRetries: 24,
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export const Z_INDEX = {
  nav: 50,
  mobileMenu: 60,
  progress: 90,
  cursor: 120,
  palette: 150,
  loader: 200,
  skipLink: 250,
} as const;

export const DURATIONS = {
  fast: 150,
  base: 300,
  slow: 600,
} as const;
