import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface PageHeroBackgroundProps {
  src: string;
  objectPosition?: string;
  overlayOpacity?: number;
  priority?: boolean;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export function PageHeroBackground({
  src,
  objectPosition = 'center center',
  overlayOpacity = 0.74,
  priority = true,
  className,
  contentClassName,
  children,
}: PageHeroBackgroundProps) {
  const overlayPeak = Math.min(0.95, Math.max(0.5, overlayOpacity + 0.14));
  const overlayMid = Math.min(0.92, Math.max(0.42, overlayOpacity));
  const overlayEdge = Math.min(0.86, Math.max(0.32, overlayOpacity - 0.16));

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-deep-navy min-h-[290px] sm:min-h-[330px] lg:min-h-[370px] flex items-center',
        className
      )}
    >
      <div className="absolute inset-0 z-0 pointer-events-none select-none" aria-hidden="true">
        <Image
          src={src}
          alt=""
          fill
          priority={priority}
          sizes="100vw"
          quality={78}
          referrerPolicy="no-referrer"
          className="object-cover"
          style={{ objectPosition }}
        />
        <div
          className="absolute inset-0 z-10"
          style={{
            background: `linear-gradient(100deg, rgba(9, 38, 83, ${overlayPeak}) 0%, rgba(9, 38, 83, ${overlayMid}) 55%, rgba(9, 38, 83, ${overlayEdge}) 100%)`,
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-20 z-10 bg-gradient-to-t from-[#061b3d]/55 to-transparent" />
      </div>

      <div className={cn('relative z-20 w-full', contentClassName)}>{children}</div>
    </div>
  );
}
