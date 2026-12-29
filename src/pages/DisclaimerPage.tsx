import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';

export function DisclaimerPage() {
  const baseUrl = SITE_CONFIG.getBaseUrl();

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Disclaimer – CreatorClick',
      url: `${baseUrl}/disclaimer`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Disclaimer', item: `${baseUrl}/disclaimer` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Disclaimer – CreatorClick"
        description="Important disclosures regarding CreatorClick’s independence from YouTube and the technical limitations of browser-based tools."
        path="/disclaimer"
        structuredData={structuredData}
      />

      <section className="hero-navy-bg py-12 text-white sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]} inverted />
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Disclaimer
          </h1>
          <p className="mt-2 text-sm text-white/75">Last updated: March 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="space-y-8 rounded-2xl border border-[#071B46]/8 bg-white p-6 text-base leading-relaxed text-[#071B46]/80 sm:p-10">
          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">No Affiliation with YouTube or Google</h2>
            <p className="mt-2">
              CreatorClick is an independent web utility platform. It is not affiliated with, endorsed by, sponsored by, or officially connected with YouTube, Alphabet Inc., or Google LLC. “YouTube” is a trademark of Google LLC used strictly for descriptive context.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">No Guaranteed Views, Clicks, or CTR Predictions</h2>
            <p className="mt-2">
              CreatorClick does not predict click-through rate (CTR), forecast impressions, guarantee subscriber growth, or score creative quality using AI. All feedback on this website reflects objective browser-side measurements such as image dimensions, file size, aspect ratio, character counts, truncation estimates, and global luminance contrast.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">Approximate Interface Previews</h2>
            <p className="mt-2">
              Simulated feed cards approximate common desktop, mobile, and suggested-video layouts. Actual display size, font rendering, timestamp placement, and dark/light styling vary by device, screen width, app version, and future platform updates.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#071B46]">Informational Guides Only</h2>
            <p className="mt-2">
              Articles published in the CreatorClick blog are intended for general educational guidance. Before uploading, always verify official YouTube Help documentation if platform policies or upload limits change.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
