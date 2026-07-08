// Tokens de design: fonte única de verdade. Nenhum componente usa cor ou
// espaçamento hardcoded — tudo vem daqui via ThemeProvider.
export const theme = {
  colors: {
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    textMuted: '#64748b',
    primary: '#2563eb',
    primaryHover: '#1d4ed8',
    danger: '#dc2626',
    border: '#e2e8f0',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radii: {
    sm: 6,
    md: 10,
  },
  font: {
    sizes: {
      sm: 14,
      md: 16,
      lg: 20,
      xl: 28,
    },
  },
} as const

export type AppTheme = typeof theme
