import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface BrandImageProps {
  src: string | null;
  alt: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function BrandImage({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  fallbackLabel = 'Fotografia oficial a aguardar',
  loading = 'lazy',
}: BrandImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative w-full ${aspectClassName} overflow-hidden bg-[#F0EAE2] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-5 h-5 text-[#8A8179] mb-2" aria-hidden="true" />
        <p className="text-xs text-[#665E57] leading-relaxed max-w-[22ch]">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${aspectClassName} overflow-hidden bg-[#EFE9E0] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}
