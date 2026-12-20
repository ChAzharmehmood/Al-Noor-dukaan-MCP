import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

/**
 * Image wrapper enforcing referrerPolicy and graceful styled fallback
 * so no broken image frame can ever appear in the layout.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE0] to-[#DFD4BF] px-4 text-center text-[#113124] ${className}`}
      >
        <Leaf className="mb-2 h-6 w-6 text-[#9F7932]" aria-hidden="true" />
        <span className="font-serif text-base font-semibold">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
