import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CheckCircle2, Settings, UserCog } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import UserAvatar from '../../components/ui/UserAvatar.jsx';
import { cn } from '../../components/ui/cn.js';
import { glass1, glass2 } from '../../components/ui/glass.js';

// Authenticated dashboard landing view verifying session persistence
export default function DashboardPage() {
  const { user } = useSelector((state) => state.auth);

  return (
    <section className="space-y-4">
      <div className={cn(glass1, 'p-6')}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <UserAvatar name={user?.name} src={user?.profilePictureUrl} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight text-text">
                  Welcome, {user?.name}
                </h1>
                <span className="inline-flex h-badge items-center gap-1 rounded-full bg-success/12 px-2 text-xs font-medium text-success">
                  <CheckCircle2 size={14} strokeWidth={1.75} />
                  Authenticated
                </span>
              </div>
              <p className="mt-1 text-sm text-text-sub">
                Your session is verified and persists across page refreshes.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link to="/profile">
              <Button variant="glass" size="sm">
                <UserCog size={16} strokeWidth={1.75} />
                <span>Edit profile</span>
              </Button>
            </Link>
            <Link to="/settings">
              <Button variant="glass" size="sm">
                <Settings size={16} strokeWidth={1.75} />
                <span>Settings</span>
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className={cn(glass2, 'p-4')}>
            <p className="text-xs text-text-sub">Account email</p>
            <p className="mt-1 truncate text-sm font-medium text-text">{user?.email}</p>
          </div>
          <div className={cn(glass2, 'p-4')}>
            <p className="text-xs text-text-sub">Assistant name</p>
            <p className="mt-1 truncate text-sm font-medium text-text">
              {user?.assistantName || 'AI Assistant'}
            </p>
          </div>
          <div className={cn(glass2, 'p-4')}>
            <p className="text-xs text-text-sub">Theme preference</p>
            <p className="mt-1 truncate text-sm font-medium text-text">
              {user?.themePreference || 'LIGHT'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
