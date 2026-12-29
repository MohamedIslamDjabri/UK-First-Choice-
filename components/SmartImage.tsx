'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { Home } from 'lucide-react';
import { cn } from '@/lib/utils';

type SmartImageProps = Omit<ImageProps, 'src' | 'alt'> & {
  src: string;
  alt: string;
  fallbackLabel?: string;
};

export function SmartImage({
  src,
  alt,
  className,
  fallbackLabel,
  ...props
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-light-surface-container text-deep-navy/70 p-6 text-center',
          props.fill ? 'absolute inset-0 h-full w-full' : 'w-full h-full'
        )}
      >
        <Home className="w-8 h-8 text-deep-navy/40" aria-hidden="true" />
        <span className="text-sm font-medium">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...props}
    />
  );
}
