import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Bot, LogOut } from 'lucide-react';
import { toast } from 'react-toastify';
import { logoutUser } from '../redux/slices/authSlice.js';
import Button from '../components/ui/Button.jsx';
import ThemeToggle from '../components/ui/ThemeToggle.jsx';
import UserAvatar from '../components/ui/UserAvatar.jsx';
import Wordmark from '../components/ui/Wordmark.jsx';
import { cn } from '../components/ui/cn.js';
import { glass1 } from '../components/ui/glass.js';

// Authenticated application shell for Dashboard, Profile, and Settings pages
export default function DashboardLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const assistantName = user?.assistantName || 'AI Assistant';

  const handleLogout = async () => {
    await dispatch(logoutUser());
    toast.info('Signed out');
    navigate('/login', { replace: true });
  };

  return (
    <div className="flex min-h-full flex-col text-text">
      <header className="px-4 pt-4 md:px-6">
        <div
          className={cn(
            glass1,
            'mx-auto flex min-h-12 w-full max-w-chat flex-wrap items-center justify-between gap-3 px-4 py-2'
          )}
        >
          <Link to="/" className="shrink-0 rounded-md">
            <Wordmark />
          </Link>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Link
              to="/settings"
              title={`Active chatbot: ${assistantName}`}
              className="hidden h-badge items-center gap-1 rounded-full bg-accent-soft px-2 text-xs font-medium text-accent lg:inline-flex"
            >
              <Bot size={14} strokeWidth={1.75} aria-hidden="true" />
              <span className="max-w-28 truncate">{assistantName}</span>
            </Link>

            <ThemeToggle />

            <Link
              to="/profile"
              className="hidden items-center gap-2 rounded-full border border-glass-border bg-glass-inset py-1 pl-1 pr-3 transition-colors duration-150 hover:bg-hover-fill sm:flex"
            >
              <UserAvatar name={user?.name} src={user?.profilePictureUrl} size="sm" />
              <span className="max-w-28 truncate text-sm font-medium text-text">{user?.name}</span>
            </Link>

            <Button variant="glass" size="sm" onClick={handleLogout} className="shrink-0">
              <LogOut size={16} strokeWidth={1.75} />
              <span className="hidden sm:inline">Logout</span>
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
