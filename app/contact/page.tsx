import type { Metadata } from 'next';
import { Map, MapPin, Phone } from 'lucide-react';
import { SITE_DATA } from '@/Constants/data';
import { PageHeroBackground } from '@/components/PageHeroBackground';
import { EnquiryForm } from '@/components/EnquiryForm';
import { FaqAccordion } from '@/components/FaqAccordion';
import {
  AccentRule,
  FadeIn,
  HeroReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: SITE_DATA.seo.pages.contact.title,
  description: SITE_DATA.seo.pages.contact.description,
};

export default function ContactPage() {
  const { contactPage, company } = SITE_DATA;

  return (
    <>
      <section aria-label={contactPage.eyebrow}>
        <PageHeroBackground
          {...SITE_DATA.innerPageHeroes.contact}
          contentClassName="py-16 lg:py-22"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <HeroReveal delay={0.04} y={10}>
                <div className="inline-flex items-center gap-3 mb-3">
                  <AccentRule mode="mount" delay={0.12} className="w-8 h-[2px]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-bright-orange">
                    {contactPage.eyebrow}
                  </p>
                </div>
              </HeroReveal>
              <HeroReveal delay={0.12} y={18}>
                <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.1] text-pure-white">
                  {contactPage.heading}
                </h1>
              </HeroReveal>
              <HeroReveal delay={0.22} y={14}>
                <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-pure-white/88 max-w-2xl">
                  {contactPage.subheading}
                </p>
              </HeroReveal>
            </div>
          </div>
        </PageHeroBackground>
      </section>

      <section className="bg-light-surface py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact form */}
          <FadeIn
            y={18}
            className="lg:col-span-7 bg-pure-white border border-light-outline-variant rounded-md p-6 sm:p-8 lg:p-10 shadow-[0_6px_22px_rgba(9,38,83,0.04)]"
          >
            <h2 className="font-display text-[26px] sm:text-[30px] text-deep-navy mb-6">
              {contactPage.formHeading}
            </h2>
            <EnquiryForm mode="contact" />
          </FadeIn>

          {/* Right sidebar */}
          <StaggerGroup stagger={0.1} className="lg:col-span-5 space-y-6">
            <StaggerItem y={16}>
              <div className="bg-deep-navy text-pure-white rounded-md p-7 sm:p-8 shadow-[0_8px_24px_rgba(9,38,83,0.1)]">
                <h2 className="font-display text-[26px] text-pure-white mb-5">
                  {contactPage.infoHeading}
                </h2>
                <div className="space-y-4">
                  <a
                    href={company.phoneHref}
                    className="group flex items-center gap-3 font-mono text-[16px] sm:text-[18px] font-semibold text-bright-orange hover:underline tabular-nums"
                  >
                    <Phone
                      className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:-rotate-12"
                      aria-hidden="true"
                    />
                    <span>{company.phoneDisplay}</span>
                  </a>
                  <div className="group flex items-start gap-3 text-[15px] text-pure-white/90">
                    <MapPin
                      className="w-5 h-5 text-bright-orange shrink-0 mt-0.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">{company.locationFull}</p>
                      <p className="text-pure-white/75 text-sm mt-0.5">
                        {company.serviceAreaSummary}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-5 pt-4 border-t border-pure-white/15 text-xs text-pure-white/70 leading-relaxed">
                  {company.openingHoursPlaceholder}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem y={16}>
              <div className="card-motion bg-pure-white border border-light-outline-variant rounded-md p-7 text-center">
                <Map
                  className="w-7 h-7 text-deep-navy mx-auto mb-2.5"
                  aria-hidden="true"
                />
                <h3 className="font-body text-[16px] font-semibold text-deep-navy">
                  {contactPage.serviceAreaTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-dark-grey">
                  {contactPage.serviceAreaSubtitle}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem y={16}>
              <div className="space-y-3">
                <h3 className="font-body text-[16px] font-semibold text-deep-navy px-1">
                  {contactPage.contactFaqHeading}
                </h3>
                <FaqAccordion
                  compact
                  defaultOpenIndex={null}
                  items={[
                    {
                      id: 'contact-prep',
                      question: contactPage.contactFaqQuestion,
                      answer: contactPage.contactFaqAnswer,
                    },
                  ]}
                />
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
