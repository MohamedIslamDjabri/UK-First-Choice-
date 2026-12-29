import type { Metadata } from 'next';
import { SITE_DATA } from '@/Constants/data';
import { PageHeroBackground } from '@/components/PageHeroBackground';
import { ProjectGallery } from '@/components/ProjectGallery';
import { CtaBanner } from '@/components/CtaBanner';
import { AccentRule, HeroReveal } from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: SITE_DATA.seo.pages.ourWork.title,
  description: SITE_DATA.seo.pages.ourWork.description,
};

export default function OurWorkPage() {
  const { gallery } = SITE_DATA;

  return (
    <>
      <section aria-label={gallery.hero.eyebrow}>
        <PageHeroBackground
          {...SITE_DATA.innerPageHeroes.ourWork}
          contentClassName="py-16 lg:py-22"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <HeroReveal delay={0.04} y={10}>
                <div className="inline-flex items-center gap-3 mb-3">
                  <AccentRule mode="mount" delay={0.12} className="w-8 h-[2px]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-bright-orange">
                    {gallery.hero.eyebrow}
                  </p>
                </div>
              </HeroReveal>
              <HeroReveal delay={0.12} y={18}>
                <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.1] text-pure-white">
                  {gallery.hero.heading}
                </h1>
              </HeroReveal>
              <HeroReveal delay={0.22} y={14}>
                <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-pure-white/88 max-w-2xl">
                  {gallery.hero.subheading}
                </p>
              </HeroReveal>
            </div>
          </div>
        </PageHeroBackground>
      </section>

      <ProjectGallery />

      <CtaBanner
        heading={SITE_DATA.servicesPage.ctaBanner.heading}
        subheading={SITE_DATA.servicesPage.ctaBanner.subheading}
        primaryLabel={SITE_DATA.servicesPage.ctaBanner.primaryLabel}
        primaryHref={SITE_DATA.servicesPage.ctaBanner.primaryHref}
        showPhoneButton
      />
    </>
  );
}
