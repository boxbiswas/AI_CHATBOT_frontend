import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LogOut, Moon, Sun } from 'lucide-react';
import { toast } from 'react-toastify';
import { logoutUser } from '../redux/slices/authSlice.js';
import Button from '../components/ui/Button.jsx';
import Wordmark from '../components/ui/Wordmark.jsx';
import { cn } from '../components/ui/cn.js';
import { glass1 } from '../components/ui/glass.js';

// Authenticated application shell with persistent navbar, theme toggle, and logout
export default function DashboardLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'DARK' : 'LIGHT');
  }, [isDark]);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    toast.info('Signed out');
    navigate('/login', { replace: true });
  };

  const initials = (user?.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex min-h-dvh flex-col text-text">
      <header className="px-4 pt-4 md:px-6 lg:px-8">
        <div className={cn(glass1, 'mx-auto flex h-12 w-full max-w-chat items-center justify-between px-4')}>
          <Wordmark />

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              icon
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => setIsDark((prev) => !prev)}
            >
              {isDark ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
            </Button>

            <div className="hidden items-center gap-2 rounded-full border border-glass-border bg-glass-inset px-3 py-1 sm:flex">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-soft text-xs font-medium text-accent">
                {initials}
              </span>
              <span className="text-sm font-medium text-text">{user?.name}</span>
            </div>

            <Button variant="glass" size="sm" onClick={handleLogout}>
              <LogOut size={16} strokeWidth={1.75} />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-chat flex-1 flex-col px-4 py-6 md:px-6">
        <Outlet />
      </main>
    </div>
  );
}
