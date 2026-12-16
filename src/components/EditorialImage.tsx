import { ReactNode, useState } from 'react';
import { Home } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: ReactNode;
  className?: string;
}

export function EditorialImage({ src, alt, caption, className = '' }: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div className="relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] flex-1 min-h-[220px]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover block"
          />
        ) : (
          <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] text-[#475569]">
            <Home className="w-8 h-8 text-[#0F766E] mb-2" aria-hidden="true" />
            <span className="text-sm font-medium text-[#0F172A]">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-[#475569] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
