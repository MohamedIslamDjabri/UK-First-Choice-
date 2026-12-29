'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Home,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_DATA } from '@/Constants/data';
import { ARCHITECTURAL_EASE } from '@/components/MotionPrimitives';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [openMobilePath, setOpenMobilePath] = useState<string | null>(null);
  const [openServicesPath, setOpenServicesPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const mobileOpen = openMobilePath === pathname;
  const servicesOpen = openServicesPath === pathname;

  const setMobileOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setOpenMobilePath((prev) => {
      const current = prev === pathname;
      const next = typeof value === 'function' ? value(current) : value;
      return next ? pathname : null;
    });
  };
  const setServicesOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setOpenServicesPath((prev) => {
      const current = prev === pathname;
      const next = typeof value === 'function' ? value(current) : value;
      return next ? pathname : null;
    });
  };
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenServicesPath(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenServicesPath(null);
        setOpenMobilePath(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        scrolled
          ? 'bg-pure-white/95 backdrop-blur-md border-light-outline-variant shadow-[0_8px_28px_rgba(9,38,83,0.1)]'
          : 'bg-pure-white border-light-outline-variant shadow-[0_4px_20px_rgba(9,38,83,0.06)]'
      )}
    >
      {/* Slim desktop utility strip matching Stitch design */}
      <div className="hidden md:block bg-deep-navy text-pure-white">
        <div
          className={cn(
            'max-w-7xl mx-auto px-6 flex items-center justify-between text-xs font-medium tracking-wide transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            scrolled ? 'h-8' : 'h-9'
          )}
        >
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-bright-orange shrink-0" aria-hidden="true" />
              {SITE_DATA.navigation.utilityLocation}
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap text-pure-white/90">
              <Home className="w-3.5 h-3.5 text-bright-orange shrink-0" aria-hidden="true" />
              {SITE_DATA.navigation.utilityDescriptor}
            </span>
          </div>
          <Link
            href={SITE_DATA.navigation.utilityCtaHref}
            className="group inline-flex items-center gap-1.5 whitespace-nowrap hover:text-bright-orange transition-colors"
          >
            <span>{SITE_DATA.navigation.utilityCtaLabel}</span>
            <ArrowRight
              className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className={cn(
          'max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-8 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          scrolled ? 'h-[62px] lg:h-[68px]' : 'h-[68px] lg:h-[76px]'
        )}
      >
        <Link
          href="/"
          className="group shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy rounded"
          aria-label={SITE_DATA.company.name}
        >
          <Image
            src={SITE_DATA.company.logoPath}
            alt={SITE_DATA.company.logoAlt}
            width={108}
            height={72}
            priority
            className={cn(
              'w-auto object-contain transition-[height,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]',
              scrolled ? 'h-11 lg:h-12' : 'h-12 lg:h-14'
            )}
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {SITE_DATA.navigation.items.map((item) => {
            const active = isActive(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={cn(
                      'group relative inline-flex items-center gap-1 py-2 text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep-navy',
                      active
                        ? 'text-light-accent-text'
                        : 'text-deep-navy hover:text-light-accent-text'
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        servicesOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                    {active ? (
                      <motion.span
                        layoutId="header-active-underline"
                        transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-bright-orange rounded-full"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-bright-orange/80 rounded-full origin-left scale-x-0 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                        className="absolute left-0 top-full pt-2 w-64 z-50 origin-top-left"
                      >
                        <div className="bg-pure-white border border-light-outline-variant rounded-md shadow-[0_14px_34px_rgba(9,38,83,0.14)] py-2 overflow-hidden">
                          <Link
                            role="menuitem"
                            href={SITE_DATA.navigation.servicesOverviewHref}
                            prefetch={false}
                            className="group flex items-center justify-between px-4 py-2.5 text-sm font-semibold text-deep-navy border-b border-light-outline-variant/60 hover:bg-light-surface-container-low hover:text-light-accent-text transition-colors"
                          >
                            <span>{SITE_DATA.navigation.servicesOverviewLabel}</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 text-bright-orange transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                          {SITE_DATA.services.map((service, index) => (
                            <motion.div
                              key={service.slug}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.18,
                                delay: index * 0.025,
                                ease: ARCHITECTURAL_EASE,
                              }}
                            >
                              <Link
                                role="menuitem"
                                href={`/services/${service.slug}`}
                                prefetch={false}
                                className={cn(
                                  'block px-4 py-2.5 text-sm transition-[background-color,color,padding-left] duration-180 hover:bg-light-surface-container-low hover:pl-5',
                                  pathname === `/services/${service.slug}`
                                    ? 'font-semibold text-light-accent-text bg-light-surface-container-low/60 border-l-2 border-bright-orange'
                                    : 'font-medium text-deep-navy hover:text-light-accent-text'
                                )}
                              >
                                {service.shortTitle}
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className={cn(
                  'group relative py-2 text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep-navy',
                  active
                    ? 'text-light-accent-text'
                    : 'text-deep-navy hover:text-light-accent-text'
                )}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-bright-orange rounded-full"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-bright-orange/80 rounded-full origin-left scale-x-0 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Primary phone action + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={SITE_DATA.company.phoneHref}
            className="btn-motion group hidden sm:inline-flex items-center gap-2 bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-[13px] lg:text-[14px] px-4 py-2.5 rounded font-mono tabular-nums whitespace-nowrap shrink-0 shadow-[0_2px_10px_rgba(245,130,32,0.22)] hover:shadow-[0_6px_16px_rgba(245,130,32,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy"
          >
            <Phone
              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-rotate-12"
              aria-hidden="true"
            />
            <span>{SITE_DATA.company.phoneDisplay}</span>
          </a>

          <a
            href={SITE_DATA.company.phoneHref}
            aria-label={`Call ${SITE_DATA.company.phoneDisplay}`}
            className="btn-motion sm:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-bright-orange text-deep-navy shrink-0 hover:bg-bright-orange-hover"
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn-motion lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant text-deep-navy hover:bg-light-surface-container-low cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -60 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 60 }}
                  transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
                  className="inline-flex"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 60 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -60 }}
                  transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
                  className="inline-flex"
                >
                  <Menu className="w-5 h-5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile slide-in drawer with subtle scrim */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-deep-navy/25 backdrop-blur-[2px] -z-10"
            />
            <motion.nav
              key="mobile-drawer"
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
              className="lg:hidden bg-pure-white border-t border-light-outline-variant shadow-[0_18px_40px_rgba(9,38,83,0.16)] max-h-[calc(100dvh-68px)] overflow-y-auto"
            >
              <div className="px-4 py-4 space-y-1">
                {SITE_DATA.navigation.items.map((item, idx) => {
                  if (item.hasDropdown) {
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: idx * 0.035, ease: ARCHITECTURAL_EASE }}
                        className="py-1 border-y border-light-outline-variant/60 my-2"
                      >
                        <Link
                          href={SITE_DATA.navigation.servicesOverviewHref}
                          className={cn(
                            'group flex items-center justify-between px-3 py-2.5 text-[15px] font-semibold rounded transition-colors',
                            pathname === '/services'
                              ? 'text-light-accent-text bg-light-surface-container-low'
                              : 'text-deep-navy hover:bg-light-surface-container-low'
                          )}
                        >
                          <span>{SITE_DATA.navigation.servicesOverviewLabel}</span>
                          <ArrowRight
                            className="w-4 h-4 text-bright-orange transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                        <div className="pl-3 mt-1 space-y-0.5">
                          {SITE_DATA.services.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className={cn(
                                'block px-3 py-2 text-[14px] rounded transition-colors',
                                pathname === `/services/${service.slug}`
                                  ? 'font-semibold text-light-accent-text bg-light-surface-container-low border-l-2 border-bright-orange'
                                  : 'text-dark-grey hover:text-deep-navy hover:bg-light-surface-container-low'
                              )}
                            >
                              {service.shortTitle}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.035, ease: ARCHITECTURAL_EASE }}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          'block px-3 py-2.5 text-[15px] font-semibold rounded transition-colors',
                          isActive(item.href)
                            ? 'text-light-accent-text bg-light-surface-container-low'
                            : 'text-deep-navy hover:bg-light-surface-container-low'
                        )}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: 0.18, ease: ARCHITECTURAL_EASE }}
                  className="pt-4 mt-2 border-t border-light-outline-variant space-y-2.5"
                >
                  <Link
                    href="/get-a-quote"
                    className="btn-motion group flex items-center justify-center gap-2 w-full bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-sm py-3 px-4 rounded"
                  >
                    <span>{SITE_DATA.navigation.mobileQuoteLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={SITE_DATA.company.phoneHref}
                    className="btn-motion flex items-center justify-center gap-2 w-full bg-deep-navy text-pure-white font-mono text-sm font-medium py-3 px-4 rounded tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-bright-orange" aria-hidden="true" />
                    {SITE_DATA.company.phoneDisplay}
                  </a>
                </motion.div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
