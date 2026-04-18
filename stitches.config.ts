import { createStitches } from '@stitches/react';

export const {
  styled,
  css,
  globalCss,
  keyframes,
  getCssText,
  theme,
  createTheme,
  config,
} = createStitches({
  theme: {
    colors: {
      // Original palette setup, now overridden/augmented with Stitch exact values
      maroon900: '#2A0000',
      maroon800: '#3E0000',
      maroon700: '#5A0000',
      goldAccent: '#D4AF37',
      goldLight: '#F3E5AB',
      textMuted: '#A09090',
      
      // Stitch Generated Design Colors
      surfaceLowest: '#1d070b',
      surfaceLow: '#2d1418',
      surface: '#240c10',
      surfaceHigh: '#3e2226',
      surfaceHighest: '#4a2d30',
      
      primary: '#e9c349',
      primaryDim: '#ffe088',
      
      onSurface: '#ffd9dc',
      onSurfaceVariant: '#e0bfbf',
      
      outlineVariant: '#584141',
      
      background: '#240c10',
      overlayDark: 'rgba(0, 0, 0, 0.6)',
    },
    fonts: {
      body: 'var(--font-sans), system-ui, -apple-system, sans-serif',
      heading: 'var(--font-serif), "Playfair Display", Georgia, serif',
    },
    space: {
      1: '4px',
      2: '8px',
      3: '16px',
      4: '24px',
      5: '32px',
      6: '48px',
      7: '64px',
      8: '96px',
    },
    fontSizes: {
      1: '12px',
      2: '14px',
      3: '16px',
      4: '20px',
      5: '24px',
      6: '32px',
      7: '48px',
      8: '64px',
      9: '96px',
    },
    lineHeights: {
      body: '1.5',
      heading: '1.2',
    },
    radii: {
      1: '4px',
      2: '8px',
      3: '16px',
      round: '9999px',
    },
  },
  media: {
    sm: '(min-width: 640px)',
    md: '(min-width: 768px)',
    lg: '(min-width: 1024px)',
    xl: '(min-width: 1280px)',
  },
});

export const globalStyles = globalCss({
  '*': {
    boxSizing: 'border-box',
    margin: 0,
    padding: 0,
  },
  'html, body': {
    margin: 0,
    padding: 0,
    backgroundColor: '$maroon900',
    color: '$textCream',
    fontFamily: '$body',
    lineHeight: '$body',
    overflowX: 'hidden',
  },
  'h1, h2, h3, h4, h5, h6': {
    fontFamily: '$heading',
    lineHeight: '$heading',
    fontWeight: 'normal',
    color: '$goldAccent',
  },
  a: {
    color: 'inherit',
    textDecoration: 'none',
  },
  button: {
    fontFamily: '$body',
    cursor: 'pointer',
    border: 'none',
    outline: 'none',
    background: 'none',
  },
});
