import type { Metadata } from 'next';
import { SITE_DATA } from '@/Constants/data';
import {
  AccentRule,
  FadeIn,
  HeroReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: SITE_DATA.seo.pages.privacyPolicy.title,
  description: SITE_DATA.seo.pages.privacyPolicy.description,
};

export default function PrivacyPolicyPage() {
  const { privacyPolicy } = SITE_DATA;

  return (
    <>
      <section className="bg-pure-white py-14 lg:py-18 border-b border-light-outline-variant/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <HeroReveal delay={0.04} y={10}>
            <div className="inline-flex items-center gap-3 mb-3">
              <AccentRule mode="mount" delay={0.12} className="w-8 h-[2px]" />
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text">
                {privacyPolicy.eyebrow}
              </p>
            </div>
          </HeroReveal>
          <HeroReveal delay={0.12} y={16}>
            <h1 className="font-display text-[36px] sm:text-[44px] leading-tight text-deep-navy">
              {privacyPolicy.heading}
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.2} y={12}>
            <p className="mt-4 text-[16px] leading-relaxed text-dark-grey">
              {privacyPolicy.subheading}
            </p>
            <p className="mt-3 font-mono text-xs text-dark-grey">
              {privacyPolicy.lastUpdatedPlaceholder}
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="bg-light-surface py-14 lg:py-18">
        <FadeIn className="max-w-4xl mx-auto px-4 sm:px-6">
          <StaggerGroup
            stagger={0.07}
            className="bg-pure-white border border-light-outline-variant rounded-md p-7 sm:p-10 space-y-8"
          >
            {privacyPolicy.sections.map((section) => (
              <StaggerItem key={section.heading} y={12}>
                <section>
                  <h2 className="font-display text-[24px] text-deep-navy mb-3">
                    {section.heading}
                  </h2>
                  <div className="space-y-3 text-[15.5px] leading-[1.7] text-dark-grey">
                    {section.paragraphs.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </FadeIn>
      </section>
    </>
  );
}
