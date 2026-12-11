import React, { useState } from 'react';

interface AcademyImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  darkFallback?: boolean;
  compact?: boolean;
}

export const AcademyImage: React.FC<AcademyImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'school',
  fallbackLabel,
  darkFallback = false,
  compact = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (compact) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`inline-flex items-center justify-center gap-1.5 px-2.5 text-center ${
            darkFallback ? 'bg-logo-bg text-gold' : 'bg-light-surface-container text-light-primary'
          } ${className}`}
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {fallbackIcon}
          </span>
          {fallbackLabel && (
            <span className="font-headline text-title-md tracking-wide">{fallbackLabel}</span>
          )}
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${
          darkFallback
            ? 'bg-gradient-to-br from-logo-bg via-light-primary to-light-inverse-surface text-light-on-primary'
            : 'bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-primary-container/40 text-light-primary'
        } ${className}`}
      >
        <span className="material-symbols-outlined text-4xl opacity-90" aria-hidden="true">
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="font-headline text-title-md max-w-xs">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
