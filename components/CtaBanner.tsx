import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { SITE_DATA } from '@/Constants/data';
import { AccentRule, FadeIn } from '@/components/MotionPrimitives';

interface CtaBannerProps {
  heading: string;
  subheading: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showPhoneButton?: boolean;
}

export function CtaBanner({
  heading,
  subheading,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  showPhoneButton = false,
}: CtaBannerProps) {
  return (
    <section className="bg-deep-navy text-pure-white py-14 sm:py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <FadeIn direction="up" className="max-w-2xl">
          <AccentRule className="mb-4" delay={0.1} />
          <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-pure-white">
            {heading}
          </h2>
          <p className="mt-2 text-[15px] sm:text-[16px] text-pure-white/80 leading-relaxed">
            {subheading}
          </p>
        </FadeIn>

        <FadeIn delay={0.12} direction="up" className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href={primaryHref}
            className="btn-motion group inline-flex items-center justify-center gap-2 bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-sm px-6 py-3 rounded shadow-[0_4px_14px_rgba(245,130,32,0.22)] hover:shadow-[0_8px_22px_rgba(245,130,32,0.32)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
          >
            <span>{primaryLabel}</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>

          {showPhoneButton && (
            <a
              href={SITE_DATA.company.phoneHref}
              className="btn-motion group inline-flex items-center justify-center gap-2 border border-pure-white/35 hover:bg-pure-white/10 hover:border-pure-white/60 text-pure-white font-mono text-[13px] font-medium px-5 py-3 rounded whitespace-nowrap tabular-nums"
            >
              <Phone
                className="w-4 h-4 text-bright-orange shrink-0 transition-transform duration-200 group-hover:-rotate-12"
                aria-hidden="true"
              />
              {SITE_DATA.company.phoneDisplay}
            </a>
          )}

          {!showPhoneButton && secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="btn-motion inline-flex items-center justify-center border border-pure-white/35 hover:bg-pure-white/10 hover:border-pure-white/60 text-pure-white font-semibold text-sm px-6 py-3 rounded whitespace-nowrap"
            >
              {secondaryLabel}
            </Link>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
