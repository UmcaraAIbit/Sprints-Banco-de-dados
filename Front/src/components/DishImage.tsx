import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function DishImage({ src, alt, title, className = 'h-44 w-full object-cover' }: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${className} flex flex-col items-center justify-center gap-2 bg-surface-container-low text-on-surface-variant border-b border-outline-variant px-4 text-center`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="h-6 w-6 text-primary opacity-70" aria-hidden="true" />
        <span className="text-body-sm font-medium text-on-surface-variant">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
