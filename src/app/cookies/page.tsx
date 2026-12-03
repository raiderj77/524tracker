import { buildPageMetadata } from '@/lib/siteMetadata';

export const metadata = buildPageMetadata({
  title: 'Cookie Policy',
  description:
    'How 524Tracker uses cookies and similar storage: cookie-free Umami analytics, consent-controlled Google Analytics, and browser-local tracker data.',
  path: '/cookies',
});

export default function CookiesPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display font-bold text-3xl text-brand-navy mb-2">Cookie Policy</h1>
      <p className="text-xs text-text-secondary mb-8">Effective December 2, 2026 | Last reviewed December 2, 2026</p>

      <div className="space-y-8 text-sm text-text-primary leading-relaxed">
        <section>
          <h2 className="font-display font-bold text-xl text-brand-navy mb-3">The short version</h2>
          <p>
            524Tracker runs two analytics tools. Umami, which is self-hosted, sets no cookies at
            all. Google Analytics (GA4) is wired through Consent Mode with analytics and
            advertising storage denied by default, so its cookies are only set if a visitor
            grants consent. The tracking tools themselves store your entries in your browser&apos;s
            localStorage, which is not a cookie and never leaves your device unless you export
            or share it. Our Privacy Policy covers the full picture.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl text-brand-navy mb-3">Umami analytics (no cookies)</h2>
          <p>
            Every page loads Umami from our own analytics host. Umami sets no cookies and uses
            no local storage. It records aggregate visit data such as the page viewed, the
            referring site, browser and device type, screen size, language, and approximate
            region derived from your IP address; the IP address itself is not stored. It does
            not record anything you type into the tracking tools, and it does not track you
            across other websites.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl text-brand-navy mb-3">Google Analytics and Consent Mode</h2>
          <p className="mb-3">
            The deployment also loads Google Analytics (GA4) with Consent Mode configured so
            that analytics storage and advertising storage default to denied, and IP addresses
            are anonymized. A Global Privacy Control signal keeps non-essential storage denied.
            Unless a visitor grants consent through the consent control, GA4 operates without
            setting its usual cookies.
          </p>
          <p>
            If a visitor does grant consent, Google may set first-party cookies such as _ga and
            a per-property session cookie to distinguish visitors and sessions and to measure
            pages visited, approximate location, and device and browser information.
            Advertising features are not configured to receive tracker entries, and we do not
            use GA4 data to identify individual cardholders or their accounts.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl text-brand-navy mb-3">Local storage used by the tools</h2>
          <p>
            The card tracker, spend tracker, inquiry tracker, and related tools save the entries
            you type (card names, dates, amounts, and similar) in your browser&apos;s
            localStorage on your own device. Local storage is a browser storage area, not a
            cookie: it is not sent to our servers with requests, and 524Tracker does not
            intentionally transmit those entries anywhere. You can delete this data at any time
            with a tool&apos;s reset control or by clearing site data in your browser.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl text-brand-navy mb-3">What we do not use</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>No advertising cookies are set today. Google AdSense is configured as a possible provider but its script is disabled by default flags, as described in the Privacy Policy.</li>
            <li>No social-media tracking pixels and no cross-site retargeting.</li>
            <li>No sale of personal information.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl text-brand-navy mb-3">Your controls</h2>
          <p>
            You can enable Global Privacy Control in your browser, use the consent control when
            it is presented, block or clear cookies and site data in your browser settings, or
            use private browsing. Blocking cookies does not affect the tracking tools, which
            rely on local storage you control. For a privacy request, email{' '}
            <a href="mailto:privacy@524tracker.com" className="text-brand-gold hover:text-amber-600">
              privacy@524tracker.com
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
