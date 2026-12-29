'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { type SlideshowConfig } from '@/Constants/data';
import { cn } from '@/lib/utils';

interface BackgroundSlideshowProps {
  config: SlideshowConfig;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export function BackgroundSlideshow({
  config,
  className,
  contentClassName,
  children,
}: BackgroundSlideshowProps) {
  const totalSlides = config.slides.length;
  const [slideState, setSlideState] = useState<{ active: number; previous: number }>({
    active: 0,
    previous: -1,
  });
  const [preloadNext, setPreloadNext] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, true>>({});

  const activeIndex = slideState.active;
  const previousIndex = slideState.previous;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };

    const initTimer = window.setTimeout(() => {
      setPrefersReducedMotion(mq.matches);
      setIsTabHidden(document.hidden);
    }, 0);

    // Preload the upcoming slide well before the 5-second transition
    const preloadTimer = window.setTimeout(() => {
      if (!mq.matches && !document.hidden) {
        setPreloadNext(true);
      }
    }, 1000);

    mq.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.clearTimeout(initTimer);
      window.clearTimeout(preloadTimer);
      mq.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const isAutoPlaying = totalSlides > 1 && !isTabHidden && !prefersReducedMotion;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setSlideState((prev) => ({
        active: (prev.active + 1) % totalSlides,
        previous: prev.active,
      }));
    }, config.intervalMs);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, totalSlides, config.intervalMs]);

  const handleImageError = useCallback((src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  const nextIndex = totalSlides > 1 ? (activeIndex + 1) % totalSlides : 0;
  const fallbackFailed = Boolean(failedSrcs[config.fallbackImage]);
  const overlayPeak = Math.min(0.95, Math.max(0.45, config.overlayOpacity + 0.14));
  const overlayMid = Math.min(0.9, Math.max(0.35, config.overlayOpacity));
  const overlayEdge = Math.min(0.85, Math.max(0.28, config.overlayOpacity - 0.18));

  return (
    <div className={cn('relative overflow-hidden bg-deep-navy', className)}>
      {/* Full-width cinematic background photograph stack — no manual controls */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none" aria-hidden="true">
        {totalSlides === 0 && !fallbackFailed ? (
          <Image
            src={config.fallbackImage}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={78}
            referrerPolicy="no-referrer"
            className="object-cover object-center"
            onError={() => handleImageError(config.fallbackImage)}
          />
        ) : (
          config.slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const isPrev = index === previousIndex;
            const isNext = preloadNext && index === nextIndex;
            const useFallback = Boolean(failedSrcs[slide.src]);
            const resolvedSrc = useFallback ? config.fallbackImage : slide.src;
            const shouldMount = isActive || isPrev || isNext;

            if (!shouldMount || (useFallback && fallbackFailed)) {
              return null;
            }

            const shouldZoom =
              config.enableKenBurns && !prefersReducedMotion && (isActive || isPrev);
            const isAltDirection = index % 2 === 1;
            const slideOpacity = isActive || isPrev ? 1 : 0;

            return (
              <div
                key={`${config.id}-${index}`}
                className="absolute inset-0 overflow-hidden transition-opacity ease-in-out"
                style={{
                  opacity: slideOpacity,
                  transitionDuration: isActive ? `${config.transitionMs}ms` : '0ms',
                  zIndex: isActive ? 2 : isPrev ? 1 : 0,
                }}
              >
                <div
                  className={cn(
                    'relative w-full h-full',
                    shouldZoom && (isAltDirection ? 'ken-burns-active-alt' : 'ken-burns-active'),
                    shouldZoom && isTabHidden && 'ken-burns-paused'
                  )}
                  style={
                    shouldZoom
                      ? ({
                          animationDuration: `${config.zoomDurationMs}ms`,
                          '--kb-scale': String(config.zoomScale),
                        } as React.CSSProperties)
                      : undefined
                  }
                >
                  <Image
                    src={resolvedSrc}
                    alt=""
                    fill
                    priority={index === 0}
                    loading={index === 0 ? undefined : 'eager'}
                    sizes="100vw"
                    quality={80}
                    referrerPolicy="no-referrer"
                    className="object-cover"
                    style={{
                      objectPosition: slide.objectPosition || 'center center',
                    }}
                    onError={() => handleImageError(resolvedSrc)}
                  />
                </div>
              </div>
            );
          })
        )}

        {/* Dark navy gradient overlay configured from Constants/data.ts */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: `linear-gradient(100deg, rgba(9, 38, 83, ${overlayPeak}) 0%, rgba(9, 38, 83, ${overlayMid}) 52%, rgba(9, 38, 83, ${overlayEdge}) 100%)`,
          }}
        />
        {/* Subtle top/bottom vignette for balanced readability on all viewports */}
        <div className="absolute inset-x-0 bottom-0 h-28 z-10 bg-gradient-to-t from-[#061b3d]/65 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-20 z-10 bg-gradient-to-b from-[#061b3d]/35 to-transparent" />
      </div>

      {/* Stationary hero text and CTAs */}
      <div className={cn('relative z-20 w-full', contentClassName)}>{children}</div>
    </div>
  );
}
