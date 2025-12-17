import { Theme, ThemeId, ThemePreference, THEME_STORAGE_KEY } from '@/types/theme';
import { themes, getTheme, getAllThemes } from './themes';

class ThemeManager {
  private currentTheme: Theme;
  private listeners: Set<(theme: Theme) => void> = new Set();

  constructor() {
    this.currentTheme = this.loadThemeFromStorage();
    this.applyTheme(this.currentTheme);
  }

  getCurrentTheme(): Theme {
    return this.currentTheme;
  }

  setTheme(themeId: ThemeId): void {
    try {
      const theme = getTheme(themeId);
      if (!theme) {
        console.error(`Theme with id "${themeId}" not found`);
        return;
      }

      this.currentTheme = theme;
      this.applyTheme(theme);
      this.saveThemeToStorage(theme);
      this.notifyListeners(theme);
    } catch (error) {
      console.error('Error setting theme:', error);
      this.fallbackToDefault();
    }
  }

  getAvailableThemes(): Theme[] {
    return getAllThemes();
  }

  initializeTheme(): void {
    this.applyTheme(this.currentTheme);
  }

  subscribe(listener: (theme: Theme) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private applyTheme(theme: Theme): void {
    try {
      const root = document.documentElement;
      
      // Update CSS custom properties
      Object.entries(theme.colors).forEach(([key, value]) => {
        const cssVar = `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
        root.style.setProperty(cssVar, value);
      });
    } catch (error) {
      console.error('Error applying theme:', error);
      this.fallbackToDefault();
    }
  }

  private loadThemeFromStorage(): Theme {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored) {
        const preference: ThemePreference = JSON.parse(stored);
        const theme = getTheme(preference.themeId as ThemeId);
        if (theme) {
          return theme;
        }
      }
    } catch (error) {
      console.error('Error loading theme from storage:', error);
    }
    
    return getTheme(ThemeId.DEFAULT);
  }

  private saveThemeToStorage(theme: Theme): void {
    try {
      const preference: ThemePreference = {
        themeId: theme.id,
        timestamp: Date.now()
      };
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(preference));
    } catch (error) {
      console.error('Error saving theme to storage:', error);
    }
  }

  private fallbackToDefault(): void {
    const defaultTheme = getTheme(ThemeId.DEFAULT);
    this.currentTheme = defaultTheme;
    this.applyTheme(defaultTheme);
  }

  private notifyListeners(theme: Theme): void {
    this.listeners.forEach(listener => {
      try {
        listener(theme);
      } catch (error) {
        console.error('Error in theme listener:', error);
      }
    });
  }
}

// Create singleton instance
export const themeManager = new ThemeManager();