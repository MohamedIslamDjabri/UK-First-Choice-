'use client';

import { useState } from 'react';
import { Columns2, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SmartImage } from '@/components/SmartImage';
import { ARCHITECTURAL_EASE, FadeIn } from '@/components/MotionPrimitives';
import { cn } from '@/lib/utils';

interface BeforeAfterComparisonProps {
  eyebrow: string;
  heading: string;
  beforeImage: string;
  beforeAlt: string;
  beforeCaption: string;
  afterImage: string;
  afterAlt: string;
  afterCaption: string;
}

export function BeforeAfterComparison({
  eyebrow,
  heading,
  beforeImage,
  beforeAlt,
  beforeCaption,
  afterImage,
  afterAlt,
  afterCaption,
}: BeforeAfterComparisonProps) {
  const [viewMode, setViewMode] = useState<'side-by-side' | 'slider'>('side-by-side');
  const [position, setPosition] = useState(50);

  return (
    <section className="bg-light-surface-container-low border-y border-light-outline-variant/80 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
              {eyebrow}
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-deep-navy">
              {heading}
            </h2>
          </div>

          <div
            role="group"
            aria-label="Comparison view mode"
            className="inline-flex items-center gap-1 p-1 bg-pure-white border border-light-outline-variant rounded-md self-start"
          >
            <button
              type="button"
              onClick={() => setViewMode('side-by-side')}
              className={cn(
                'relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap',
                viewMode === 'side-by-side'
                  ? 'text-pure-white'
                  : 'text-deep-navy hover:bg-light-surface-container-low'
              )}
            >
              {viewMode === 'side-by-side' && (
                <motion.span
                  layoutId="comparison-mode-pill"
                  transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-0 bg-deep-navy rounded"
                  aria-hidden="true"
                />
              )}
              <Columns2 className="w-3.5 h-3.5 relative z-10" aria-hidden="true" />
              <span className="relative z-10">Side by Side</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('slider')}
              className={cn(
                'relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap',
                viewMode === 'slider'
                  ? 'text-pure-white'
                  : 'text-deep-navy hover:bg-light-surface-container-low'
              )}
            >
              {viewMode === 'slider' && (
                <motion.span
                  layoutId="comparison-mode-pill"
                  transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-0 bg-deep-navy rounded"
                  aria-hidden="true"
                />
              )}
              <SlidersHorizontal className="w-3.5 h-3.5 relative z-10" aria-hidden="true" />
              <span className="relative z-10">Slider View</span>
            </button>
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          {viewMode === 'side-by-side' ? (
            <motion.div
              key="side-by-side"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <figure className="group card-motion bg-pure-white border border-light-outline-variant rounded-md overflow-hidden">
                <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                  <SmartImage
                    src={beforeImage}
                    alt={beforeAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-sm font-semibold text-deep-navy border-t border-light-outline-variant">
                  {beforeCaption}
                </figcaption>
              </figure>

              <figure className="group card-motion bg-pure-white border border-light-outline-variant rounded-md overflow-hidden">
                <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                  <SmartImage
                    src={afterImage}
                    alt={afterAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-sm font-semibold text-light-accent-text border-t border-light-outline-variant">
                  {afterCaption}
                </figcaption>
              </figure>
            </motion.div>
          ) : (
            <motion.div
              key="slider"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
              className="bg-pure-white border border-light-outline-variant rounded-md overflow-hidden shadow-[0_6px_24px_rgba(9,38,83,0.06)]"
            >
              <div className="group relative h-80 sm:h-[420px] lg:h-[480px] w-full select-none overflow-hidden">
                <SmartImage
                  src={afterImage}
                  alt={afterAlt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 overflow-hidden transition-[clip-path] duration-75 ease-out"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <SmartImage
                    src={beforeImage}
                    alt={beforeAlt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-pure-white shadow-[0_0_12px_rgba(9,38,83,0.5)] pointer-events-none transition-[left] duration-75 ease-out"
                  style={{ left: `${position}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-deep-navy border-2 border-pure-white flex items-center justify-center text-pure-white shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
                <span className="absolute top-3 left-3 bg-deep-navy/90 text-pure-white text-xs font-semibold px-2.5 py-1 rounded transition-transform duration-200 group-hover:translate-x-0.5">
                  Before
                </span>
                <span className="absolute top-3 right-3 bg-bright-orange text-deep-navy text-xs font-semibold px-2.5 py-1 rounded transition-transform duration-200 group-hover:-translate-x-0.5">
                  After
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={position}
                  onChange={(e) => setPosition(Number(e.target.value))}
                  aria-label="Adjust before and after image comparison"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>
              <div className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm border-t border-light-outline-variant">
                <span className="font-semibold text-deep-navy">{beforeCaption}</span>
                <span className="font-semibold text-light-accent-text">{afterCaption}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
