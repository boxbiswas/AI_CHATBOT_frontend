import { cn } from './cn.js';

// Dialog brand wordmark: 10px accent dot paired with Inter semibold label
export default function Wordmark({ className = '' }) {
  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <span aria-hidden="true" className="h-3 w-3 rounded-full bg-accent" />
      <span className="text-xl font-semibold tracking-tight text-text">Dialog</span>
    </div>
  );
}
