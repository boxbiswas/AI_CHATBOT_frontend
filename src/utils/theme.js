export const THEME_LIGHT = 'LIGHT';
export const THEME_DARK = 'DARK';

// Normalize theme strings from storage or API into LIGHT or DARK
export const normalizeTheme = (value) =>
  String(value || '').toUpperCase() === THEME_DARK ? THEME_DARK : THEME_LIGHT;

// Read persisted theme or system color scheme preference
export const getInitialTheme = () => {
  if (typeof window === 'undefined') return THEME_LIGHT;
  const saved = localStorage.getItem('theme');
  if (saved) return normalizeTheme(saved);
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? THEME_DARK : THEME_LIGHT;
};

// Apply dark class on <html> and persist preference in localStorage
export const applyThemePreference = (themeValue) => {
  const theme = normalizeTheme(themeValue);
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', theme === THEME_DARK);
  }
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('theme', theme);
  }
  return theme;
};
