import { createTheme } from "@mui/material/styles";

/* ================================================================
   MediLens AI — Executive Clinical Design System
   Luxury healthcare palette strictly anchored to Midnight Navy,
   Clinical Teal, crisp Porcelain neutrals, and restrained
   Warm Champagne-Gold hairlines for subtle prestige.
   ================================================================ */

export const tokens = {
  // Brand — Midnight Navy & Clinical Teal
  navy: "#102A43",
  navyDeep: "#0B1F33",
  navySoft: "#1B3B59",
  teal: "#0F8A83",
  tealBright: "#14A39B",
  tealDark: "#0B6964",
  tealTint: "#E5F3F2",
  tealGlow: "rgba(15, 138, 131, 0.22)",

  // Subtle Luxury Accent — Restrained Champagne Gold (hairlines & badges only)
  gold: "#B8965A",
  goldSoft: "#D1B581",
  goldTint: "#F7F2E7",

  // Surfaces — Crisp Porcelain & Alabaster
  surface: "#FFFFFF",
  surfaceElevated: "#FCFEFE",
  bg: "#F3F6F8",
  bgSubtle: "#E9F0F4",
  sage: "#E4EFE9",

  // Ink / Text
  ink: "#1E3044",
  inkMuted: "#475A6E",
  inkSoft: "#6B7E91",
  inkFaint: "#9AA9B8",

  // Borders
  border: "#D8E2E8",
  borderStrong: "#C0CDD6",
  borderSubtle: "#E6EDF2",

  // Medical status (calm, accessible clinical tones)
  normal: "#2F7D57",
  borderline: "#BA812A",
  abnormal: "#BF524C",
  critical: "#9E2B2B",
  info: "#2F6F9F",

  // Tinted surfaces for status
  normalTint: "#E6F2EC",
  borderlineTint: "#F7EFE0",
  abnormalTint: "#F7E6E5",
  criticalTint: "#F2DADA",
  infoTint: "#E6EFF6",

  // Shadows (layered Navy-tinted luxury elevation)
  shadowXs: "0 1px 2px rgba(11, 31, 51, 0.04)",
  shadowSm: "0 4px 14px -2px rgba(11, 31, 51, 0.06), 0 1px 3px rgba(11, 31, 51, 0.04)",
  shadowMd: "0 12px 32px -6px rgba(11, 31, 51, 0.09), 0 2px 8px rgba(11, 31, 51, 0.04)",
  shadowLg: "0 28px 70px -16px rgba(11, 31, 51, 0.16), 0 8px 24px -8px rgba(15, 138, 131, 0.10)",
  shadowTeal: "0 10px 26px -6px rgba(15, 138, 131, 0.38)",

  // Fonts
  fontBody: '"Inter", "Source Sans 3", system-ui, -apple-system, sans-serif',
  fontDisplay: '"Fraunces", "Georgia", serif',
  fontMono: '"JetBrains Mono", "SF Mono", Menlo, monospace',

  // Motion (ms)
  motionFast: 160,
  motionBase: 240,
  motionSlow: 420,
  easeLuxury: "cubic-bezier(0.22, 1, 0.36, 1)",

  // Layout
  sidebarWidth: 268,
  contentMax: 1400,
};

const GLOBAL_CSS = `
  :root {
    color-scheme: light;
    --ml-navy: ${tokens.navy};
    --ml-navy-deep: ${tokens.navyDeep};
    --ml-teal: ${tokens.teal};
    --ml-teal-bright: ${tokens.tealBright};
    --ml-teal-dark: ${tokens.tealDark};
    --ml-teal-tint: ${tokens.tealTint};
    --ml-gold: ${tokens.gold};
    --ml-border: ${tokens.border};
    --ml-bg: ${tokens.bg};
    --ml-ease: ${tokens.easeLuxury};
  }
  html, body, #root {
    min-height: 100%;
  }
  body {
    background-color: ${tokens.bg};
    color: ${tokens.ink};
    font-family: ${tokens.fontBody};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-feature-settings: "cv02", "cv03", "cv04", "cv11";
    overflow-x: hidden;
  }
  /* Crisp refined scrollbar */
  ::-webkit-scrollbar {
    width: 9px;
    height: 9px;
  }
  ::-webkit-scrollbar-track {
    background: ${tokens.bg};
  }
  ::-webkit-scrollbar-thumb {
    background: #C4D0D8;
    border-radius: 99px;
    border: 2px solid ${tokens.bg};
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #9FB0BC;
  }
  /* Consistent accessible focus ring */
  :focus-visible {
    outline: 2px solid ${tokens.teal};
    outline-offset: 2px;
    border-radius: 8px;
  }
  ::selection {
    background: rgba(15, 138, 131, 0.16);
    color: ${tokens.navyDeep};
  }
`;

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: tokens.navy,
      dark: tokens.navyDeep,
      light: tokens.navySoft,
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: tokens.teal,
      dark: tokens.tealDark,
      light: tokens.tealBright,
      contrastText: "#FFFFFF",
    },
    background: { default: tokens.bg, paper: tokens.surface },
    text: {
      primary: tokens.ink,
      secondary: tokens.inkMuted,
      disabled: tokens.inkFaint,
    },
    divider: tokens.border,
    success: { main: tokens.normal, contrastText: "#FFFFFF" },
    warning: { main: tokens.borderline, contrastText: "#FFFFFF" },
    error: { main: tokens.abnormal, contrastText: "#FFFFFF" },
    info: { main: tokens.info, contrastText: "#FFFFFF" },
  },

  shape: { borderRadius: 12 },

  typography: {
    fontFamily: tokens.fontBody,
    h1: { fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.08 },
    h2: { fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.15 },
    h3: { fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2 },
    h4: { fontWeight: 700, letterSpacing: "-0.018em", lineHeight: 1.22 },
    h5: { fontWeight: 600, letterSpacing: "-0.01em" },
    h6: { fontWeight: 600, letterSpacing: "-0.006em" },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600, fontSize: "0.8125rem" },
    body1: { fontSize: "0.9375rem", lineHeight: 1.68 },
    body2: { fontSize: "0.875rem", lineHeight: 1.58 },
    button: { fontWeight: 600, textTransform: "none", letterSpacing: "-0.005em" },
    caption: { fontSize: "0.75rem", lineHeight: 1.5 },
    overline: {
      fontSize: "0.6875rem",
      fontWeight: 600,
      letterSpacing: "0.11em",
      textTransform: "uppercase",
    },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: GLOBAL_CSS,
    },

    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: "none",
          fontWeight: 600,
          whiteSpace: "nowrap",
          transition: `transform ${tokens.motionFast}ms ${tokens.easeLuxury}, background-color ${tokens.motionFast}ms ease, border-color ${tokens.motionFast}ms ease, color ${tokens.motionFast}ms ease, box-shadow ${tokens.motionBase}ms ${tokens.easeLuxury}`,
          "&:active": {
            transform: "translateY(0.5px) scale(0.99)",
          },
        },
        containedSecondary: {
          backgroundImage: `linear-gradient(135deg, ${tokens.tealBright} 0%, ${tokens.teal} 55%, ${tokens.tealDark} 100%)`,
          boxShadow: "0 6px 18px -6px rgba(15, 138, 131, 0.45)",
          "&:hover": {
            backgroundImage: `linear-gradient(135deg, ${tokens.teal} 0%, ${tokens.tealDark} 100%)`,
            boxShadow: tokens.shadowTeal,
            transform: "translateY(-1px)",
          },
          "&.Mui-disabled": {
            backgroundImage: "none",
            boxShadow: "none",
          },
        },
        containedPrimary: {
          backgroundImage: `linear-gradient(135deg, ${tokens.navySoft} 0%, ${tokens.navy} 60%, ${tokens.navyDeep} 100%)`,
          boxShadow: "0 6px 18px -6px rgba(16, 42, 67, 0.42)",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 10px 24px -6px rgba(16, 42, 67, 0.46)",
          },
        },
        outlined: {
          borderColor: tokens.border,
          "&:hover": {
            borderColor: tokens.teal,
            backgroundColor: "rgba(15, 138, 131, 0.04)",
          },
        },
        sizeSmall: { minHeight: 34, paddingInline: 12 },
        sizeMedium: { minHeight: 40, paddingInline: 16 },
        sizeLarge: { minHeight: 48, paddingInline: 24, borderRadius: 12 },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          transition: `transform ${tokens.motionFast}ms ${tokens.easeLuxury}, background-color ${tokens.motionFast}ms ease, color ${tokens.motionFast}ms ease, border-color ${tokens.motionFast}ms ease`,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${tokens.border}`,
          boxShadow: tokens.shadowXs,
          borderRadius: 16,
          backgroundColor: tokens.surface,
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
        outlined: { borderColor: tokens.border },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
          fontSize: "0.75rem",
          letterSpacing: "0.005em",
        },
        sizeSmall: { height: 24 },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          "& .MuiTableCell-head": {
            backgroundColor: "#F6F9FA",
            fontWeight: 600,
            color: tokens.inkSoft,
            fontSize: "0.6875rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            borderBottom: `1px solid ${tokens.border}`,
            paddingTop: 13,
            paddingBottom: 13,
          },
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: `1px solid ${tokens.borderSubtle}`,
          paddingTop: 14,
          paddingBottom: 14,
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: `background-color ${tokens.motionFast}ms ease`,
          "&.MuiTableRow-hover:hover": {
            backgroundColor: "rgba(229, 243, 242, 0.38)",
          },
        },
      },
    },

    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12, border: "1px solid transparent" },
        standardInfo: {
          backgroundColor: tokens.infoTint,
          borderColor: "rgba(47, 111, 159, 0.16)",
        },
        standardSuccess: {
          backgroundColor: tokens.normalTint,
          borderColor: "rgba(47, 125, 87, 0.16)",
        },
        standardWarning: {
          backgroundColor: tokens.borderlineTint,
          borderColor: "rgba(186, 129, 42, 0.22)",
        },
        standardError: {
          backgroundColor: tokens.abnormalTint,
          borderColor: "rgba(191, 82, 76, 0.18)",
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: { borderColor: tokens.borderSubtle },
      },
    },

    MuiTextField: {
      defaultProps: { size: "small" },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: tokens.surface,
          transition: `border-color ${tokens.motionFast}ms ease, box-shadow ${tokens.motionFast}ms ease`,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: tokens.border,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: tokens.borderStrong,
          },
          "&.Mui-focused": {
            boxShadow: `0 0 0 3px rgba(15, 138, 131, 0.12)`,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: tokens.teal,
            borderWidth: "1.5px",
          },
        },
      },
    },

    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 18,
          border: `1px solid ${tokens.border}`,
          boxShadow: tokens.shadowLg,
        },
      },
    },

    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: tokens.navyDeep,
          fontSize: "0.75rem",
          padding: "7px 12px",
          borderRadius: 8,
          boxShadow: tokens.shadowMd,
        },
        arrow: { color: tokens.navyDeep },
      },
    },

    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 14,
          border: `1px solid ${tokens.border}`,
          boxShadow: tokens.shadowMd,
        },
      },
    },

    MuiSkeleton: {
      styleOverrides: {
        root: { backgroundColor: tokens.bgSubtle },
      },
    },

    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 999 },
        bar: { borderRadius: 999 },
      },
    },
  },
});

export default theme;
