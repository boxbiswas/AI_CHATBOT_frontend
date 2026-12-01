import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Settings, User } from 'lucide-react';
import { cn } from './cn.js';
import { glass1 } from './glass.js';

const NAV_ITEMS = [
  { to: '/', label: 'Chat', Icon: MessageSquare, end: true },
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/profile', label: 'Profile', Icon: User },
  { to: '/settings', label: 'Settings', Icon: Settings },
];

// Always-visible navigation rail anchored vertically on the right (bottom bar on mobile)
export default function RightNavRail() {
  return (
    <>
      <aside
        aria-label="Page navigation"
        className="hidden shrink-0 py-4 pr-4 md:flex"
      >
        <nav className={cn(glass1, 'flex w-44 flex-col gap-2 p-3')}>
          <p className="px-2 pt-1 text-xs font-medium text-text-muted">Menu</p>

          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ to, label, Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'relative flex h-10 items-center gap-2 rounded-md border px-3 text-sm transition-colors duration-150',
                    isActive
                      ? 'border-accent/40 bg-accent-soft font-medium text-accent'
                      : 'border-transparent text-text-sub hover:bg-hover-fill hover:text-text'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    <span className="flex-1 truncate">{label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-dot w-dot shrink-0 rounded-full bg-accent"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </aside>

      <nav
        aria-label="Mobile page navigation"
        className={cn(glass1, 'mx-3 mb-2 grid shrink-0 grid-cols-4 gap-1 rounded-lg p-1 md:hidden')}
      >
        {NAV_ITEMS.map(({ to, label, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-1 rounded-md border py-1.5 text-xs transition-colors duration-150',
                isActive
                  ? 'border-accent/40 bg-accent-soft font-medium text-accent'
                  : 'border-transparent text-text-sub hover:bg-hover-fill hover:text-text'
              )
            }
          >
            <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
