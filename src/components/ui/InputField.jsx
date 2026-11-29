import { useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { cn } from './cn.js';

// Glass 2 form input with leading icon, password toggle, and accessible error state
export default function InputField({
  id,
  label,
  type = 'text',
  icon: Icon,
  error = '',
  helperText = '',
  className = '',
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-1 block text-sm font-medium text-text">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={18}
            strokeWidth={1.75}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-text-sub"
          />
        )}

        <input
          id={id}
          type={inputType}
          aria-invalid={Boolean(error) || undefined}
          className={cn(
            'h-10 w-full rounded-md border border-glass-border bg-glass-inset text-base text-text placeholder:text-text-muted transition-colors duration-150 hover:border-accent-ring focus:border-accent',
            Icon ? 'pl-10' : 'px-3',
            isPassword ? 'pr-10' : 'pr-3',
            error && 'border-danger hover:border-danger focus:border-danger',
            className
          )}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-md text-text-sub hover:bg-hover-fill hover:text-text"
          >
            {showPassword ? <EyeOff size={16} strokeWidth={1.75} /> : <Eye size={16} strokeWidth={1.75} />}
          </button>
        )}
      </div>

      {error ? (
        <p className="mt-1 flex items-center gap-1 text-sm text-danger" role="alert">
          <AlertCircle size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : (
        helperText && <p className="mt-1 text-sm text-text-sub">{helperText}</p>
      )}
    </div>
  );
}
