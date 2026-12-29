import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Globe2,
  Lock,
  MousePointerClick,
  Rocket,
  SlidersHorizontal,
  Sparkles,
  Upload,
  UserX,
  Wallet,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { BlogCoverArt3D, HeroCreatorWorkspace3D, ToolIcon3D } from '../components/ToolIcons3D';
import { SITE_CONFIG } from '../data/siteConfig';
import { TOOLS } from '../data/tools';
import { HOME_FAQS } from '../data/faqs';
import { BLOG_POSTS } from '../data/blogPosts';

const HOW_IT_WORKS = [
  {
    number: '01',
    title: 'Choose a tool',
    description:
      'Pick any of our six thumbnail or title utilities based on what you want to check before publishing your next video.',
    icon: MousePointerClick,
    accentClass: 'bg-[#EBF3FE] text-[#4388E8]',
    badgeClass: 'bg-[#4388E8] text-white',
  },
  {
    number: '02',
    title: 'Upload your thumbnail or enter your title',
    description:
      'Drop a JPG, PNG, or WebP file—or paste your working video title. Image processing stays completely inside your browser.',
    icon: Upload,
    accentClass: 'bg-[#FEECEC] text-[#F5222D]',
    badgeClass: 'bg-[#F5222D] text-white',
  },
  {
    number: '03',
    title: 'Analyze, improve, and use your results',
    description:
      'Review real dimensions, feed-size previews, contrast balance, and character counts, then download your preview or copy your final title.',
    icon: SlidersHorizontal,
    accentClass: 'bg-[#E8ECF5] text-[#071B46]',
    badgeClass: 'bg-[#071B46] text-white',
  },
];

const WHY_ITEMS = [
  {
    icon: Wallet,
    title: 'Free online tools',
    description: 'Every thumbnail checker, comparison view, and title tool is free to use without paywalls or usage caps.',
  },
  {
    icon: UserX,
    title: 'No unnecessary registration',
    description: 'Open a tool and start checking immediately—no account creation, passwords, or email confirmation required.',
  },
  {
    icon: Lock,
    title: 'Browser-based image processing',
    description: 'Your unpublished thumbnails stay private on your own device and are never uploaded to external servers.',
  },
  {
    icon: Sparkles,
    title: 'Beginner-friendly interface',
    description: 'Clear controls, plain-English notes, and honest visual checks designed for both new and experienced channels.',
  },
  {
    icon: Globe2,
    title: 'Built for creators worldwide',
    description: 'Fast static pages accessible to YouTube creators across the United States, United Kingdom, Canada, Australia, and worldwide.',
  },
];

export function HomePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const baseUrl = SITE_CONFIG.getBaseUrl();

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: baseUrl,
      logo: `${baseUrl}${SITE_CONFIG.originalLogoUrl}`,
      description: SITE_CONFIG.shortDescription,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      url: baseUrl,
      description: SITE_CONFIG.shortDescription,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <>
      <SEO
        title="CreatorClick – Free YouTube Thumbnail & Title Tools"
        description="Create better and click smarter with free browser-based YouTube tools. Preview thumbnails, compare designs, check sizes, test readability, and refine titles."
        path="/"
        structuredData={structuredData}
      />

      {/* HERO SECTION */}
      <section className="hero-navy-bg relative overflow-hidden text-white">
        <div className="hero-grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-[100%] bg-[#F5F7FC]" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 md:pb-28 md:pt-20 lg:px-8 lg:pb-32 lg:pt-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="animate-enter-up lg:col-span-6">
              <p className="font-display text-sm font-semibold tracking-wide text-[#7FB4FF]">
                Free YouTube Creator Tools
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-extrabold leading-[1.08] tracking-tight text-white">
                Create Better.{' '}
                <span className="text-[#7FB4FF]">Click Smarter.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                Free YouTube tools to improve your thumbnails, optimize your video titles, and make smarter decisions for your channel.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/tools"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#F5222D] px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(245,34,45,0.75)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#D4131E] whitespace-nowrap"
                >
                  <Rocket className="h-4 w-4" aria-hidden="true" />
                  Explore Free Tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#how-it-works"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/18 whitespace-nowrap"
                >
                  Discover How It Works
                </a>
              </div>

              <p className="mt-6 text-xs text-white/65">
                Browser-based processing · No registration · Zero server uploads
              </p>
            </div>

            <div className="animate-enter-up lg:col-span-6" style={{ animationDelay: '120ms' }}>
              <HeroCreatorWorkspace3D />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SIX TOOLS */}
      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-sm font-semibold text-[#4388E8]">Complete Toolkit</p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#071B46] sm:text-3xl">
              Six free tools built for faster upload checks
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071B46] transition-colors hover:text-[#F5222D] whitespace-nowrap"
          >
            View all tools
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool, idx) => (
            <Reveal key={tool.slug} delayMs={idx * 60}>
              <TiltCard maxTiltDeg={3.5} className="h-full">
                <Link
                  to={tool.path}
                  className="card-3d-surface group flex h-full flex-col rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <ToolIcon3D id={tool.id} size={58} />
                    <span className="text-xs font-medium text-[#071B46]/50">{tool.category}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#071B46] transition-colors group-hover:text-[#4388E8]">
                    {tool.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#071B46]/70">
                    {tool.cardSummary}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#071B46]/7 pt-4 text-sm font-semibold text-[#071B46]">
                    <span className="transition-colors group-hover:text-[#F5222D]">Open tool</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBF3FE] text-[#4388E8] transition-all duration-200 group-hover:bg-[#F5222D] group-hover:text-white">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-semibold text-[#F5222D]">Simple Workflow</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#071B46] sm:text-4xl">
              How CreatorClick works
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#071B46]/70">
              Three quick steps to double-check your thumbnails and titles before hitting publish.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delayMs={idx * 90}>
                <div className="card-3d-surface relative flex h-full flex-col rounded-2xl p-7">
                  <div className="mb-6 flex items-center justify-between">
                    <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ${step.accentClass}`}>
                      <Icon className="h-7 w-7" aria-hidden="true" />
                      <span
                        className={`absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-bold tabular-nums shadow-sm ${step.badgeClass}`}
                      >
                        {idx + 1}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#071B46]/40 tabular-nums">
                      Step {step.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#071B46]">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#071B46]/70">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* WHY CREATORCLICK */}
      <section className="mt-24 bg-white py-20 border-y border-[#071B46]/6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5">
              <p className="font-display text-sm font-semibold text-[#4388E8]">Why CreatorClick</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#071B46] sm:text-4xl">
                Practical checks without clutter, logins, or guesswork
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#071B46]/70">
                Most YouTube utilities hide basic checks behind accounts or promise unrealistic click predictions. CreatorClick focuses on fast, honest browser tools that help you review real visual and technical details.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#071B46] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#102B66]"
                >
                  Learn more about us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {WHY_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delayMs={idx * 50}>
                    <div
                      className={`rounded-2xl border border-[#071B46]/8 bg-[#F5F7FC] p-6 ${
                        idx === WHY_ITEMS.length - 1 ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#4388E8] shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-base font-bold text-[#071B46]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#071B46]/70">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CREATOR GUIDES (BLOG PREVIEW) */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-sm font-semibold text-[#4388E8]">Creator Guides</p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#071B46]">
              Practical articles on thumbnails & titles
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071B46] transition-colors hover:text-[#F5222D] whitespace-nowrap"
          >
            Read all guides
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.slug} delayMs={idx * 60}>
              <Link
                to={`/blog/${post.slug}`}
                className="card-3d-surface group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
              >
                <BlogCoverArt3D symbol={post.coverSymbol} accent={post.accent} />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-[#071B46]/55">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#071B46] transition-colors group-hover:text-[#4388E8]">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#071B46]/68 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#071B46] group-hover:text-[#F5222D]">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="mx-auto max-w-4xl px-4 pt-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="font-display text-sm font-semibold text-[#F5222D]">Frequently Asked Questions</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#071B46]">
              Clear answers before you get started
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-[#071B46]/10 rounded-2xl border border-[#071B46]/8 bg-white shadow-[0_8px_28px_-14px_rgba(7,27,70,0.08)]">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F5F7FC]/60"
                >
                  <h3 className="font-display text-base font-bold text-[#071B46] sm:text-lg">
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#4388E8] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-sm leading-relaxed text-[#071B46]/75 sm:text-base">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CONVERSION BAND */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="hero-navy-bg relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to check your next upload?
            </h2>
            <p className="mt-4 text-base text-white/80">
              Preview thumbnails at mobile scale, verify 16:9 dimensions, and sharpen your video title in minutes—all directly inside your browser.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/tools"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#F5222D] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(245,34,45,0.75)] transition-colors hover:bg-[#D4131E]"
              >
                Explore All 6 Tools
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/tools/thumbnail-preview-studio"
                className="inline-flex min-h-[48px] items-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/18"
              >
                Open Preview Studio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
