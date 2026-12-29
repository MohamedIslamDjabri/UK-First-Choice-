import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { SITE_DATA } from '@/Constants/data';
import { SocialBrandIcon } from '@/components/SocialBrandIcon';
import { AccentRule, FadeIn, StaggerGroup, StaggerItem } from '@/components/MotionPrimitives';

export function SiteFooter() {
  const { socialHeading, socialPendingLabel, socialLinks } = SITE_DATA.footer;

  return (
    <footer className="bg-deep-navy text-pure-white relative overflow-hidden">
      {/* Subtle animated top orange architectural accent bar */}
      <AccentRule className="w-full h-[3px] rounded-none" delay={0.05} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-12">
        <StaggerGroup
          stagger={0.08}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8"
        >
          {/* Brand column */}
          <StaggerItem className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              prefetch={false}
              className="group inline-block bg-pure-white p-2.5 rounded-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bright-orange"
              aria-label={SITE_DATA.company.name}
            >
              <Image
                src={SITE_DATA.company.logoPath}
                alt={SITE_DATA.company.logoAlt}
                width={108}
                height={72}
                className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
            <p className="text-sm leading-6 text-pure-white/80 max-w-xs">
              {SITE_DATA.company.footerDescription}
            </p>
          </StaggerItem>

          {/* Quick links */}
          <StaggerItem className="lg:col-span-2">
            <h2 className="font-body text-[15px] font-semibold text-pure-white mb-4">
              {SITE_DATA.footer.quickLinksHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SITE_DATA.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="footer-link-motion text-pure-white/80 hover:text-bright-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Services links */}
          <StaggerItem className="lg:col-span-3">
            <h2 className="font-body text-[15px] font-semibold text-pure-white mb-4">
              {SITE_DATA.footer.servicesHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SITE_DATA.footer.servicesLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="footer-link-motion text-pure-white/80 hover:text-bright-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Contact details & social media icons */}
          <StaggerItem className="lg:col-span-3">
            <h2 className="font-body text-[15px] font-semibold text-pure-white mb-4">
              {SITE_DATA.footer.contactHeading}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_DATA.company.phoneHref}
                  className="group inline-flex items-center gap-2 font-mono text-[13px] font-medium text-bright-orange hover:underline tabular-nums transition-colors"
                >
                  <Phone
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-rotate-12"
                    aria-hidden="true"
                  />
                  <span>{SITE_DATA.company.phoneDisplay}</span>
                </a>
              </li>
              <li className="group flex items-start gap-2 text-pure-white/80">
                <MapPin
                  className="w-4 h-4 text-bright-orange shrink-0 mt-0.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>{SITE_DATA.company.locationFull}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-5 text-pure-white/65">
              {SITE_DATA.company.serviceAreaSummary}
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-6 pt-5 border-t border-pure-white/15">
                <h3 className="font-body text-xs font-semibold uppercase tracking-[0.06em] text-pure-white/80 mb-3">
                  {socialHeading}
                </h3>
                <ul className="flex flex-wrap items-center gap-2.5">
                  {socialLinks.map((social) => {
                    const isConfigured = social.url.trim().length > 0;
                    if (isConfigured) {
                      return (
                        <li key={social.id}>
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.ariaLabel}
                            title={social.label}
                            className="group inline-flex h-10 w-10 items-center justify-center rounded-md border border-pure-white/30 bg-pure-white/10 text-pure-white transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-bright-orange hover:bg-bright-orange hover:text-deep-navy hover:shadow-[0_6px_16px_rgba(245,130,32,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bright-orange"
                          >
                            <SocialBrandIcon
                              platform={social.id}
                              className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110"
                            />
                          </a>
                        </li>
                      );
                    }

                    return (
                      <li key={social.id}>
                        <span
                          role="img"
                          aria-label={`${social.label} (${socialPendingLabel})`}
                          title={`${social.label} — ${socialPendingLabel}`}
                          className="group inline-flex h-10 w-10 items-center justify-center rounded-md border border-pure-white/25 bg-pure-white/8 text-pure-white/75 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-bright-orange/70 hover:bg-pure-white/14 hover:text-bright-orange cursor-default"
                        >
                          <SocialBrandIcon
                            platform={social.id}
                            className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-105"
                          />
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </StaggerItem>
        </StaggerGroup>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-pure-white/15">
        <FadeIn
          y={8}
          delay={0.12}
          className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-pure-white/75"
        >
          <p>{SITE_DATA.company.copyrightLine}</p>
          <div className="flex items-center gap-6">
            {SITE_DATA.footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className="hover:text-pure-white transition-colors duration-200 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
