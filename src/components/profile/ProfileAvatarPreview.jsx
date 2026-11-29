import { useState } from 'react';
import { AlertCircle, CheckCircle2, ImageOff, Trash2 } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { cn } from '../ui/cn.js';
import { glass2 } from '../ui/glass.js';

// Live avatar preview shown before saving a pasted profile picture URL
export default function ProfileAvatarPreview({
  name,
  previewUrl,
  isDirty,
  urlError,
  onClear,
}) {
  const [loadedUrl, setLoadedUrl] = useState('');
  const [failedUrl, setFailedUrl] = useState('');

  const trimmedUrl = (previewUrl || '').trim();
  const hasValidSyntax = Boolean(trimmedUrl) && !urlError;
  const imageFailed = hasValidSyntax && failedUrl === trimmedUrl;
  const imageLoaded = hasValidSyntax && loadedUrl === trimmedUrl && !imageFailed;

  const initials = (name || 'U')
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={cn(glass2, 'flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between')}>
      <div className="flex items-center gap-4">
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-glass-border bg-accent-soft text-lg font-semibold text-accent">
          {hasValidSyntax && !imageFailed ? (
            <img
              src={trimmedUrl}
              alt="Profile preview"
              onLoad={() => setLoadedUrl(trimmedUrl)}
              onError={() => setFailedUrl(trimmedUrl)}
              className="h-full w-full object-cover"
            />
          ) : imageFailed ? (
            <ImageOff size={20} strokeWidth={1.75} className="text-warning" aria-hidden="true" />
          ) : (
            <span>{initials}</span>
          )}
        </div>

        <div className="min-w-0">
          <p className="text-sm font-medium text-text">Profile photo preview</p>
          {!trimmedUrl && (
            <p className="mt-0.5 text-sm text-text-sub">
              Paste an image URL below to preview it before saving.
            </p>
          )}
          {trimmedUrl && urlError && (
            <p className="mt-0.5 text-sm text-danger">{urlError}</p>
          )}
          {imageFailed && (
            <p className="mt-0.5 flex items-center gap-1 text-sm text-warning">
              <AlertCircle size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span>Could not load image from this URL.</span>
            </p>
          )}
          {imageLoaded && (
            <p className="mt-0.5 flex items-center gap-1 text-sm text-success">
              <CheckCircle2 size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              <span>{isDirty ? 'Preview ready — save to apply' : 'Current saved profile image'}</span>
            </p>
          )}
        </div>
      </div>

      {trimmedUrl && (
        <Button variant="ghost" size="sm" onClick={onClear} className="self-start sm:self-center">
          <Trash2 size={16} strokeWidth={1.75} />
          <span>Remove URL</span>
        </Button>
      )}
    </div>
  );
}
