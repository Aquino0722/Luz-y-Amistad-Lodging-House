/*
  Typed design token bridge.
  Source of truth lives in the AI-OS at .design/tokens/.
  Keep values in sync with src/styles/tokens.css.
*/

export const colors = {
  leaf: {
    900: '#14250f',
    700: '#1f3d18',
    500: '#3a6b2c',
    300: '#7ba66a',
    100: '#e8efd2',
  },
  clay: {
    900: '#3d1f12',
    700: '#6b3a22',
    500: '#b5663f',
    300: '#d59070',
    100: '#f3e1d3',
  },
  wood: {
    900: '#2a1b10',
    700: '#4a3322',
    500: '#7a5a3a',
    300: '#b59a78',
  },
  canvas: '#f6f1ea',
  canvasRaised: '#fbf6ef',
  stone: {
    700: '#544a3e',
    500: '#7c7160',
    300: '#b4a899',
  },
  ink: '#1c1812',
} as const;

export const semanticColors = {
  bgPage: colors.canvas,
  bgRaised: colors.canvasRaised,
  fgStrong: colors.ink,
  fgBody: colors.stone[700],
  fgMuted: colors.stone[500],
  accent: colors.leaf[500],
  accentWarm: colors.clay[500],
  divider: colors.stone[300],
  ctaPrimaryBg: colors.leaf[500],
  ctaPrimaryFg: colors.canvas,
  heroOverlay: 'rgba(20, 37, 15, 0.42)',
} as const;

export const typography = {
  fontDisplay: 'var(--font-fraunces)',
  fontBody: 'var(--font-inter)',
  fontMono: 'var(--font-jetbrains-mono)',
  sizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    display: 380,
  },
  tracking: {
    tight: '-0.012em',
    normal: '0',
    wide: '0.04em',
    extraWide: '0.18em',
  },
} as const;

export const spacing = {
  px: '1px',
  0: '0',
  '2xs': '0.25rem',
  xs: '0.5rem',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2.5rem',
  '2xl': '4rem',
  '3xl': '6rem',
  '4xl': '10rem',
  '5xl': '15rem',
} as const;

export const radius = {
  none: '0',
  sm: '4px',
  md: '8px',
  lg: '14px',
  xl: '22px',
  pill: '9999px',
} as const;

export const shadows = {
  sm: '0 1px 2px rgba(74, 51, 34, 0.06)',
  md: '0 2px 8px rgba(74, 51, 34, 0.08)',
  lg: '0 8px 28px rgba(74, 51, 34, 0.12)',
  xl: '0 24px 64px rgba(74, 51, 34, 0.16)',
} as const;

export const motion = {
  duration: {
    instant: 80,
    fast: 160,
    base: 240,
    modal: 360,
    cinematic: 700,
    slow: 1200,
    reveal: 2000,
  },
  easing: {
    out: [0.23, 1, 0.32, 1] as const,
    inOut: [0.77, 0, 0.175, 1] as const,
    drawer: [0.32, 0.72, 0, 1] as const,
    color: 'ease' as const,
    scrub: 'linear' as const,
  },
  stagger: {
    tight: 30,
    base: 60,
    cinematic: 120,
  },
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const containers = {
  prose: '680px',
  content: '1080px',
  wide: '1320px',
  bleed: '1600px',
} as const;

export const zIndex = {
  scene: 0,
  surface: 10,
  raised: 20,
  dropdown: 30,
  overlay: 40,
  toast: 50,
  tooltip: 60,
  top: 70,
} as const;

export const defaultLocale = 'es' as const;
export const supportedLocales = ['es'] as const;
export type SupportedLocale = (typeof supportedLocales)[number];
