import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';

export function PrivacyPolicyPage() {
  const baseUrl = SITE_CONFIG.getBaseUrl();

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Policy – CreatorClick',
      url: `${baseUrl}/privacy-policy`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${baseUrl}/privacy-policy` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Privacy Policy – CreatorClick"
        description="Read how CreatorClick handles privacy, local browser-based image processing, cookies, and third-party services."
        path="/privacy-policy"
        structuredData={structuredData}
      />

      <section className="hero-navy-bg py-12 text-white sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} inverted />
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-white/75">Last updated: March 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="space-y-8 rounded-2xl border border-[#071B46]/8 bg-white p-6 text-base leading-relaxed text-[#071B46]/80 sm:p-10">
          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">1. Local Browser Processing</h2>
            <p className="mt-2">
              All image previews, dimension checks, comparisons, and readability analyses on CreatorClick run strictly inside your own web browser using standard HTML5 File, Image, and Canvas APIs. We do not upload, store, inspect, or transmit your thumbnail image files or draft titles to any external server.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">2. Accounts and Personal Data</h2>
            <p className="mt-2">
              CreatorClick does not require account registration, login credentials, or payment details to use its tools. If you choose to send an email via our Contact page, your message is handled solely by your email provider and our inbox for responding to your inquiry.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">3. Hosting Logs and Fonts</h2>
            <p className="mt-2">
              When you visit CreatorClick, our static hosting provider (such as Netlify) may record standard server access logs including IP address, browser type, referring page, and timestamp for security and performance monitoring. Web typography may be loaded from Google Fonts, which follows Google’s own privacy documentation.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">4. Cookies and Future Advertising</h2>
            <p className="mt-2">
              CreatorClick does not currently set tracking cookies or run invasive advertising scripts. If third-party advertising services (such as Google AdSense) are added in the future, this Privacy Policy will be updated before activation to explain cookie usage, personalization controls, and applicable opt-out choices.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">5. External Links</h2>
            <p className="mt-2">
              Our guides may link to external documentation or services. CreatorClick is not responsible for the privacy practices or content of third-party websites.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">6. Contact</h2>
            <p className="mt-2">
              Questions about this Privacy Policy can be directed to{' '}
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-semibold text-[#4388E8] hover:underline">
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
