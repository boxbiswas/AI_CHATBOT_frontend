export const THEME_LIGHT = 'LIGHT';
export const THEME_DARK = 'DARK';
export const THEME_MANUAL_KEY = 'themeManual';

// Normalize theme strings from storage or API into LIGHT or DARK
export const normalizeTheme = (value) =>
  String(value || '').toUpperCase() === THEME_DARK ? THEME_DARK : THEME_LIGHT;

// Read persisted theme preference, defaulting consistently to LIGHT until changed manually
export const getInitialTheme = () => {
  if (typeof window === 'undefined') return THEME_LIGHT;
  const saved = localStorage.getItem('theme');
  return saved ? normalizeTheme(saved) : THEME_LIGHT;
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
