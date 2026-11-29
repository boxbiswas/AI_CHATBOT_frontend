import { cn } from '../ui/cn.js';
import { glass1, glass2 } from '../ui/glass.js';

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Read-only account metadata panel for the authenticated user
export default function AccountInfoCard({ user }) {
  const details = [
    { label: 'Email', value: user?.email || '—' },
    { label: 'Chatbot name', value: user?.assistantName || 'AI Assistant' },
    { label: 'Theme preference', value: user?.themePreference === 'DARK' ? 'Dark' : 'Light' },
    { label: 'Member since', value: formatDate(user?.createdAt) },
    { label: 'Last updated', value: formatDate(user?.updatedAt) },
  ];

  return (
    <div className={cn(glass1, 'p-6')}>
      <h2 className="text-lg font-medium text-text">Account information</h2>
      <p className="mt-1 text-sm text-text-sub">
        Saved preferences and membership details from your account.
      </p>

      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {details.map((item) => (
          <div key={item.label} className={cn(glass2, 'p-3')}>
            <dt className="text-xs text-text-sub">{item.label}</dt>
            <dd className="mt-1 truncate text-sm font-medium text-text">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
