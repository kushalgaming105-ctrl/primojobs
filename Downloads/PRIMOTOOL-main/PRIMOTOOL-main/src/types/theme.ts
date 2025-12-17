export interface Theme {
  id: string;
  name: string;
  description: string;
  colors: ThemeColors;
}

export interface ThemeColors {
  background: string;
  foreground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  destructiveForeground: string;
  border: string;
  input: string;
  ring: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
}

export interface ThemePreference {
  themeId: string;
  timestamp: number;
}

export enum ThemeId {
  DEFAULT = 'default',
  OCEAN = 'ocean',
  FOREST = 'forest',
  SUNSET = 'sunset',
  MIDNIGHT = 'midnight',
  PROFESSIONAL_LIGHT = 'professional-light',
  VIBRANT_COOL = 'vibrant-cool'
}

export const THEME_STORAGE_KEY = 'ui-theme-preference';