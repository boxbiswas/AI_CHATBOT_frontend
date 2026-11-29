import { useSelector } from 'react-redux';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { cn } from '../../components/ui/cn.js';
import { glass1, glass2 } from '../../components/ui/glass.js';

// Authenticated dashboard landing view verifying session persistence
export default function DashboardPage() {
  const { user } = useSelector((state) => state.auth);

  return (
    <section className="space-y-4">
      <div className={cn(glass1, 'p-6')}>
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
            <Sparkles size={20} strokeWidth={1.75} />
          </div>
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
