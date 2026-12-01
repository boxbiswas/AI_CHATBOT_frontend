import { useDispatch, useSelector } from 'react-redux';
import { Moon, Sun } from 'lucide-react';
import { toast } from 'react-toastify';
import { setLocalTheme } from '../../redux/slices/authSlice.js';
import { updateThemePreference } from '../../redux/slices/settingsSlice.js';
import { THEME_DARK, THEME_LIGHT } from '../../utils/theme.js';
import { cn } from './cn.js';
import { glass2 } from './glass.js';

const THEME_OPTIONS = [
  { value: THEME_LIGHT, label: 'Light', Icon: Sun },
  { value: THEME_DARK, label: 'Dark', Icon: Moon },
];

// Global segmented Light/Dark theme toggle synced with Redux and MongoDB
export default function ThemeToggle({ compact = false }) {
  const dispatch = useDispatch();
  const { isAuthenticated, themePreference } = useSelector((state) => state.auth);

  const handleSelect = async (nextTheme) => {
    if (nextTheme === themePreference) return;

    if (!isAuthenticated) {
      dispatch(setLocalTheme(nextTheme));
      return;
    }

    try {
      await dispatch(updateThemePreference(nextTheme)).unwrap();
    } catch (err) {
      toast.error(err || 'Could not save theme preference');
    }
  };

  return (
    <div
      role="group"
      aria-label="Theme mode"
      className={cn(glass2, 'inline-flex items-center p-1')}
    >
      {THEME_OPTIONS.map(({ value, label, Icon }) => {
        const selected = themePreference === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={selected}
            aria-label={`${label} theme`}
            onClick={() => handleSelect(value)}
            className={cn(
              'inline-flex h-6 items-center gap-1 rounded-sm px-2 text-xs font-medium transition-colors duration-150',
              selected
                ? 'border border-glass-border bg-glass-strong text-text'
                : 'border border-transparent text-text-sub hover:bg-hover-fill hover:text-text'
            )}
          >
            <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
            {!compact && <span className="hidden md:inline">{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
