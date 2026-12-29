import type { Metadata } from 'next';
import { Alatsi, Instrument_Sans, Source_Code_Pro } from 'next/font/google';
import { SITE_DATA } from '@/Constants/data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MotionProvider } from '@/components/MotionProvider';
import { PageTransition } from '@/components/PageTransition';
import { AssistantDock } from '@/components/AssistantDock';
import './globals.css';

const alatsi = Alatsi({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-alatsi',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: SITE_DATA.seo.defaultTitle,
    template: SITE_DATA.seo.titleTemplate,
  },
  description: SITE_DATA.seo.defaultDescription,
  openGraph: {
    title: SITE_DATA.seo.defaultTitle,
    description: SITE_DATA.seo.defaultDescription,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_DATA.seo.defaultTitle,
    description: SITE_DATA.seo.defaultDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${alatsi.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-pure-white text-light-on-background font-body"
      >
        <MotionProvider>
          <SiteHeader />
          <main className="flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
          <AssistantDock />
        </MotionProvider>
      </body>
    </html>
  );
}
