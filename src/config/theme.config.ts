export type Theme = 'light' | 'dark';

export interface ThemeConfig {
  storageKey: string;
  defaultTheme: Theme;
  themes: Theme[];
  labels: Record<Theme, string>;
  toggleLabel: Record<Theme, string>;
  metaThemeColor: Record<Theme, string>;
}

/**
 * Theme behaviour is centralized here. The storage key is also used by the
 * inline no-flash script in index.html — keep both values in sync.
 */
export const themeConfig: ThemeConfig = {
  storageKey: 'kk-portfolio-theme',
  defaultTheme: 'dark',
  themes: ['light', 'dark'],
  labels: {
    light: 'Light',
    dark: 'Dark',
  },
  toggleLabel: {
    light: 'Switch to dark theme',
    dark: 'Switch to light theme',
  },
  metaThemeColor: {
    light: '#f6f7fb',
    dark: '#040407',
  },
};
