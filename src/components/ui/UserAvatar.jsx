import { useState } from 'react';
import { cn } from './cn.js';

const SIZE_CLASSES = {
  sm: 'h-6 w-6 text-xs',
  md: 'h-8 w-8 text-xs',
  lg: 'h-16 w-16 text-lg',
};

// Circular user avatar displaying image URL with graceful initials fallback
export default function UserAvatar({ name = 'User', src = '', size = 'md', className = '' }) {
  const [failedSrc, setFailedSrc] = useState('');
  const trimmedSrc = (src || '').trim();
  const showImage = Boolean(trimmedSrc) && failedSrc !== trimmedSrc;

  const initials = (name || 'U')
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-glass-border bg-accent-soft font-medium text-accent',
        SIZE_CLASSES[size],
        className
      )}
    >
      {showImage ? (
        <img
          src={trimmedSrc}
          alt={name || 'User avatar'}
          onError={() => setFailedSrc(trimmedSrc)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}
    </span>
  );
}
