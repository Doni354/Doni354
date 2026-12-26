export const VIDEO_FPS = 60;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_DURATION_FRAMES = 2520; // 42.0 seconds @ 60fps

export const SCENE_RANGES = {
  hook: { from: 0, duration: 270 },         // 0:00.0 – 0:04.5
  liveSite: { from: 270, duration: 390 },   // 0:04.5 – 0:11.0
  velinked: { from: 660, duration: 450 },   // 0:11.0 – 0:18.5
  fullStack: { from: 1110, duration: 480 }, // 0:18.5 – 0:26.5
  iot: { from: 1590, duration: 330 },       // 0:26.5 – 0:32.0
  bentoWall: { from: 1920, duration: 330 }, // 0:32.0 – 0:37.5
  outro: { from: 2250, duration: 270 },     // 0:37.5 – 0:42.0
} as const;

export const COLORS = {
  light: {
    canvas: '#F5F4EF',
    surface: '#FFFFFF',
    recessed: '#EEEDE7',
    ink: '#141517',
    inkSecondary: '#4A4D54',
    inkMuted: '#666A73',
    border: 'rgba(20, 21, 23, 0.11)',
    dot: 'rgba(20, 21, 23, 0.08)',
  },
  dark: {
    canvas: '#0A0C11',
    surface: '#121620',
    recessed: '#181D2A',
    ink: '#F4F6FA',
    inkSecondary: '#A4AEC0',
    inkMuted: '#7F899C',
    border: 'rgba(255, 255, 255, 0.13)',
    dot: 'rgba(255, 255, 255, 0.07)',
  },
  emerald: '#059669',
  emeraldBright: '#10B981',
  emeraldGlow: '#34D399',
  emeraldSoft: 'rgba(5, 150, 105, 0.12)',
  emeraldBorder: 'rgba(16, 185, 129, 0.32)',
  gold: '#B45309',
  goldBright: '#F59E0B',
  goldSoft: 'rgba(245, 158, 11, 0.14)',
  goldBorder: 'rgba(245, 158, 11, 0.38)',
  sky: '#0284C7',
  skyBright: '#38BDF8',
  skySoft: 'rgba(2, 132, 199, 0.12)',
  indigo: '#4F46E5',
  indigoBright: '#818CF8',
  indigoSoft: 'rgba(79, 70, 229, 0.12)',
  amber: '#C2410C',
  amberBright: '#FB923C',
  amberSoft: 'rgba(251, 146, 60, 0.15)',
} as const;

export const FONTS = {
  sans: "'Satoshi', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', ui-monospace, Consolas, monospace",
} as const;

// Reels / TikTok / Shorts Safe Canvas Margins
export const SAFE_PADDING = {
  top: 132,
  bottom: 225,
  left: 64,
  right: 76,
} as const;

