import type { Metadata } from 'next';
import { SITE_DATA } from '@/Constants/data';
import { FaqAccordion } from '@/components/FaqAccordion';
import { CtaBanner } from '@/components/CtaBanner';
import { AccentRule, FadeIn, HeroReveal } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: SITE_DATA.seo.pages.faqs.title,
  description: SITE_DATA.seo.pages.faqs.description,
};

export default function FaqsPage() {
  const { faqsPage } = SITE_DATA;

  return (
    <>
      <section className="bg-pure-white py-14 lg:py-20 border-b border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <HeroReveal delay={0.04} y={10}>
            <div className="inline-flex items-center gap-3 mb-3">
              <AccentRule mode="mount" delay={0.12} className="w-8 h-[2px]" />
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text">
                {faqsPage.eyebrow}
              </p>
            </div>
          </HeroReveal>
          <HeroReveal delay={0.12} y={18}>
            <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.1] text-deep-navy max-w-2xl">
              {faqsPage.heading}
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.22} y={14}>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-dark-grey max-w-2xl">
              {faqsPage.subheading}
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="bg-light-surface py-14 lg:py-20">
        <FadeIn y={16} className="max-w-4xl mx-auto px-4 sm:px-6">
          <FaqAccordion items={faqsPage.items} defaultOpenIndex={0} />
        </FadeIn>
      </section>

      <CtaBanner
        heading={faqsPage.ctaBanner.heading}
        subheading={faqsPage.ctaBanner.subheading}
        primaryLabel={faqsPage.ctaBanner.primaryLabel}
        primaryHref={faqsPage.ctaBanner.primaryHref}
      />
    </>
  );
}
