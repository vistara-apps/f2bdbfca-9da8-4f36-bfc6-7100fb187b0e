// Design System for RallyUp Nohejbal
// Based on the specified design tokens

export const designTokens = {
  colors: {
    primary: 'hsl(210 70% 53%)',
    accent: 'hsl(325 70% 53%)',
    bg: 'hsl(210 21% 15%)',
    surface: 'hsl(210 21% 19%)',
    'text-primary': 'hsl(210 10% 95%)',
    'text-secondary': 'hsl(210 10% 75%)',
  },
  typography: {
    display: 'text-5xl font-bold',
    heading: 'text-2xl font-semibold',
    body: 'text-base font-normal',
    caption: 'text-sm font-light',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
  },
  spacing: {
    sm: '8px',
    md: '16px',
    lg: '24px',
  },
  shadows: {
    card: '0 4px 12px hsla(0, 0%, 0%, 0.12)',
  },
  motion: {
    duration: {
      fast: '100ms',
      base: '200ms',
    },
    easing: 'ease-in-out',
  },
} as const

export type DesignTokens = typeof designTokens

// Utility functions for consistent styling
export const cn = (...classes: (string | undefined | null | boolean)[]) => {
  return classes.filter(Boolean).join(' ')
}

// Common component variants
export const buttonVariants = {
  primary: 'bg-primary text-text-primary px-4 py-2 rounded-md font-semibold hover:opacity-90 transition-opacity',
  secondary: 'bg-surface text-text-primary px-4 py-2 rounded-md font-medium hover:bg-surface/80 transition-colors',
  accent: 'bg-accent text-text-primary px-4 py-2 rounded-md font-semibold hover:opacity-90 transition-opacity',
}

export const cardVariants = {
  default: 'bg-surface rounded-lg p-4 shadow-card',
  compact: 'bg-surface rounded-md p-3',
  detailed: 'bg-surface rounded-lg p-6 shadow-card',
}

// Layout utilities for frameless MiniApp
export const layout = {
  container: 'w-full px-4',
  grid: 'grid gap-4',
  flex: 'flex gap-4',
}

