import { useEffect, useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  wrapperClassName?: string;
}

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  wrapperClassName = '',
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Image preview unavailable'}
        className={`flex flex-col items-center justify-center gap-2 rounded-lg border border-[var(--line)] bg-[#0d111a] px-6 py-10 text-center text-[var(--muted)] ${wrapperClassName || 'w-full min-h-[200px]'}`}
      >
        <ImageOff className="w-6 h-6 text-[var(--accent)]/80" aria-hidden="true" />
        <p className="text-sm font-medium text-[var(--ink)]/90 max-w-md leading-snug">
          {fallbackLabel || alt || 'Preview image temporarily unavailable'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
