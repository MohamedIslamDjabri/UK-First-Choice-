import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import {
  SITE_DATA,
  getFeaturedProjects,
  getHomeFaqs,
} from '@/Constants/data';
import { BrandIcon } from '@/lib/icons';
import { SmartImage } from '@/components/SmartImage';
import {
  AccentRule,
  FadeIn,
  HeroReveal,
  ImageReveal,
  ParallaxFrame,
  StaggerGroup,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { FaqAccordion } from '@/components/FaqAccordion';
import { QuickQuoteForm } from '@/components/QuickQuoteForm';

export const metadata: Metadata = {
  title: SITE_DATA.seo.pages.home.title,
  description: SITE_DATA.seo.pages.home.description,
};

export default function HomePage() {
  const { home, company, services, testimonialsPage } = SITE_DATA;
  const primaryServices = services.slice(0, 2);
  const secondaryServices = services.slice(2, 4);
  const featuredProjects = getFeaturedProjects();
  const primaryProject =
    featuredProjects.find((p) => p.featuredSpan === 'primary') || featuredProjects[0];
  const secondaryProjects = featuredProjects
    .filter((p) => p.slug !== primaryProject?.slug)
    .slice(0, 2);
  const homeTestimonial = testimonialsPage.items[0];
  const homeFaqs = getHomeFaqs();

  return (
    <>
      {/* 1. Hero Section */}
      <section className="bg-pure-white pt-10 pb-14 lg:pt-14 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <HeroReveal delay={0.04} y={12}>
                <div className="inline-flex items-center gap-3 mb-3">
                  <AccentRule mode="mount" delay={0.14} className="w-8 h-[2px]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text">
                    {home.hero.eyebrow}
                  </p>
                </div>
              </HeroReveal>

              <HeroReveal delay={0.12} y={20} duration={0.62}>
                <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.1] tracking-[-0.01em] text-deep-navy">
                  {home.hero.headline}
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.24} y={16}>
                <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-dark-grey max-w-xl">
                  {home.hero.subheading}
                </p>
              </HeroReveal>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <HeroReveal delay={0.34} y={12}>
                  <Link
                    href={home.hero.primaryCtaHref}
                    className="btn-motion group inline-flex items-center justify-center gap-2 bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-[15px] px-6 py-3 rounded shadow-[0_4px_14px_rgba(245,130,32,0.24)] hover:shadow-[0_8px_22px_rgba(245,130,32,0.34)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy"
                  >
                    <span>{home.hero.primaryCtaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </HeroReveal>

                <HeroReveal delay={0.42} y={12}>
                  <Link
                    href={home.hero.secondaryCtaHref}
                    className="btn-motion inline-flex items-center justify-center bg-deep-navy hover:bg-deep-navy-dark text-pure-white font-semibold text-[15px] px-6 py-3 rounded shadow-[0_4px_14px_rgba(9,38,83,0.14)] hover:shadow-[0_8px_20px_rgba(9,38,83,0.22)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bright-orange"
                  >
                    {home.hero.secondaryCtaLabel}
                  </Link>
                </HeroReveal>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal
                mode="mount"
                delay={0.18}
                className="rounded-md border border-light-outline-variant bg-light-surface-container shadow-[0_12px_34px_rgba(9,38,83,0.08)]"
              >
                <ParallaxFrame offset={14} className="h-72 sm:h-96 lg:h-[420px] w-full">
                  <SmartImage
                    src={home.hero.image}
                    alt={home.hero.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover hero-ambient-zoom"
                  />
                </ParallaxFrame>
                <HeroReveal
                  delay={0.42}
                  y={8}
                  className="bg-deep-navy text-pure-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] relative"
                >
                  <span className="font-medium">{home.hero.captionLeft}</span>
                  <a
                    href={company.phoneHref}
                    className="font-mono font-medium text-bright-orange hover:underline tabular-nums whitespace-nowrap"
                  >
                    {company.phoneDisplay}
                  </a>
                </HeroReveal>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Pillars Strip */}
      <section className="bg-light-surface border-y border-light-outline-variant py-9 sm:py-11">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <StaggerGroup
            stagger={0.08}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8"
          >
            {home.trustStrip.map((item) => (
              <StaggerItem key={item.title} y={14}>
                <div className="group flex items-start gap-3.5">
                  <div className="shrink-0 mt-0.5 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-110">
                    <BrandIcon
                      name={item.icon}
                      className="w-5 h-5 text-bright-orange"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h2 className="font-body text-[15px] font-semibold text-deep-navy leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-dark-grey">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Services Overview */}
      <section className="py-16 lg:py-22 bg-pure-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <AccentRule className="mb-3" delay={0.08} />
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
                {home.servicesSection.eyebrow}
              </p>
              <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.15] text-deep-navy max-w-2xl">
                {home.servicesSection.heading}
              </h2>
            </div>
            <Link
              href={home.servicesSection.viewAllHref}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy hover:text-light-accent-text transition-colors whitespace-nowrap shrink-0"
            >
              <span>{home.servicesSection.viewAllLabel}</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </FadeIn>

          {/* Primary 2-column showcase */}
          <StaggerGroup
            stagger={0.12}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 mb-6 lg:mb-7"
          >
            {primaryServices.map((service) => (
              <StaggerItem key={service.slug} y={22} duration={0.56}>
                <article className="group card-motion accent-line-hover bg-pure-white border border-light-outline-variant hover:border-deep-navy/25 rounded-md overflow-hidden flex flex-col h-full">
                  <Link href={`/services/${service.slug}`} className="flex flex-col h-full">
                    <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-light-surface-container">
                      <SmartImage
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                      />
                    </div>
                    <div className="p-6 sm:p-7 flex flex-col flex-1">
                      <h3 className="font-display text-[26px] leading-tight text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-dark-grey flex-1">
                        {service.summary}
                      </p>
                      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                        <span>
                          {home.servicesSection.primaryExplorePrefix} {service.shortTitle}
                        </span>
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

          {/* Secondary horizontal split cards */}
          <StaggerGroup
            stagger={0.12}
            delayChildren={0.1}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7"
          >
            {secondaryServices.map((service) => (
              <StaggerItem key={service.slug} y={20} duration={0.54}>
                <article className="group card-motion accent-line-hover bg-pure-white border border-light-outline-variant hover:border-deep-navy/25 rounded-md overflow-hidden h-full">
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex flex-col sm:flex-row h-full"
                  >
                    <div className="relative h-48 sm:h-auto sm:w-44 shrink-0 overflow-hidden bg-light-surface-container">
                      <SmartImage
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 176px"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col justify-center flex-1">
                      <h3 className="font-display text-[22px] leading-tight text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-dark-grey">
                        {service.summary}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                        <span>{home.servicesSection.secondaryExploreLabel}</span>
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

      {/* 4. About Section */}
      <section className="py-16 lg:py-22 bg-light-surface border-t border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <ImageReveal className="rounded-md border border-light-outline-variant shadow-[0_10px_28px_rgba(9,38,83,0.07)]">
              <ParallaxFrame offset={14} className="h-80 lg:h-[420px] w-full">
                <SmartImage
                  src={home.aboutSection.image}
                  alt={home.aboutSection.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </ParallaxFrame>
            </ImageReveal>
          </div>
          <FadeIn direction="up" delay={0.1} duration={0.58} className="lg:col-span-7">
            <AccentRule className="mb-3" delay={0.16} />
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
              {home.aboutSection.eyebrow}
            </p>
            <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.15] text-deep-navy max-w-xl">
              {home.aboutSection.heading}
            </h2>
            <div className="mt-5 space-y-4 text-[16px] leading-[1.7] text-dark-grey max-w-2xl">
              {home.aboutSection.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-7">
              <Link
                href={home.aboutSection.ctaHref}
                className="btn-motion group inline-flex items-center gap-2 bg-deep-navy hover:bg-deep-navy-dark text-pure-white font-semibold text-sm px-6 py-3 rounded shadow-[0_4px_14px_rgba(9,38,83,0.14)]"
              >
                <span>{home.aboutSection.ctaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. Why Choose Us (Deep Navy Band) */}
      <section className="bg-deep-navy text-pure-white py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <FadeIn className="lg:col-span-4">
              <AccentRule className="mb-3" delay={0.08} />
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-bright-orange mb-2">
                {home.whyChooseUs.eyebrow}
              </p>
              <h2 className="font-display text-[30px] sm:text-[36px] leading-[1.15] text-pure-white">
                {home.whyChooseUs.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-pure-white/80">
                {home.whyChooseUs.intro}
              </p>
            </FadeIn>

            <StaggerGroup
              stagger={0.09}
              delayChildren={0.1}
              className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8"
            >
              {home.whyChooseUs.items.map((item) => (
                <StaggerItem key={item.title} y={18}>
                  <div className="group border-t border-pure-white/20 pt-5 relative transition-colors duration-250 hover:border-bright-orange">
                    <h3 className="font-body text-[18px] font-semibold text-pure-white transition-colors duration-200 group-hover:text-bright-orange">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-pure-white/80">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 6. Featured Work (Asymmetric Sample Portfolio) */}
      <section className="py-16 lg:py-22 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <AccentRule className="mb-3" delay={0.08} />
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
                {home.featuredWork.eyebrow}
              </p>
              <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.15] text-deep-navy max-w-2xl">
                {home.featuredWork.heading}
              </h2>
            </div>
            <Link
              href={home.featuredWork.viewAllHref}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy hover:text-light-accent-text transition-colors whitespace-nowrap shrink-0"
            >
              <span>{home.featuredWork.viewAllLabel}</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </FadeIn>

          <StaggerGroup
            stagger={0.12}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7"
          >
            {primaryProject && (
              <StaggerItem className="lg:col-span-7" y={24} duration={0.6}>
                <article className="group card-motion accent-line-hover bg-pure-white border border-light-outline-variant hover:border-deep-navy/25 rounded-md overflow-hidden flex flex-col h-full">
                  <Link
                    href={`/our-work/${primaryProject.slug}`}
                    className="flex flex-col h-full"
                  >
                    <div className="relative h-72 sm:h-80 lg:h-[340px] w-full overflow-hidden bg-light-surface-container">
                      <SmartImage
                        src="/images/project-dormer-garden.jpg"
                        alt={primaryProject.coverAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-deep-navy/45 via-transparent to-transparent opacity-0 transition-opacity duration-350 group-hover:opacity-100"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                        <span className="font-semibold uppercase tracking-[0.05em] text-light-accent-text">
                          {primaryProject.entryLabel}
                        </span>
                        <span className="font-mono text-dark-grey">
                          {primaryProject.location}
                        </span>
                      </div>
                      <h3 className="font-display text-[24px] sm:text-[28px] leading-snug text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                        {primaryProject.shortTitle}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-dark-grey">
                        {primaryProject.summary}
                      </p>
                    </div>
                  </Link>
                </article>
              </StaggerItem>
            )}

            <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-7">
              {secondaryProjects.map((project) => (
                <StaggerItem key={project.slug} y={22} duration={0.56} className="flex-1 flex flex-col">
                  <article className="group card-motion accent-line-hover bg-pure-white border border-light-outline-variant hover:border-deep-navy/25 rounded-md overflow-hidden flex flex-col flex-1">
                    <Link
                      href={`/our-work/${project.slug}`}
                      className="flex flex-col h-full"
                    >
                      <div className="relative h-44 w-full overflow-hidden bg-light-surface-container">
                        <SmartImage
                          src={project.coverImage}
                          alt={project.coverAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-deep-navy/40 via-transparent to-transparent opacity-0 transition-opacity duration-350 group-hover:opacity-100"
                        />
                      </div>
                      <div className="p-5 flex-1">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-light-accent-text mb-1.5">
                          {project.entryLabel}
                        </p>
                        <h3 className="font-body text-[17px] font-semibold leading-snug text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                          {project.shortTitle}
                        </h3>
                      </div>
                    </Link>
                  </article>
                </StaggerItem>
              ))}
            </div>
          </StaggerGroup>
        </div>
      </section>

      {/* 7. Testimonials & FAQs Split */}
      <section className="py-16 lg:py-22 bg-pure-white border-t border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Testimonial Placeholder */}
          <FadeIn direction="up" className="lg:col-span-5 flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
              {home.testimonialsSection.eyebrow}
            </p>
            <h2 className="font-display text-[28px] sm:text-[32px] leading-tight text-deep-navy mb-6">
              {home.testimonialsSection.heading}
            </h2>

            {homeTestimonial && (
              <blockquote className="card-motion bg-light-surface border border-light-outline-variant border-l-4 border-l-bright-orange rounded-md p-6 sm:p-7 flex flex-col justify-between">
                <p className="text-[15.5px] leading-[1.7] text-deep-navy italic">
                  “{homeTestimonial.quote}”
                </p>
                <footer className="mt-6 pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3 text-sm">
                  <cite className="not-italic font-semibold text-deep-navy">
                    {homeTestimonial.customerName}
                  </cite>
                  <span className="text-xs text-dark-grey whitespace-nowrap">
                    {company.locationShort}
                  </span>
                </footer>
              </blockquote>
            )}

            <div className="mt-5">
              <Link
                href={home.testimonialsSection.ctaHref}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy hover:text-light-accent-text transition-colors"
              >
                <span>{home.testimonialsSection.ctaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </FadeIn>

          {/* FAQ Accordion Preview */}
          <FadeIn direction="up" delay={0.1} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-2">
              {home.faqSection.eyebrow}
            </p>
            <h2 className="font-display text-[28px] sm:text-[32px] leading-tight text-deep-navy mb-6">
              {home.faqSection.heading}
            </h2>

            <FaqAccordion items={homeFaqs} defaultOpenIndex={0} compact />

            <div className="mt-5">
              <Link
                href={home.faqSection.ctaHref}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-deep-navy hover:text-light-accent-text transition-colors"
              >
                <span>{home.faqSection.ctaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 8. Quote Request Band */}
      <section className="py-16 lg:py-22 bg-light-surface border-t border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn
            y={22}
            duration={0.58}
            className="rounded-md overflow-hidden border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 shadow-[0_10px_30px_rgba(9,38,83,0.06)]"
          >
            <div className="lg:col-span-6 bg-deep-navy text-pure-white p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <AccentRule className="mb-3" delay={0.14} />
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-bright-orange mb-2">
                {home.quoteSection.eyebrow}
              </p>
              <h2 className="font-display text-[30px] sm:text-[36px] leading-[1.15] text-pure-white">
                {home.quoteSection.heading}
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-pure-white/80 max-w-md">
                {home.quoteSection.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={company.phoneHref}
                  className="btn-motion group inline-flex items-center gap-2 bg-pure-white/10 hover:bg-pure-white/15 border border-pure-white/25 text-bright-orange font-mono text-[13.5px] font-medium px-4 py-2.5 rounded tabular-nums"
                >
                  <Phone
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-rotate-12"
                    aria-hidden="true"
                  />
                  <span>{company.phoneDisplay}</span>
                </a>
                <span className="text-sm text-pure-white/80">
                  {company.locationFull}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-pure-white p-8 sm:p-10 lg:p-12">
              <h3 className="font-display text-[26px] text-deep-navy mb-5">
                {home.quoteSection.formHeading}
              </h3>
              <QuickQuoteForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
