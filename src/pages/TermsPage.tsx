import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';

export function TermsPage() {
  const baseUrl = SITE_CONFIG.getBaseUrl();

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Terms of Use – CreatorClick',
      url: `${baseUrl}/terms-of-use`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Terms of Use', item: `${baseUrl}/terms-of-use` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Terms of Use – CreatorClick"
        description="Terms governing your use of CreatorClick’s free browser-based YouTube thumbnail and title tools."
        path="/terms-of-use"
        structuredData={structuredData}
      />

      <section className="hero-navy-bg py-12 text-white sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms of Use' }]} inverted />
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Terms of Use
          </h1>
          <p className="mt-2 text-sm text-white/75">Last updated: March 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="space-y-8 rounded-2xl border border-[#071B46]/8 bg-white p-6 text-base leading-relaxed text-[#071B46]/80 sm:p-10">
          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing or using CreatorClick, you agree to these Terms of Use. If you do not agree with any section, please discontinue use of the website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">2. Permitted Use</h2>
            <p className="mt-2">
              CreatorClick provides free online tools for checking YouTube thumbnails and video titles. You may use the site for personal or commercial creator workflows. You remain solely responsible for ensuring you own or hold permission to use any images or text you inspect with our tools.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">3. Tool Accuracy and Service Availability</h2>
            <p className="mt-2">
              Tools are provided “as is” without warranties of any kind. While we work to keep measurements accurate and interfaces aligned with standard YouTube guidelines, feed appearances, character truncation, and upload requirements can change without notice.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">4. Intellectual Property</h2>
            <p className="mt-2">
              The CreatorClick name, official logo, original written guides, and site layout remain the property of CreatorClick. Images you load into our browser tools always remain your property.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">5. Limitation of Liability</h2>
            <p className="mt-2">
              To the fullest extent permitted by law, CreatorClick is not liable for any indirect, incidental, or consequential loss arising from your use of the website or reliance on tool previews or educational articles.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">6. Updates to These Terms</h2>
            <p className="mt-2">
              We may revise these Terms of Use periodically to reflect new features or legal requirements. Updates take effect when published on this page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
