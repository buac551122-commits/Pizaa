import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function FoodImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  loading = 'lazy',
}: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#151515] ${aspectClassName} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#151515] via-[#0d0d1d] to-[#080817] p-6 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F5C400]/30 bg-[#080817] text-[#F5C400]">
            <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="max-w-xs text-xs text-[#C8C8C8]">{alt}</p>
        </div>
      )}
    </div>
  );
}
