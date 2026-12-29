import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import {
  SITE_DATA,
  getRelatedProjectsForService,
  getServiceBySlug,
} from '@/Constants/data';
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

export function generateStaticParams() {
  return SITE_DATA.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seo.title,
    description: service.seo.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const { servicesPage, company, services } = SITE_DATA;
  const relatedProjects = getRelatedProjectsForService(service.slug);
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const isDarkHero =
    service.layoutVariant === 'slate' ||
    service.layoutVariant === 'loft' ||
    service.layoutVariant === 'extension';

  return (
    <>
      {/* Bespoke hero tone & layout per service variant */}
      <section
        className={
          isDarkHero
            ? 'bg-deep-navy text-pure-white py-12 lg:py-18 overflow-hidden'
            : 'bg-pure-white text-deep-navy py-12 lg:py-18 border-b border-light-outline-variant/80 overflow-hidden'
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <HeroReveal delay={0.02} y={8}>
            <Link
              href="/services"
              className={
                isDarkHero
                  ? 'group inline-flex items-center gap-1.5 text-sm font-medium text-pure-white/80 hover:text-bright-orange transition-colors mb-6'
                  : 'group inline-flex items-center gap-1.5 text-sm font-medium text-deep-navy hover:text-light-accent-text transition-colors mb-6'
              }
            >
              <ArrowLeft
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>{servicesPage.serviceDetail.backLabel}</span>
            </Link>
          </HeroReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <HeroReveal delay={0.06} y={10}>
                <div className="inline-flex items-center gap-3 mb-3">
                  <AccentRule mode="mount" delay={0.14} className="w-8 h-[2px]" />
                  <p
                    className={
                      isDarkHero
                        ? 'text-xs font-semibold uppercase tracking-[0.06em] text-bright-orange'
                        : 'text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text'
                    }
                  >
                    {service.indexLabel} · {service.categoryLabel}
                  </p>
                </div>
              </HeroReveal>
              <HeroReveal delay={0.14} y={18}>
                <h1
                  className={
                    isDarkHero
                      ? 'font-display text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.1] text-pure-white'
                      : 'font-display text-[36px] sm:text-[46px] lg:text-[50px] leading-[1.1] text-deep-navy'
                  }
                >
                  {service.title}
                </h1>
              </HeroReveal>
              <HeroReveal delay={0.24} y={14}>
                <p
                  className={
                    isDarkHero
                      ? 'mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-pure-white/85 max-w-xl'
                      : 'mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-dark-grey max-w-xl'
                  }
                >
                  {service.intro}
                </p>
              </HeroReveal>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <HeroReveal delay={0.32} y={12}>
                  <Link
                    href={`/get-a-quote?service=${encodeURIComponent(service.slug)}`}
                    className="btn-motion group inline-flex items-center justify-center gap-2 bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-sm sm:text-[15px] px-6 py-3 rounded shadow-[0_4px_14px_rgba(245,130,32,0.24)] whitespace-nowrap"
                  >
                    <span>{servicesPage.serviceDetail.ctaPrimaryLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </HeroReveal>
                <HeroReveal delay={0.4} y={12}>
                  <a
                    href={company.phoneHref}
                    className={
                      isDarkHero
                        ? 'btn-motion group inline-flex items-center gap-2 border border-pure-white/30 hover:bg-pure-white/10 text-pure-white font-mono text-[13px] font-medium px-5 py-3 rounded tabular-nums whitespace-nowrap'
                        : 'btn-motion group inline-flex items-center gap-2 bg-deep-navy hover:bg-deep-navy-dark text-pure-white font-mono text-[13px] font-medium px-5 py-3 rounded tabular-nums whitespace-nowrap'
                    }
                  >
                    <Phone
                      className="w-4 h-4 text-bright-orange shrink-0 transition-transform duration-200 group-hover:-rotate-12"
                      aria-hidden="true"
                    />
                    <span>
                      {servicesPage.serviceDetail.ctaSecondaryPrefix} {company.phoneDisplay}
                    </span>
                  </a>
                </HeroReveal>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal
                mode="mount"
                delay={0.18}
                className={
                  isDarkHero
                    ? 'rounded-md border border-pure-white/20'
                    : 'rounded-md border border-light-outline-variant shadow-[0_10px_28px_rgba(9,38,83,0.07)]'
                }
              >
                <ParallaxFrame offset={12} className="h-72 sm:h-96 lg:h-[420px] w-full">
                  <SmartImage
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover hero-ambient-zoom"
                  />
                </ParallaxFrame>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Content & Included Scope */}
      <section className="py-16 lg:py-20 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <FadeIn className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-deep-navy">
              {servicesPage.serviceDetail.overviewHeading}
            </h2>
            <div className="space-y-4 text-[16px] leading-[1.7] text-dark-grey">
              {service.description.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {service.secondaryImage && (
              <ImageReveal className="pt-4 rounded-md">
                <div className="relative h-64 sm:h-80 w-full rounded-md overflow-hidden border border-light-outline-variant">
                  <SmartImage
                    src={service.secondaryImage}
                    alt={service.secondaryImageAlt || service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </ImageReveal>
            )}
          </FadeIn>

          <StaggerGroup stagger={0.1} className="lg:col-span-5 space-y-6">
            <StaggerItem y={16}>
              <div className="card-motion bg-pure-white border border-light-outline-variant rounded-md p-6 sm:p-7">
                <h2 className="font-body text-[18px] font-semibold text-deep-navy mb-4">
                  {servicesPage.serviceDetail.includedHeading}
                </h2>
                <ul className="space-y-3">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] text-deep-navy"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-bright-orange shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>

            <StaggerItem y={16}>
              <div className="card-motion bg-pure-white border border-light-outline-variant rounded-md p-6 sm:p-7">
                <h2 className="font-body text-[18px] font-semibold text-deep-navy mb-4">
                  {servicesPage.serviceDetail.idealForHeading}
                </h2>
                <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-dark-grey list-disc pl-5">
                  {service.idealFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Benefits Band */}
      <section className="py-16 lg:py-20 bg-pure-white border-t border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="mb-10">
            <AccentRule className="mb-3" delay={0.08} />
            <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-deep-navy">
              {servicesPage.serviceDetail.benefitsHeading}
            </h2>
          </FadeIn>
          <StaggerGroup stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {service.benefits.map((benefit, index) => (
              <StaggerItem key={benefit.title} y={16}>
                <div className="group border-t border-light-outline-variant hover:border-bright-orange transition-colors duration-250 pt-5 h-full">
                  <p className="font-mono text-xs font-medium text-light-accent-text mb-2">
                    0{index + 1}
                  </p>
                  <h3 className="font-body text-[18px] font-semibold text-deep-navy">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-dark-grey">
                    {benefit.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 lg:py-20 bg-light-surface border-t border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="mb-10">
            <AccentRule className="mb-3" delay={0.08} />
            <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-deep-navy">
              {servicesPage.serviceDetail.processHeading}
            </h2>
          </FadeIn>
          <StaggerGroup
            stagger={0.09}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {service.processSteps.map((step) => (
              <StaggerItem key={step.step} y={18}>
                <div className="card-motion accent-line-hover bg-pure-white border border-light-outline-variant rounded-md p-6 h-full overflow-hidden">
                  <p className="font-mono text-xs font-medium text-light-accent-text mb-2">
                    Step {step.step}
                  </p>
                  <h3 className="font-body text-[17px] font-semibold text-deep-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-dark-grey">
                    {step.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Related Projects (if any) */}
      {relatedProjects.length > 0 && (
        <section className="py-16 lg:py-20 bg-pure-white border-t border-light-outline-variant/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <FadeIn className="mb-8">
              <AccentRule className="mb-3" delay={0.08} />
              <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-deep-navy">
                {servicesPage.serviceDetail.relatedProjectsHeading}
              </h2>
            </FadeIn>
            <StaggerGroup
              stagger={0.12}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
            >
              {relatedProjects.map((project) => (
                <StaggerItem key={project.slug} y={20}>
                  <article className="group card-motion accent-line-hover bg-pure-white border border-light-outline-variant rounded-md overflow-hidden">
                    <Link href={`/our-work/${project.slug}`} className="block">
                      <div className="relative h-60 w-full overflow-hidden bg-light-surface-container">
                        <SmartImage
                          src={project.coverImage}
                          alt={project.coverAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-deep-navy/45 via-transparent to-transparent opacity-0 transition-opacity duration-350 group-hover:opacity-100"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2 text-xs mb-2">
                          <span className="font-semibold uppercase tracking-[0.05em] text-light-accent-text">
                            {project.entryLabel}
                          </span>
                          <span className="font-mono text-dark-grey">{project.location}</span>
                        </div>
                        <h3 className="font-display text-[22px] text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                          {project.title}
                        </h3>
                      </div>
                    </Link>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      {/* Other Services Links */}
      <section className="py-12 lg:py-16 bg-light-surface border-t border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <h2 className="font-body text-[18px] font-semibold text-deep-navy mb-5">
              {servicesPage.serviceDetail.otherServicesHeading}
            </h2>
          </FadeIn>
          <StaggerGroup stagger={0.08} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherServices.map((other) => (
              <StaggerItem key={other.slug} y={12}>
                <Link
                  href={`/services/${other.slug}`}
                  className="group card-motion accent-line-hover bg-pure-white border border-light-outline-variant hover:border-deep-navy/35 rounded-md p-5 flex items-center justify-between gap-4 overflow-hidden"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-light-accent-text">
                      {other.indexLabel} · {other.categoryLabel}
                    </p>
                    <p className="mt-1 font-body text-[16px] font-semibold text-deep-navy group-hover:text-light-accent-text transition-colors duration-200">
                      {other.title}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-deep-navy shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBanner
        heading={`Request a Quotation for ${service.shortTitle}`}
        subheading={`Speak with our Cardiff team or send details of your property to arrange a clear written quotation.`}
        primaryLabel={servicesPage.serviceDetail.ctaPrimaryLabel}
        primaryHref={`/get-a-quote?service=${encodeURIComponent(service.slug)}`}
        showPhoneButton
      />
    </>
  );
}
