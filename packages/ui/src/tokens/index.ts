export const tokens = {
  colors: {
    primary: {
      DEFAULT: '#0F2942', // Prussian Academic Ink
      hover: '#163A5C',
      light: '#EFF6FF',
      subtle: '#DBEAFE',
      ring: '#93C5FD'
    },
    accent: {
      DEFAULT: '#1D4ED8', // Institutional Cobalt
      hover: '#1E40AF',
      light: '#EFF6FF'
    },
    surface: {
      canvas: '#F7F6F1', // Warm Uncoated Archival Paper
      card: '#FDFCF9',
      panel: '#EFECE4',
      hover: '#F2EFE7',
      border: '#DEDAD0',
      borderSubtle: '#EBE8DF'
    },
    darkSurface: {
      canvas: '#0D1117', // Ink Graphite
      card: '#131820',
      panel: '#1A202B',
      hover: '#1F2633',
      border: '#252D3D',
      borderSubtle: '#181F2B'
    },
    text: {
      primary: '#0F172A',
      secondary: '#475569',
      muted: '#64748B',
      disabled: '#94A3B8',
      inverse: '#FFFFFF'
    },
    status: {
      success: {
        bg: '#ECFDF5',
        border: '#A7F3D0',
        text: '#065F46',
        solid: '#047857'
      },
      warning: {
        bg: '#FFFBEB',
        border: '#FDE68A',
        text: '#92400E',
        solid: '#B45309'
      },
      danger: {
        bg: '#FEF2F2',
        border: '#FECACA',
        text: '#991B1B',
        solid: '#B91C1C'
      },
      info: {
        bg: '#F0F9FF',
        border: '#BAE6FD',
        text: '#075985',
        solid: '#0369A1'
      }
    }
  },
  touch: {
    minTargetSize: '44px',
    minSpacing: '8px'
  },
  radius: {
    sm: '4px',
    md: '6px',
    lg: '8px',
    full: '9999px'
  }
} as const

export type Tokens = typeof tokens
