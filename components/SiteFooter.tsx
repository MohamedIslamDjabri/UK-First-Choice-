import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { SITE_DATA } from '@/Constants/data';
import { AccentRule, FadeIn, StaggerGroup, StaggerItem } from '@/components/MotionPrimitives';

export function SiteFooter() {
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
                    className="footer-link-motion text-pure-white/80 hover:text-bright-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Contact details */}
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
