import { Loader2 } from 'lucide-react';
import { cn } from './cn.js';

const VARIANT_CLASSES = {
  solid: 'bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-active',
  glass: 'bg-glass text-text border border-glass-border hover:bg-glass-strong active:bg-active-fill',
  ghost: 'bg-transparent text-text-sub hover:bg-hover-fill hover:text-text active:bg-active-fill',
  danger: 'bg-transparent text-danger border border-danger/40 hover:bg-hover-fill active:bg-active-fill',
};

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-ui',
  lg: 'h-12 px-5 text-base',
};

const ICON_SIZE_CLASSES = {
  sm: 'h-8 w-8 px-0',
  md: 'h-10 w-10 px-0',
  lg: 'h-12 w-12 px-0',
};

// Shared Aurora Frost button supporting solid, glass, ghost, and danger variants
export default function Button({
  variant = 'glass',
  size = 'md',
  icon = false,
  loading = false,
  disabled = false,
  className = '',
  children,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      aria-busy={loading || undefined}
      disabled={loading || disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-150 ease-out active:scale-98 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none',
        VARIANT_CLASSES[variant],
        icon ? ICON_SIZE_CLASSES[size] : SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {loading ? <Loader2 size={16} strokeWidth={1.75} className="animate-spin motion-reduce:animate-none" /> : children}
    </button>
  );
}
