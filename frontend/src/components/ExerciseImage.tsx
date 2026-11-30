import { useEffect, useState } from 'react';

interface ExerciseImageProps {
  imageUrl?: string | null;
  alt?: string;
}

export function ExerciseImage({ imageUrl, alt = 'Ilustración vial del ejercicio' }: ExerciseImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setHasError(false);
  }, [imageUrl]);

  if (!imageUrl || hasError) return null;

  const isSvg = imageUrl.toLowerCase().endsWith('.svg');

  return (
    <div className="relative mt-4">
      {!loaded && (
        <div className="mb-4 h-[180px] w-full animate-pulse rounded-xl border border-slate-200/80 bg-slate-100 sm:h-[220px] sm:rounded-2xl" />
      )}
      <img
        src={imageUrl}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`mb-4 max-h-[210px] w-full rounded-xl border border-slate-200/80 bg-slate-50 shadow-xs transition-opacity duration-200 sm:max-h-[260px] sm:rounded-2xl ${
          isSvg ? 'object-contain' : 'object-cover'
        } ${loaded ? 'opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'}`}
      />
    </div>
  );
}

