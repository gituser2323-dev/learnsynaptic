import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';
import { siteInter } from '@/app/fonts';
import { SiteChrome } from '@/components/SiteChrome';
import { LeadModalProvider } from "@/components/lead-modal";
import { AnalyticsScripts, ClickTracker, PageViewTracker, ScrollDepthTracker } from '@/components/analytics';
import { SITE_URL } from '@/config/site';


const DEFAULT_DESCRIPTION =
  'LearnSynaptic offers industry-aligned AI, Full Stack, Data Science, and GenAI training programs for students and professionals across India. Based in Pune.';

// metadataBase resolves every relative URL used in openGraph/twitter
// metadata (here and on every page that sets its own) into an absolute
// one. Without it, Next.js falls back to inferring the origin per-
// environment and warns at build time — this is the fix (SEO/Metadata,
// Module 10 performance audit).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'LearnSynaptic — AI & Tech Training for India',
    template: '%s | LearnSynaptic',
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'AI course India',
    'full stack developer course',
    'data science course Pune',
    'GenAI training',
    'tech bootcamp India',
    'LearnSynaptic',
  ],
  openGraph: {
    siteName: 'LearnSynaptic',
    locale: 'en_IN',
    type: 'website',
    url: SITE_URL,
    // og:image comes from app/opengraph-image.tsx (1200×630 generated card).
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LearnSynaptic — AI & Tech Training for India',
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  // Google Search Console ownership — rendered as <meta name="google-site-verification">.
  verification: { google: 'nbSXjn-_1-8yjeX2XW7EpmEwlmwDHnDwK4SwDc05jW4' },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${siteInter.variable} h-full`}>
      <body className="min-h-full flex flex-col" style={{ color: 'var(--ls-text)' }}>
        {/* Organization + WebSite entities live on the homepage only (app/page.tsx);
            other pages reference the organization by @id. */}
        {/* Accessibility (Module 10 performance audit): invisible until
            keyboard-focused, standard WCAG 2.4.1 "Bypass Blocks" pattern —
            lets keyboard/screen-reader users skip the nav on every page
            instead of tabbing through it every time. No visual change for
            mouse/touch users. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg"
          style={{ color: 'var(--ls-text)' }}
        >
          Skip to main content
        </a>
        <AnalyticsScripts />
        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>
        <ScrollDepthTracker />
        <ClickTracker />
        <LeadModalProvider>
          <SiteChrome>{children}</SiteChrome>
        </LeadModalProvider>
      </body>
    </html>
  );
}
