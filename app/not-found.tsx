import Link from 'next/link';
import { ArrowLeft, Phone } from 'lucide-react';
import { SITE_DATA } from '@/Constants/data';

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28 bg-light-surface">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-3">
          Page Not Found
        </p>
        <h1 className="font-display text-[36px] sm:text-[44px] leading-tight text-deep-navy">
          We couldn’t find that page
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-dark-grey">
          The page may have moved or the address may be incorrect. You can return to the homepage or call our Cardiff team directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-deep-navy hover:bg-deep-navy-dark text-pure-white font-semibold text-sm px-6 py-3 rounded transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Return Home
          </Link>
          <a
            href={SITE_DATA.company.phoneHref}
            className="inline-flex items-center gap-2 bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-mono text-[13px] font-semibold px-6 py-3 rounded transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            {SITE_DATA.company.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
