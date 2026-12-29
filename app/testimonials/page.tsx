import type { Metadata } from 'next';
import { SITE_DATA } from '@/Constants/data';
import { PageHeroBackground } from '@/components/PageHeroBackground';
import { CtaBanner } from '@/components/CtaBanner';
import {
  AccentRule,
  HeroReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: SITE_DATA.seo.pages.testimonials.title,
  description: SITE_DATA.seo.pages.testimonials.description,
};

export default function TestimonialsPage() {
  const { testimonialsPage } = SITE_DATA;

  return (
    <>
      <section aria-label={testimonialsPage.eyebrow}>
        <PageHeroBackground
          {...SITE_DATA.innerPageHeroes.testimonials}
          contentClassName="py-16 lg:py-22"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <HeroReveal delay={0.04} y={10}>
                <div className="inline-flex items-center gap-3 mb-3">
                  <AccentRule mode="mount" delay={0.12} className="w-8 h-[2px]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-bright-orange">
                    {testimonialsPage.eyebrow}
                  </p>
                </div>
              </HeroReveal>
              <HeroReveal delay={0.12} y={18}>
                <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.1] text-pure-white">
                  {testimonialsPage.heading}
                </h1>
              </HeroReveal>
              <HeroReveal delay={0.22} y={14}>
                <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-pure-white/88 max-w-2xl">
                  {testimonialsPage.subheading}
                </p>
              </HeroReveal>
            </div>
          </div>
        </PageHeroBackground>
      </section>

      <section className="bg-light-surface py-14 lg:py-20">
        <StaggerGroup stagger={0.1} className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
          {testimonialsPage.items.map((item) => (
            <StaggerItem key={item.id} y={18}>
              <article className="card-motion accent-line-hover bg-pure-white border border-light-outline-variant rounded-md p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start overflow-hidden">
                <div className="md:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.05em] text-light-accent-text mb-2">
                    {item.categoryLabel}
                  </p>
                  <h2 className="font-display text-[22px] sm:text-[24px] leading-snug text-deep-navy">
                    {item.customerName}
                  </h2>
                  <p className="mt-1.5 text-sm text-dark-grey">{item.location}</p>
                </div>
                <div className="md:col-span-8">
                  <blockquote className="text-[16px] sm:text-[17px] leading-[1.7] text-deep-navy italic">
                    “{item.quote}”
                  </blockquote>
                  {item.isPlaceholder && (
                    <p className="mt-4 text-xs text-dark-grey">
                      {testimonialsPage.noteLabel}
                    </p>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <CtaBanner
        heading={testimonialsPage.ctaBanner.heading}
        subheading={testimonialsPage.ctaBanner.subheading}
        primaryLabel={testimonialsPage.ctaBanner.primaryLabel}
        primaryHref={testimonialsPage.ctaBanner.primaryHref}
        secondaryLabel={testimonialsPage.ctaBanner.secondaryLabel}
        secondaryHref={testimonialsPage.ctaBanner.secondaryHref}
      />
    </>
  );
}
