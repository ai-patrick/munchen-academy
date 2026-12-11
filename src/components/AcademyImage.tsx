import React, { useState } from 'react';

interface AcademyImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  darkFallback?: boolean;
}

export const AcademyImage: React.FC<AcademyImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon = 'school',
  fallbackLabel,
  darkFallback = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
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
