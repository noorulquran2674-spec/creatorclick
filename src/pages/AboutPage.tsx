import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';

export function AboutPage() {
  const baseUrl = SITE_CONFIG.getBaseUrl();

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About CreatorClick',
      url: `${baseUrl}/about`,
      description: 'Learn about CreatorClick’s mission to provide free, honest, browser-based YouTube creator tools.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${baseUrl}/about` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="About Us – CreatorClick"
        description="CreatorClick builds free, privacy-first YouTube thumbnail and title tools that run locally inside your browser for creators worldwide."
        path="/about"
        structuredData={structuredData}
      />

      <section className="hero-navy-bg py-14 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} inverted />
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            About CreatorClick
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Simple, private, browser-based utilities built to help YouTube creators review thumbnails and video titles with clarity before publishing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="space-y-8 rounded-2xl border border-[#071B46]/8 bg-white p-6 sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#071B46]">Our Mission</h2>
            <p className="mt-3 text-base leading-relaxed text-[#071B46]/78">
              Publishing a YouTube video involves dozens of small creative checks: making sure the thumbnail is 16:9 and under 2 MB, confirming that text stays legible when shrunk down on a phone, and verifying that the most important words in your title do not get cut off.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#071B46]/78">
              CreatorClick was created to put those everyday checks in one clean, free workspace. No sign-ups, no cluttered dashboards, and no exaggerated claims about predicting viral success.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#F5F7FC] p-5">
              <Lock className="h-6 w-6 text-[#4388E8]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-[#071B46]">Privacy by Architecture</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#071B46]/70">
                Every image tool uses local browser APIs (File, Image, and Canvas). Your unpublished thumbnails never touch a remote server.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F5F7FC] p-5">
              <ShieldCheck className="h-6 w-6 text-[#F5222D]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-[#071B46]">Honest Feedback Only</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#071B46]/70">
                We focus on verifiable measurements—pixel sizes, aspect ratios, character counts, and brightness spread—rather than invented CTR scores.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F5F7FC] p-5">
              <Sparkles className="h-6 w-6 text-[#071B46]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-[#071B46]">Zero Barriers to Entry</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#071B46]/70">
                Whether you are uploading your first tutorial or managing an established channel, all six tools open immediately with no login screen.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F5F7FC] p-5">
              <Globe2 className="h-6 w-6 text-[#4388E8]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-[#071B46]">Made for Creators Worldwide</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#071B46]/70">
                Built as a fast, lightweight static web app serving creators in the United States, United Kingdom, Canada, Australia, and worldwide.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-[#071B46]">Independence Notice</h2>
            <p className="mt-3 text-base leading-relaxed text-[#071B46]/78">
              CreatorClick is an independent project created for video makers. It is not affiliated with, sponsored by, or endorsed by YouTube or Google. Official recommendations referenced inside our guides and checkers reflect publicly documented YouTube creator standards.
            </p>
          </div>

          <div className="border-t border-[#071B46]/8 pt-6">
            <Link
              to="/tools"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#F5222D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D4131E]"
            >
              Explore All Six Tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
