import { useState } from 'react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function MediaImage({ src, alt, className = '', fallbackTitle }: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="media-fallback" role="img" aria-label={alt}>
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="18,4 33,30 3,30"
            stroke="#C6A15B"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="18" cy="14" r="3" stroke="#D8B56D" strokeWidth="1.2" />
        </svg>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.875rem' }}>
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
