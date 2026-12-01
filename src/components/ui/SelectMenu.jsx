import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from './cn.js';

// Aurora Frost floating dropdown menu replacing unstyled browser native select popups
export default function SelectMenu({
  id,
  label,
  prefix = '',
  value,
  options,
  onChange,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleSelect = (nextValue) => {
    setOpen(false);
    if (nextValue !== value) {
      onChange(nextValue);
    }
  };

  return (
    <div ref={containerRef} className={cn('relative inline-block', className)}>
      <button
        id={id}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-8 items-center gap-2 rounded-md border border-glass-border bg-glass-inset px-3 text-sm font-medium text-text transition-colors duration-150 hover:border-accent-ring hover:bg-hover-fill"
      >
        <span>
          {prefix}
          {selectedOption?.label}
        </span>
        <ChevronDown
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
          className={cn(
            'text-text-sub transition-transform duration-150 motion-reduce:transition-none',
            open && 'rotate-180'
          )}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute right-0 top-full z-50 mt-3 min-w-48 rounded-lg border border-glass-border bg-bg-1/95 p-1 shadow-lg backdrop-blur-lg backdrop-saturate-150 reduce-transparency:backdrop-blur-none"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={cn(
                    'flex h-10 w-full items-center justify-between gap-3 rounded-md px-3 text-left text-sm transition-colors duration-150',
                    isSelected
                      ? 'bg-accent-soft font-medium text-accent'
                      : 'text-text hover:bg-hover-fill'
                  )}
                >
                  <span>
                    {prefix}
                    {opt.label}
                  </span>
                  {isSelected && (
                    <Check size={16} strokeWidth={1.75} className="shrink-0 text-accent" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
