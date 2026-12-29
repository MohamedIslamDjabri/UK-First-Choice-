import type { Metadata } from 'next';
import { SITE_DATA } from '@/Constants/data';
import { SmartImage } from '@/components/SmartImage';
import { ProjectGallery } from '@/components/ProjectGallery';
import { CtaBanner } from '@/components/CtaBanner';
import {
  AccentRule,
  HeroReveal,
  ImageReveal,
  ParallaxFrame,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: SITE_DATA.seo.pages.ourWork.title,
  description: SITE_DATA.seo.pages.ourWork.description,
};

export default function OurWorkPage() {
  const { gallery } = SITE_DATA;

  return (
    <>
      <section className="bg-deep-navy text-pure-white py-14 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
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
              <p className="mt-4 text-[16px] leading-[1.65] text-pure-white/85 max-w-md">
                {gallery.hero.subheading}
              </p>
            </HeroReveal>
          </div>
          <div className="lg:col-span-7">
            <ImageReveal
              mode="mount"
              delay={0.16}
              className="rounded-md border border-pure-white/20"
            >
              <ParallaxFrame offset={12} className="h-72 sm:h-80 lg:h-[380px] w-full">
                <SmartImage
                  src={gallery.hero.image}
                  alt={gallery.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover hero-ambient-zoom"
                />
              </ParallaxFrame>
            </ImageReveal>
          </div>
        </div>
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
