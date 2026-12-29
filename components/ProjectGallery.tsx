'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_DATA, type ProjectCategory } from '@/Constants/data';
import { SmartImage } from '@/components/SmartImage';
import { ARCHITECTURAL_EASE } from '@/components/MotionPrimitives';
import { cn } from '@/lib/utils';

export function ProjectGallery() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? SITE_DATA.gallery.projects
      : SITE_DATA.gallery.projects.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <section className="py-12 sm:py-16 bg-light-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Category filter bar with shared-element gliding active background */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-light-outline-variant"
        >
          {SITE_DATA.gallery.categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'relative px-4 py-2 text-sm font-semibold rounded border transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy',
                  active
                    ? 'text-pure-white border-deep-navy'
                    : 'bg-pure-white text-deep-navy border-light-outline-variant hover:border-deep-navy/40 hover:bg-light-surface-container-low'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                    className="absolute inset-0 bg-deep-navy rounded-[3px] -z-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric editorial grid with smooth layout & entrance/exit animations */}
        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            className="bg-pure-white border border-light-outline-variant rounded-md p-12 text-center text-dark-grey"
          >
            {SITE_DATA.gallery.emptyState}
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const isAll = selectedCategory === 'All Projects';
                const spanClass = isAll
                  ? index === 0
                    ? 'md:col-span-7'
                    : index === 1
                      ? 'md:col-span-5'
                      : 'md:col-span-6'
                  : filteredProjects.length === 1
                    ? 'md:col-span-12'
                    : 'md:col-span-6';

                const imageHeight =
                  isAll && (index === 0 || index === 1)
                    ? 'h-72 sm:h-80 lg:h-[380px]'
                    : 'h-64 sm:h-72 lg:h-[300px]';

                return (
                  <motion.article
                    layout
                    key={project.slug}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96, y: 8 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min(index * 0.055, 0.28),
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className={cn(
                      spanClass,
                      'group card-motion accent-line-hover bg-pure-white border border-light-outline-variant hover:border-deep-navy/25 rounded-md overflow-hidden flex flex-col'
                    )}
                  >
                    <Link href={`/our-work/${project.slug}`} className="flex flex-col h-full">
                      <div
                        className={cn(
                          'relative w-full overflow-hidden bg-light-surface-container',
                          imageHeight
                        )}
                      >
                        <SmartImage
                          src={project.coverImage}
                          alt={project.coverAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 58vw"
                          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        />
                        {/* Subtle navy hover overlay */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-deep-navy/55 via-deep-navy/10 to-transparent opacity-0 transition-opacity duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 bg-deep-navy/90 text-pure-white text-xs font-semibold px-3 py-1.5 rounded translate-y-2 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          <span>View Project</span>
                          <ArrowRight className="w-3.5 h-3.5 text-bright-orange" />
                        </span>
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                          <span className="font-semibold uppercase tracking-[0.05em] text-light-accent-text">
                            {project.entryLabel}
                          </span>
                          <span className="font-mono text-dark-grey">
                            {project.location}
                          </span>
                        </div>
                        <h2 className="font-display text-[22px] sm:text-[26px] leading-snug text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                          {project.title}
                        </h2>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-dark-grey flex-1">
                          {project.summary}
                        </p>
                        <div className="mt-4 pt-3 border-t border-light-outline-variant/60 inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                          <span>View Project Details</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
