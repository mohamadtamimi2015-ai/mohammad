import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  caption,
  className = '',
  containerClassName = '',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${containerClassName}`}>
      <div className="relative w-full h-full overflow-hidden bg-[#ECEEF1] border border-[#E2E5EA]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="w-full h-full min-h-[260px] flex flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-br from-[#F2F3F5] via-[#E8ECF0] to-[#DFE5EC] text-[#12335B]"
          >
            <Building2 className="w-8 h-8 opacity-70" strokeWidth={1.5} />
            <p className="font-serif text-lg text-[#111827] max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#5B6472] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
