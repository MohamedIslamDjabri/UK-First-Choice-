import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
  title: SITE_DATA.seo.pages.services.title,
  description: SITE_DATA.seo.pages.services.description,
};

export default function ServicesPage() {
  const { servicesPage, services } = SITE_DATA;
  const featureServices = services.slice(0, 2);
  const midServices = services.slice(2, 4);
  const additionalServices = services.filter((s) => s.tier === 'additional');

  return (
    <>
      {/* Deep Navy Hero */}
      <section className="bg-deep-navy text-pure-white py-14 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <HeroReveal delay={0.04} y={10}>
              <div className="inline-flex items-center gap-3 mb-3">
                <AccentRule mode="mount" delay={0.12} className="w-8 h-[2px]" />
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-bright-orange">
                  {servicesPage.hero.eyebrow}
                </p>
              </div>
            </HeroReveal>
            <HeroReveal delay={0.12} y={18}>
              <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.1] text-pure-white">
                {servicesPage.hero.heading}
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.22} y={14}>
              <p className="mt-5 text-[16px] leading-[1.65] text-pure-white/85 max-w-xl">
                {servicesPage.hero.subheading}
              </p>
            </HeroReveal>
          </div>
          <div className="lg:col-span-6">
            <ImageReveal
              mode="mount"
              delay={0.16}
              className="rounded-md border border-pure-white/20"
            >
              <ParallaxFrame offset={12} className="h-72 sm:h-80 lg:h-96 w-full">
                <SmartImage
                  src={servicesPage.hero.image}
                  alt={servicesPage.hero.imageAlt}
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

      {/* 01 & 02 Alternating Editorial Split Sections */}
      {featureServices.map((service, index) => {
        const reversed = index % 2 === 1;
        return (
          <section
            key={service.slug}
            className={
              reversed
                ? 'bg-light-surface py-16 lg:py-20 border-y border-light-outline-variant/80'
                : 'bg-pure-white py-16 lg:py-20'
            }
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className={reversed ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-6'}>
                <ImageReveal className="group rounded-md border border-light-outline-variant shadow-[0_10px_28px_rgba(9,38,83,0.06)]">
                  <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                    <SmartImage
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </ImageReveal>
              </div>
              <FadeIn
                direction={reversed ? 'right' : 'left'}
                delay={0.08}
                className={reversed ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-6'}
              >
                <AccentRule className="mb-3" delay={0.12} />
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
                  {service.indexLabel} · {service.categoryLabel}
                </p>
                <h2 className="font-display text-[30px] sm:text-[36px] leading-tight text-deep-navy">
                  {service.title}
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-dark-grey">
                  {service.intro}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-dark-grey">
                  {service.description[0]}
                </p>

                <StaggerGroup
                  stagger={0.06}
                  className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  {service.highlights.map((item) => (
                    <StaggerItem key={item} y={10}>
                      <div className="group flex items-center gap-2 text-sm font-medium text-deep-navy">
                        <CheckCircle2
                          className="w-4 h-4 text-bright-orange shrink-0 transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>

                <div className="mt-7">
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn-motion group inline-flex items-center gap-2 bg-deep-navy hover:bg-deep-navy-dark text-pure-white font-semibold text-sm px-6 py-3 rounded"
                  >
                    <span>Explore Service</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </section>
        );
      })}

      {/* 03 & 04 Two-column cards */}
      <section className="bg-pure-white py-16 lg:py-20">
        <StaggerGroup
          stagger={0.12}
          className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
        >
          {midServices.map((service) => (
            <StaggerItem key={service.slug} y={22}>
              <article className="group card-motion accent-line-hover bg-pure-white border border-light-outline-variant hover:border-deep-navy/25 rounded-md p-6 sm:p-7 flex flex-col h-full overflow-hidden">
                <Link href={`/services/${service.slug}`} className="flex flex-col h-full">
                  <div className="relative h-60 sm:h-64 w-full rounded overflow-hidden bg-light-surface-container mb-6">
                    <SmartImage
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
                    {service.indexLabel} · {service.categoryLabel}
                  </p>
                  <h2 className="font-display text-[26px] leading-tight text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-dark-grey flex-1">
                    {service.intro}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.highlights.slice(0, 2).map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm font-medium text-deep-navy"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-bright-orange shrink-0 transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                    <span>Explore Service</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Additional Property Improvements: Loft Conversions & Extensions */}
      <section className="bg-light-surface py-16 lg:py-20 border-t border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="mb-8">
            <AccentRule className="mb-3" delay={0.08} />
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
              {servicesPage.additionalSection.eyebrow}
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-deep-navy">
              {servicesPage.additionalSection.heading}
            </h2>
          </FadeIn>

          <StaggerGroup stagger={0.12} className="space-y-6">
            {additionalServices.map((service) => (
              <StaggerItem key={service.slug} y={18}>
                <article className="group card-motion accent-line-hover bg-pure-white border border-light-outline-variant hover:border-deep-navy/25 rounded-md p-5 sm:p-6 overflow-hidden">
                  <Link
                    href={`/services/${service.slug}`}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                  >
                    <div className="md:col-span-4 relative h-52 w-full rounded overflow-hidden bg-light-surface-container">
                      <SmartImage
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="md:col-span-8">
                      <h3 className="font-display text-[26px] leading-tight text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-[15.5px] leading-relaxed text-dark-grey max-w-2xl">
                        {service.summary}
                      </p>
                      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-light-accent-text group-hover:text-deep-navy transition-colors duration-200">
                        <span>{servicesPage.additionalSection.exploreLabel}</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBanner
        heading={servicesPage.ctaBanner.heading}
        subheading={servicesPage.ctaBanner.subheading}
        primaryLabel={servicesPage.ctaBanner.primaryLabel}
        primaryHref={servicesPage.ctaBanner.primaryHref}
      />
    </>
  );
}
