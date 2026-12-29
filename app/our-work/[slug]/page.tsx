import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE_DATA, getProjectBySlug } from '@/Constants/data';
import { SmartImage } from '@/components/SmartImage';
import { PageHeroBackground } from '@/components/PageHeroBackground';
import { BeforeAfterComparison } from '@/components/BeforeAfterComparison';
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
  return SITE_DATA.gallery.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.seo.title,
    description: project.seo.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { gallery, innerPageHeroes } = SITE_DATA;
  const relatedProjects = gallery.projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      {/* Full-width static photographic project hero */}
      <section aria-label={project.title}>
        <PageHeroBackground
          src={project.coverImage || innerPageHeroes.projectDefaults.fallbackImage}
          objectPosition="center 45%"
          overlayOpacity={innerPageHeroes.projectDefaults.overlayOpacity}
          contentClassName="py-14 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <HeroReveal delay={0.02} y={8}>
              <Link
                href="/our-work"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-pure-white/85 hover:text-bright-orange transition-colors mb-5"
              >
                <ArrowLeft
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <span>{gallery.projectDetail.backLabel}</span>
              </Link>
            </HeroReveal>

            <HeroReveal delay={0.08} y={10}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mb-2.5">
                <AccentRule mode="mount" delay={0.14} className="w-8 h-[2px]" />
                <span className="font-semibold uppercase tracking-[0.06em] text-bright-orange">
                  {project.entryLabel}
                </span>
                <span className="font-mono text-pure-white/80">{project.location}</span>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.16} y={18}>
              <h1 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.1] text-pure-white max-w-3xl">
                {project.title}
              </h1>
            </HeroReveal>
          </div>
        </PageHeroBackground>
      </section>

      {/* Full Cover Photograph & Scope & Execution */}
      <section className="py-12 sm:py-16 bg-pure-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12 sm:mb-14">
          <ImageReveal
            mode="mount"
            delay={0.12}
            className="rounded-md border border-light-outline-variant bg-light-surface-container shadow-[0_12px_32px_rgba(9,38,83,0.08)]"
          >
            <ParallaxFrame offset={16} className="h-72 sm:h-96 lg:h-[500px] w-full">
              <SmartImage
                src={project.coverImage}
                alt={project.coverAlt}
                fill
                priority={false}
                sizes="100vw"
                className="object-cover"
              />
            </ParallaxFrame>
          </ImageReveal>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <FadeIn className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-light-accent-text">
              {gallery.projectDetail.overviewEyebrow}
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-deep-navy">
              {gallery.projectDetail.overviewHeading}
            </h2>
            <p className="text-[16px] leading-[1.7] text-dark-grey">
              {project.overview}
            </p>
            <div className="pt-4 border-t border-light-outline-variant/80">
              <h3 className="font-body text-[15px] font-semibold text-deep-navy mb-1.5">
                {gallery.projectDetail.materialsHeading}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-dark-grey">
                {project.materialsNote}
              </p>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.1}
            className="lg:col-span-5 card-motion bg-pure-white border border-light-outline-variant rounded-md p-6 sm:p-7"
          >
            <h2 className="font-body text-[18px] font-semibold text-deep-navy mb-4">
              {gallery.projectDetail.workCompletedHeading}
            </h2>
            <ul className="space-y-3 mb-6">
              {project.workCompleted.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-deep-navy"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-bright-orange shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/get-a-quote?service=${encodeURIComponent(project.relatedServiceSlug)}`}
              className="btn-motion w-full inline-flex items-center justify-center bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-sm py-3 px-5 rounded shadow-[0_3px_12px_rgba(245,130,32,0.2)]"
            >
              {gallery.projectDetail.ctaLabel}
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Before & After Comparison */}
      {project.beforeAfter && (
        <BeforeAfterComparison
          eyebrow={project.beforeAfter.eyebrow}
          heading={project.beforeAfter.heading}
          beforeImage={project.beforeAfter.beforeImage}
          beforeAlt={project.beforeAfter.beforeAlt}
          beforeCaption={project.beforeAfter.beforeCaption}
          afterImage={project.beforeAfter.afterImage}
          afterAlt={project.beforeAfter.afterAlt}
          afterCaption={project.beforeAfter.afterCaption}
        />
      )}

      {/* Additional Photographs & Related Projects */}
      <section className="py-14 sm:py-18 bg-pure-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="mb-8">
            <AccentRule className="mb-3" delay={0.08} />
            <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-deep-navy">
              {gallery.projectDetail.additionalPhotosHeading} &amp;{' '}
              {gallery.projectDetail.relatedProjectsHeading}
            </h2>
          </FadeIn>

          <StaggerGroup
            stagger={0.12}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 mb-10"
          >
            {project.galleryImages.map((photo) => (
              <StaggerItem key={photo.src + photo.caption} y={18}>
                <figure className="group card-motion bg-pure-white border border-light-outline-variant rounded-md overflow-hidden">
                  <div className="relative h-64 sm:h-72 w-full bg-light-surface-container overflow-hidden">
                    <SmartImage
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                  </div>
                  <figcaption className="px-5 py-3 text-sm text-dark-grey border-t border-light-outline-variant">
                    {photo.caption}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <StaggerGroup stagger={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedProjects.map((related) => (
              <StaggerItem key={related.slug} y={14}>
                <Link
                  href={`/our-work/${related.slug}`}
                  className="group card-motion accent-line-hover bg-pure-white border border-light-outline-variant hover:border-deep-navy/35 rounded-md p-5 sm:p-6 flex items-center justify-between gap-4 overflow-hidden"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-light-accent-text mb-1">
                      {gallery.projectDetail.relatedProjectPrefix} · {related.location}
                    </p>
                    <p className="font-body text-[17px] font-semibold text-deep-navy group-hover:text-light-accent-text transition-colors duration-200 inline-flex items-center gap-1.5">
                      <span>{related.title}</span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBanner
        heading={SITE_DATA.about.ctaBanner.heading}
        subheading={SITE_DATA.about.ctaBanner.subheading}
        primaryLabel={SITE_DATA.about.ctaBanner.primaryLabel}
        primaryHref={SITE_DATA.about.ctaBanner.primaryHref}
        showPhoneButton
      />
    </>
  );
}
