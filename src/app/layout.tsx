import type { Metadata } from 'next';
import Script from 'next/script';
import { Syne, DM_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PracticeNotice from '@/components/PracticeNotice';
import './globals.css';

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | 524Tracker',
    default: 'Unofficial Chase 5/24 Date Tracker | 524Tracker',
  },
  description:
    'Organize card-opening dates and compare them with the unofficial, community-observed Chase 5/24 practice. Private browser storage; no approval prediction.',
  keywords:
    'unofficial chase 5/24 tracker, 24 month account date organizer, credit card date tracker, 5/24 methodology',
  verification: {
    google: '-WV6T4gtpPzXxsIxh0JvtjPqnmWrbqvjX61RUy6qrSw',
    other: {
      'msvalidate.01': 'C4C9B6256BDEDED169E4DE01CA953390',
      'google-adsense-account': 'ca-pub-7171402107622932',
    },
  },
  metadataBase: new URL('https://524tracker.com'),
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
      { url: '/favicon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: { url: '/favicon-180.png', sizes: '180x180' },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large' as const,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Unofficial Chase 5/24 Date Tracker | 524Tracker',
    description:
      'Organize card-opening dates and compare them with the unofficial, community-observed Chase 5/24 practice.',
    url: 'https://524tracker.com',
    siteName: '524Tracker',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '524Tracker - independent credit-card date and value tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unofficial Chase 5/24 Date Tracker | 524Tracker',
    description:
      'Organize card-opening dates and compare them with the unofficial, community-observed Chase 5/24 practice.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://524tracker.com',
  },
};

// Fixed editorial review date. Update only after a substantive review.
const SITE_DATE_MODIFIED = '2026-08-02';

const siteGraphJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://524tracker.com/#org',
      name: '524 Tracker',
      url: 'https://524tracker.com',
      logo: 'https://524tracker.com/logo.svg',
      description:
        'Browser-based date organizer for the unofficial, community-observed Chase 5/24 practice.',
      founder: {
        '@type': 'Person',
        name: 'Jason Ramirez',
        url: 'https://524tracker.com/about',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        url: 'https://524tracker.com/contact',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://524tracker.com/#website',
      url: 'https://524tracker.com',
      name: '524 Tracker',
      publisher: { '@id': 'https://524tracker.com/#org' },
      inLanguage: 'en-US',
      dateModified: SITE_DATE_MODIFIED,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const consentPlatformEnabled =
    process.env.NEXT_PUBLIC_CONSENT_PLATFORM_ENABLED === 'true';
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const analyticsEnabled =
    consentPlatformEnabled && process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true' &&
    Boolean(gaMeasurementId);
  const adsenseEnabled =
    consentPlatformEnabled &&
    process.env.NEXT_PUBLIC_ADSENSE_ACCOUNT_READY === 'true' &&
    process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true';

  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        {/* Consent defaults load before the CMP and all measurement tags. */}
        <Script
          id="consent-mode-defaults"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'analytics_storage': 'denied',
    'functionality_storage': 'denied',
    'personalization_storage': 'denied',
    'security_storage': 'granted',
    'wait_for_update': 500
  });
  if (navigator.globalPrivacyControl || document.cookie.indexOf('empire_gpc=1') !== -1) {
    gtag('consent', 'update', {
      'ad_storage': 'denied',
      'ad_user_data': 'denied',
      'ad_personalization': 'denied',
      'analytics_storage': 'denied',
      'personalization_storage': 'denied'
    });
  }
`,
          }}
        />
        {consentPlatformEnabled && (
          <>
            <Script
              id="Cookiebot"
              src="https://consent.cookiebot.com/uc.js"
              data-cbid="a9a99ccb-4863-4e33-a895-a6d5642f408d"
              data-blockingmode="auto"
              strategy="beforeInteractive"
            />
            <Script
              id="gpc-auto-decline"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.addEventListener('CookiebotOnLoad', function () {
                    try {
                      var gpcActive = !!navigator.globalPrivacyControl ||
                        document.cookie.indexOf('empire_gpc=1') !== -1;
                      if (gpcActive && window.Cookiebot) window.Cookiebot.decline();
                    } catch (e) {}
                  });
                `,
              }}
            />
            <link rel="preconnect" href="https://consent.cookiebot.com" crossOrigin="anonymous" />
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphJsonLd) }}
        />
        {adsenseEnabled && (
          <Script
            id="adsense"
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7171402107622932"
            crossOrigin="anonymous"
            strategy="lazyOnload"
            data-cookieconsent="marketing"
          />
        )}
        {analyticsEnabled && (
          <>
            <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
            <Script
              id="ga4-loader"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
              data-cookieconsent="statistics"
            />
            <Script
              id="ga4-config"
              strategy="afterInteractive"
              data-cookieconsent="statistics"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaMeasurementId}', { anonymize_ip: true });`,
              }}
            />
          </>
        )}
        <script defer src="https://yfd-umami.vercel.app/script.js" data-website-id="c2133ab8-bac8-4126-ace4-dce2df04273a"></script>
      </head>
      <body className="antialiased font-body">
        <Header />
        <PracticeNotice />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
