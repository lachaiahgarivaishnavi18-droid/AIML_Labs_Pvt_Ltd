import { useState } from 'react';
import { Layers } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function StudioImage({ src, alt, className = 'w-full h-72 md:h-96 object-cover' }: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-navy-deep via-dark-surface-container to-dark-surface-container-high flex flex-col items-center justify-center gap-3 p-6 text-center`}
      >
        <Layers className="w-10 h-10 text-electric-blue" aria-hidden="true" />
        <p className="font-title text-title-md text-light-surface-bright max-w-xs">{alt}</p>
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
}
