import type { Metadata } from 'next';
import { Phone } from 'lucide-react';
import { SITE_DATA } from '@/Constants/data';
import { PageHeroBackground } from '@/components/PageHeroBackground';
import { EnquiryForm } from '@/components/EnquiryForm';
import {
  AccentRule,
  FadeIn,
  HeroReveal,
  StaggerGroup,
  StaggerItem,
} from '@/components/MotionPrimitives';

export const metadata: Metadata = {
  title: SITE_DATA.seo.pages.getAQuote.title,
  description: SITE_DATA.seo.pages.getAQuote.description,
};

export default async function GetAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{
    name?: string;
    phone?: string;
    service?: string;
    message?: string;
  }>;
}) {
  const params = await searchParams;
  const { quotePage, company } = SITE_DATA;

  return (
    <>
      <section aria-label={quotePage.eyebrow}>
        <PageHeroBackground
          {...SITE_DATA.innerPageHeroes.getAQuote}
          contentClassName="py-16 lg:py-22"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <HeroReveal delay={0.04} y={10}>
                <div className="inline-flex items-center gap-3 mb-3">
                  <AccentRule mode="mount" delay={0.12} className="w-8 h-[2px]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-bright-orange">
                    {quotePage.eyebrow}
                  </p>
                </div>
              </HeroReveal>
              <HeroReveal delay={0.12} y={18}>
                <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.1] text-pure-white">
                  {quotePage.heading}
                </h1>
              </HeroReveal>
              <HeroReveal delay={0.22} y={14}>
                <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-pure-white/88 max-w-2xl">
                  {quotePage.subheading}
                </p>
              </HeroReveal>
            </div>
          </div>
        </PageHeroBackground>
      </section>

      <section className="bg-light-surface py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Structured 3-step quote form */}
          <FadeIn
            y={18}
            className="lg:col-span-8 bg-pure-white border border-light-outline-variant rounded-md p-6 sm:p-8 lg:p-10 shadow-[0_6px_22px_rgba(9,38,83,0.04)]"
          >
            <EnquiryForm
              mode="quote"
              initialValues={{
                fullName: params.name || '',
                phone: params.phone || '',
                service: params.service || undefined,
                message: params.message || '',
              }}
            />
          </FadeIn>

          {/* Right sidebar */}
          <StaggerGroup stagger={0.1} className="lg:col-span-4 space-y-6">
            <StaggerItem y={16}>
              <div className="bg-deep-navy text-pure-white rounded-md p-7 shadow-[0_8px_24px_rgba(9,38,83,0.1)]">
                <h2 className="font-display text-[26px] text-pure-white">
                  {quotePage.directCallHeading}
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-pure-white/80">
                  {quotePage.directCallDescription}
                </p>
                <a
                  href={company.phoneHref}
                  className="group mt-5 inline-flex items-center gap-2.5 font-mono text-[16px] font-semibold text-bright-orange hover:underline tabular-nums"
                >
                  <Phone
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-rotate-12"
                    aria-hidden="true"
                  />
                  <span>{company.phoneDisplay}</span>
                </a>
                <p className="mt-4 pt-4 border-t border-pure-white/15 text-sm text-pure-white/80">
                  {company.locationFull}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem y={16}>
              <div className="card-motion bg-pure-white border border-light-outline-variant rounded-md p-7">
                <h2 className="font-body text-[17px] font-semibold text-deep-navy">
                  {quotePage.nextStepsHeading}
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-dark-grey">
                  {quotePage.nextStepsDescription}
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
