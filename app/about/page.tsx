import type { Metadata } from 'next';
import { SITE_DATA } from '@/Constants/data';
import { SmartImage } from '@/components/SmartImage';
import { CtaBanner } from '@/components/CtaBanner';
import {
  AccentRule,
  FadeIn,
  HeroReveal,
  ImageReveal,
  ParallaxFrame,
  StaggerGroup,
  StaggerItem,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: SITE_DATA.seo.pages.about.title,
  description: SITE_DATA.seo.pages.about.description,
};

export default function AboutPage() {
  const { about } = SITE_DATA;

  return (
    <>
      {/* Hero */}
      <section className="bg-pure-white py-14 lg:py-20 border-b border-light-outline-variant/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <HeroReveal delay={0.04} y={10}>
              <div className="inline-flex items-center gap-3 mb-3">
                <AccentRule mode="mount" delay={0.12} className="w-8 h-[2px]" />
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text">
                  {about.hero.eyebrow}
                </p>
              </div>
            </HeroReveal>
            <HeroReveal delay={0.12} y={18}>
              <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.1] text-deep-navy">
                {about.hero.heading}
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.22} y={14}>
              <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-dark-grey max-w-xl">
                {about.hero.subheading}
              </p>
            </HeroReveal>
          </div>
          <div className="lg:col-span-6">
            <ImageReveal
              mode="mount"
              delay={0.16}
              className="rounded-md border border-light-outline-variant shadow-[0_10px_28px_rgba(9,38,83,0.07)]"
            >
              <ParallaxFrame offset={12} className="h-72 sm:h-96 lg:h-[400px] w-full">
                <SmartImage
                  src={about.hero.image}
                  alt={about.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover hero-ambient-zoom"
                />
              </ParallaxFrame>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-light-surface py-16 lg:py-20 border-b border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <FadeIn className="lg:col-span-5">
            <AccentRule className="mb-3" delay={0.08} />
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
              {about.introduction.eyebrow}
            </p>
            <h2 className="font-display text-[30px] sm:text-[36px] leading-[1.15] text-deep-navy">
              {about.introduction.heading}
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-7 space-y-4 text-[16px] leading-[1.7] text-dark-grey">
            {about.introduction.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* Commitment to Quality */}
      <section className="bg-pure-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <ImageReveal className="rounded-md border border-light-outline-variant shadow-[0_10px_28px_rgba(9,38,83,0.07)]">
              <ParallaxFrame offset={12} className="h-72 sm:h-96 lg:h-[420px] w-full">
                <SmartImage
                  src={about.commitment.image}
                  alt={about.commitment.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ParallaxFrame>
            </ImageReveal>
          </div>
          <FadeIn delay={0.1} className="lg:col-span-6">
            <AccentRule className="mb-3" delay={0.14} />
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
              {about.commitment.eyebrow}
            </p>
            <h2 className="font-display text-[30px] sm:text-[36px] leading-[1.15] text-deep-navy">
              {about.commitment.heading}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-dark-grey">
              {about.commitment.body}
            </p>

            <StaggerGroup
              stagger={0.08}
              className="mt-8 pt-6 border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {about.commitment.pillars.map((pillar) => (
                <StaggerItem key={pillar.title} y={14}>
                  <h3 className="font-body text-[16px] font-semibold text-deep-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-dark-grey">
                    {pillar.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </FadeIn>
        </div>
      </section>

      {/* Working Approach Steps */}
      <section className="bg-light-surface py-16 lg:py-20 border-t border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="mb-10">
            <AccentRule className="mb-3" delay={0.08} />
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
              {about.approach.eyebrow}
            </p>
            <h2 className="font-display text-[30px] sm:text-[36px] leading-[1.15] text-deep-navy">
              {about.approach.heading}
            </h2>
          </FadeIn>

          <StaggerGroup
            stagger={0.09}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {about.approach.steps.map((step) => (
              <StaggerItem key={step.stepNumber} y={18}>
                <div className="card-motion accent-line-hover bg-pure-white border border-light-outline-variant rounded-md p-6 h-full overflow-hidden">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.05em] text-light-accent-text mb-2">
                    {step.stepNumber}
                  </p>
                  <h3 className="font-body text-[18px] font-semibold text-deep-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-dark-grey">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBanner
        heading={about.ctaBanner.heading}
        subheading={about.ctaBanner.subheading}
        primaryLabel={about.ctaBanner.primaryLabel}
        primaryHref={about.ctaBanner.primaryHref}
        showPhoneButton
      />
    </>
  );
}
