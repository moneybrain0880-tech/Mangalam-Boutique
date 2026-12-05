import { useEffect, useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackMonogram?: string;
  loading?: 'eager' | 'lazy';
  variant?: 'product' | 'logo';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackMonogram = 'म',
  loading = 'lazy',
  variant = 'product',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    if (variant === 'logo') {
      return (
        <div
          aria-label={alt}
          className={`flex items-center justify-center bg-[#6D1A1A] text-[#DFC58E] font-bold select-none ${className}`}
        >
          <span className="text-lg leading-none" style={{ fontFamily: 'var(--font-display-hi)' }}>
            {fallbackMonogram}
          </span>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#F5EFE4] via-[#EFE5D3] to-[#E8D8BC] text-[#6D1A1A] ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#C5A059] bg-[#6D1A1A]/10 flex items-center justify-center mb-3">
          <svg className="w-6 h-6 text-[#6D1A1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2L15 8.5L22 12L15 15.5L12 22L9 15.5L2 12L9 8.5L12 2Z" />
          </svg>
        </div>
        <span className="text-xs tracking-wide text-[#8C6A2E] mb-1">मंगलम् बुटीक</span>
        {fallbackTitle && (
          <p className="text-sm font-semibold text-[#6D1A1A] max-w-[18ch] leading-snug">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
