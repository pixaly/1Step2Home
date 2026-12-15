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
      <div className="relative overflow-hidden rounded-xl border border-[#E6E2DA] bg-[#EBE7DF] flex-1 min-h-[220px]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover block"
          />
        ) : (
          <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EFECE4] to-[#E3DED3] text-[#57534E]">
            <Home className="w-8 h-8 text-[#0F6E66] mb-2" aria-hidden="true" />
            <span className="text-sm font-medium text-[#18181B]">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs text-[#57534E] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
