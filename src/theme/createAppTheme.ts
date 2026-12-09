import { alpha, createTheme } from '@mui/material/styles';
import type { ThemeMode } from '../types/content';

export function createAppTheme(mode: ThemeMode) {
  const isDark = mode === 'dark';

  const bgDefault = isDark ? '#111312' : '#f3f0e8';
  const bgPaper = isDark ? '#181a19' : '#faf8f3';
  const textPrimary = isDark ? '#efeee9' : '#1a221c';
  const textSecondary = isDark ? '#a6a9a4' : '#4d5a50';
  const borderColor = isDark ? '#2b2f2c' : '#c9c2b0';
  const interactiveBorderColor = isDark ? '#6f776f' : '#8c8575';
  const accentMain = isDark ? '#6fbf95' : '#1f5c45';
  const accentHover = isDark ? '#8fd0ac' : '#174836';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: accentMain,
        dark: accentHover,
        contrastText: bgDefault,
      },
      background: {
        default: bgDefault,
        paper: bgPaper,
      },
      text: {
        primary: textPrimary,
        secondary: textSecondary,
      },
      divider: borderColor,
    },
    typography: {
      fontFamily: '"Source Sans 3", "Segoe UI", sans-serif',
      h1: {
        fontFamily: '"Fraunces", Georgia, serif',
        fontWeight: 700,
        letterSpacing: '-0.025em',
        lineHeight: 1.1,
      },
      h2: {
        fontFamily: '"Fraunces", Georgia, serif',
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1.15,
      },
      h3: {
        fontFamily: '"Fraunces", Georgia, serif',
        fontWeight: 700,
        letterSpacing: '-0.015em',
        lineHeight: 1.2,
      },
      h4: {
        fontFamily: '"Fraunces", Georgia, serif',
        fontWeight: 600,
        letterSpacing: '-0.01em',
        lineHeight: 1.25,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 6,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: 'smooth',
          },
          body: {
            backgroundColor: bgDefault,
            backgroundImage: `radial-gradient(ellipse 80% 45% at 10% -8%, ${alpha(accentMain, isDark ? 0.07 : 0.1)}, transparent)`,
            color: textPrimary,
            transition: 'background-color 220ms cubic-bezier(0.22, 1, 0.36, 1), color 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          },
          'section[id]': {
            scrollMarginTop: '5rem',
          },
          'a:focus-visible, button:focus-visible, [role="button"]:focus-visible': {
            outline: `2px solid ${accentMain}`,
            outlineOffset: '3px',
          },
          '@media (prefers-reduced-motion: reduce)': {
            '*, *::before, *::after': {
              animationDuration: '0.01ms !important',
              transitionDuration: '0.01ms !important',
              scrollBehavior: 'auto !important',
            },
          },
          '@media print': {
            body: {
              backgroundColor: '#ffffff !important',
              backgroundImage: 'none !important',
              color: '#111111 !important',
            },
            'body *': {
              color: '#111111 !important',
              borderColor: '#cccccc !important',
            },
            '.MuiPaper-root, .MuiChip-root': {
              backgroundColor: '#ffffff !important',
              boxShadow: 'none !important',
            },
            '.no-print': {
              display: 'none !important',
            },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: alpha(bgDefault, 0.88),
            backdropFilter: 'blur(12px)',
            borderBottom: `1px solid ${borderColor}`,
            boxShadow: 'none',
            color: textPrimary,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            borderColor,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 6,
            padding: '0.6rem 1.25rem',
            fontSize: '0.98rem',
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
          },
          outlined: {
            borderColor: interactiveBorderColor,
            '&:hover': {
              borderColor: accentMain,
              backgroundColor: alpha(accentMain, 0.08),
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 6,
            fontWeight: 500,
          },
          outlined: {
            borderColor,
            backgroundColor: bgPaper,
            '&.MuiChip-clickable': {
              borderColor: interactiveBorderColor,
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 6,
          },
        },
      },
    },
  });
}
