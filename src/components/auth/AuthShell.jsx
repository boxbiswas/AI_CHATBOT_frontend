import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Wordmark from '../ui/Wordmark.jsx';
import { cn } from '../ui/cn.js';
import { glass1 } from '../ui/glass.js';

// Shared Aurora Frost glass container for login and registration screens
export default function AuthShell({
  title,
  subtitle,
  footerPrompt,
  footerLinkLabel,
  footerTo,
  children,
}) {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'DARK' : 'LIGHT');
  }, [isDark]);

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-8 md:px-6">
      <div className={cn(glass1, 'w-full max-w-auth rounded-xl p-8')}>
        <div className="mb-6 flex items-center justify-between">
          <Wordmark />
          <Button
            variant="ghost"
            size="sm"
            icon
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setIsDark((prev) => !prev)}
          >
            {isDark ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
          </Button>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-text">{title}</h1>
          <p className="mt-1 text-sm text-text-sub">{subtitle}</p>
        </div>

        {children}

        <p className="mt-6 text-center text-sm text-text-sub">
          {footerPrompt}{' '}
          <Link to={footerTo} className="font-medium text-accent hover:underline">
            {footerLinkLabel}
          </Link>
        </p>
      </div>
    </main>
  );
}
