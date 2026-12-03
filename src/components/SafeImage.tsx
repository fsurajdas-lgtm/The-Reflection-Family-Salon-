import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'The Reflection Family Salon',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161513] via-[#0B0B0C] to-[#241E12] p-6 text-center ${className}`}
      >
        <Sparkles className="mb-3 h-7 w-7 text-[#D4AF37]/80" aria-hidden="true" />
        <p className="font-serif text-lg tracking-wide text-[#F8F4EC]">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#F8F4EC]/60">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
