import { Theme, ThemeId } from '@/types/theme';

export const themes: Record<ThemeId, Theme> = {
  [ThemeId.DEFAULT]: {
    id: ThemeId.DEFAULT,
    name: 'Default',
    description: 'Warm, neutral palette with cream and brown tones',
    colors: {
      background: '40 20% 97%',
      foreground: '30 10% 15%',
      card: '40 30% 99%',
      cardForeground: '30 10% 15%',
      popover: '40 30% 99%',
      popoverForeground: '30 10% 15%',
      primary: '30 10% 15%',
      primaryForeground: '40 30% 99%',
      secondary: '40 15% 92%',
      secondaryForeground: '30 10% 15%',
      muted: '40 15% 92%',
      mutedForeground: '30 8% 45%',
      accent: '35 40% 88%',
      accentForeground: '30 10% 15%',
      destructive: '0 84.2% 60.2%',
      destructiveForeground: '40 30% 99%',
      border: '40 15% 88%',
      input: '40 15% 88%',
      ring: '30 10% 15%'
    }
  },
  
  [ThemeId.OCEAN]: {
    id: ThemeId.OCEAN,
    name: 'Ocean',
    description: 'Professional blue palette inspired by ocean depths',
    colors: {
      background: '210 40% 98%',
      foreground: '210 40% 15%',
      card: '210 40% 99%',
      cardForeground: '210 40% 15%',
      popover: '210 40% 99%',
      popoverForeground: '210 40% 15%',
      primary: '210 100% 40%',
      primaryForeground: '210 40% 98%',
      secondary: '210 40% 92%',
      secondaryForeground: '210 40% 15%',
      muted: '210 40% 92%',
      mutedForeground: '210 20% 45%',
      accent: '210 60% 88%',
      accentForeground: '210 40% 15%',
      destructive: '0 84.2% 60.2%',
      destructiveForeground: '210 40% 98%',
      border: '210 40% 88%',
      input: '210 40% 88%',
      ring: '210 100% 40%'
    }
  },

  [ThemeId.FOREST]: {
    id: ThemeId.FOREST,
    name: 'Forest',
    description: 'Natural green palette inspired by forest environments',
    colors: {
      background: '120 30% 97%',
      foreground: '120 20% 15%',
      card: '120 30% 99%',
      cardForeground: '120 20% 15%',
      popover: '120 30% 99%',
      popoverForeground: '120 20% 15%',
      primary: '120 60% 35%',
      primaryForeground: '120 30% 98%',
      secondary: '120 20% 92%',
      secondaryForeground: '120 20% 15%',
      muted: '120 20% 92%',
      mutedForeground: '120 15% 45%',
      accent: '120 40% 88%',
      accentForeground: '120 20% 15%',
      destructive: '0 84.2% 60.2%',
      destructiveForeground: '120 30% 98%',
      border: '120 20% 88%',
      input: '120 20% 88%',
      ring: '120 60% 35%'
    }
  },

  [ThemeId.SUNSET]: {
    id: ThemeId.SUNSET,
    name: 'Sunset',
    description: 'Energetic orange and red palette inspired by sunset colors',
    colors: {
      background: '25 40% 97%',
      foreground: '25 30% 15%',
      card: '25 40% 99%',
      cardForeground: '25 30% 15%',
      popover: '25 40% 99%',
      popoverForeground: '25 30% 15%',
      primary: '15 80% 50%',
      primaryForeground: '25 40% 98%',
      secondary: '25 30% 92%',
      secondaryForeground: '25 30% 15%',
      muted: '25 30% 92%',
      mutedForeground: '25 20% 45%',
      accent: '25 50% 88%',
      accentForeground: '25 30% 15%',
      destructive: '0 84.2% 60.2%',
      destructiveForeground: '25 40% 98%',
      border: '25 30% 88%',
      input: '25 30% 88%',
      ring: '15 80% 50%'
    }
  },

  [ThemeId.MIDNIGHT]: {
    id: ThemeId.MIDNIGHT,
    name: 'Midnight',
    description: 'Dark theme with high contrast for night usage',
    colors: {
      background: '222.2 84% 4.9%',
      foreground: '210 40% 98%',
      card: '222.2 84% 4.9%',
      cardForeground: '210 40% 98%',
      popover: '222.2 84% 4.9%',
      popoverForeground: '210 40% 98%',
      primary: '210 40% 98%',
      primaryForeground: '222.2 47.4% 11.2%',
      secondary: '217.2 32.6% 17.5%',
      secondaryForeground: '210 40% 98%',
      muted: '217.2 32.6% 17.5%',
      mutedForeground: '215 20.2% 65.1%',
      accent: '217.2 32.6% 17.5%',
      accentForeground: '210 40% 98%',
      destructive: '0 62.8% 30.6%',
      destructiveForeground: '210 40% 98%',
      border: '217.2 32.6% 17.5%',
      input: '217.2 32.6% 17.5%',
      ring: '212.7 26.8% 83.9%'
    }
  },

  [ThemeId.PROFESSIONAL_LIGHT]: {
    id: ThemeId.PROFESSIONAL_LIGHT,
    name: 'Professional Light',
    description: 'Clean, light professional theme with subtle colors and excellent readability',
    colors: {
      background: '0 0% 100%',
      foreground: '220 13% 18%',
      card: '0 0% 100%',
      cardForeground: '220 13% 18%',
      popover: '0 0% 100%',
      popoverForeground: '220 13% 18%',
      primary: '221 83% 53%',
      primaryForeground: '0 0% 98%',
      secondary: '220 14% 96%',
      secondaryForeground: '220 13% 18%',
      muted: '220 14% 96%',
      mutedForeground: '220 8.9% 46.1%',
      accent: '220 14% 96%',
      accentForeground: '220 13% 18%',
      destructive: '0 84.2% 60.2%',
      destructiveForeground: '0 0% 98%',
      border: '220 13% 91%',
      input: '220 13% 91%',
      ring: '221 83% 53%'
    }
  },

  [ThemeId.VIBRANT_COOL]: {
    id: ThemeId.VIBRANT_COOL,
    name: 'Vibrant Cool',
    description: 'Modern, colorful theme with vibrant gradients and cool effects',
    colors: {
      background: '240 100% 99%',
      foreground: '240 10% 15%',
      card: '240 100% 99%',
      cardForeground: '240 10% 15%',
      popover: '240 100% 99%',
      popoverForeground: '240 10% 15%',
      primary: '262 83% 58%',
      primaryForeground: '0 0% 98%',
      secondary: '270 95% 95%',
      secondaryForeground: '240 10% 15%',
      muted: '270 95% 95%',
      mutedForeground: '240 5% 45%',
      accent: '300 100% 90%',
      accentForeground: '240 10% 15%',
      destructive: '0 84.2% 60.2%',
      destructiveForeground: '0 0% 98%',
      border: '270 95% 90%',
      input: '270 95% 90%',
      ring: '262 83% 58%'
    }
  }
};

export const getTheme = (themeId: ThemeId): Theme => {
  return themes[themeId];
};

export const getAllThemes = (): Theme[] => {
  return Object.values(themes);
};