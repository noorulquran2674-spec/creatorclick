import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Info, Lock } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolIcon3D } from '../components/ToolIcons3D';
import { TOOLS, ToolDefinition } from '../data/tools';
import { SITE_CONFIG } from '../data/siteConfig';
import { ThumbnailPreviewStudio } from '../tools/ThumbnailPreviewStudio';
import { ThumbnailComparison } from '../tools/ThumbnailComparison';
import { ThumbnailSizeChecker } from '../tools/ThumbnailSizeChecker';
import { YouTubeTitleChecker } from '../tools/YouTubeTitleChecker';
import { TitleComparison } from '../tools/TitleComparison';
import { ThumbnailReadabilityChecker } from '../tools/ThumbnailReadabilityChecker';

function renderToolWorkspace(id: ToolDefinition['id']) {
  switch (id) {
    case 'preview-studio':
      return <ThumbnailPreviewStudio />;
    case 'thumbnail-comparison':
      return <ThumbnailComparison />;
    case 'size-checker':
      return <ThumbnailSizeChecker />;
    case 'title-checker':
      return <YouTubeTitleChecker />;
    case 'title-comparison':
      return <TitleComparison />;
    case 'readability-checker':
      return <ThumbnailReadabilityChecker />;
  }
}

export function ToolDetailPage({ tool }: { tool: ToolDefinition }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const baseUrl = SITE_CONFIG.getBaseUrl();
  const relatedTools = tool.relatedSlugs
    .map((slug) => TOOLS.find((t) => t.slug === slug))
    .filter((t): t is ToolDefinition => Boolean(t));

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `CreatorClick ${tool.name}`,
      url: `${baseUrl}${tool.path}`,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'All',
      description: tool.metaDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'All Tools', item: `${baseUrl}/tools` },
        { '@type': 'ListItem', position: 3, name: tool.name, item: `${baseUrl}${tool.path}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tool.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <SEO
        title={tool.metaTitle}
        description={tool.metaDescription}
        path={tool.path}
        structuredData={structuredData}
      />

      {/* Tool Header Band */}
      <section className="hero-navy-bg py-11 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            inverted
            items={[
              { label: 'Home', to: '/' },
              { label: 'All Tools', to: '/tools' },
              { label: tool.name },
            ]}
          />

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <ToolIcon3D id={tool.id} size={68} />
            <div>
              <p className="text-xs font-semibold text-[#7FB4FF]">{tool.category}</p>
              <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {tool.name}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {tool.tagline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tool Workspace */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#071B46]/65">
          <Lock className="h-3.5 w-3.5 text-[#4388E8]" aria-hidden="true" />
          <span>100% browser-based — your files and text stay private on your device.</span>
        </div>

        {renderToolWorkspace(tool.id)}
      </section>

      {/* Concise Answer + How To + Limitations (AEO & GEO) */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-[#071B46]/8 bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#071B46]">
                What does {tool.name} do?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#071B46]/78">
                {tool.introAnswer}
              </p>

              <h2 className="mt-8 font-display text-xl font-bold text-[#071B46]">
                How to use this tool
              </h2>
              <ol className="mt-4 space-y-4">
                {tool.steps.map((step, idx) => (
                  <li key={step.title} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF3FE] font-mono text-xs font-bold text-[#4388E8] tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#071B46]">{step.title}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#071B46]/70">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#071B46]/10 bg-[#F5F7FC] p-4 text-xs leading-relaxed text-[#071B46]/75">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4388E8]" aria-hidden="true" />
                <div>
                  <strong className="text-[#071B46]">Limitations & Accuracy: </strong>
                  {tool.limitationsNote}
                </div>
              </div>
            </div>
          </div>

          {/* Tool FAQ */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#071B46]/8 bg-white p-6">
              <h2 className="font-display text-xl font-bold text-[#071B46]">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 divide-y divide-[#071B46]/10">
                {tool.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 py-4 text-left"
                      >
                        <h3 className="font-display text-sm font-bold text-[#071B46]">
                          {faq.question}
                        </h3>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#4388E8] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-sm leading-relaxed text-[#071B46]/72">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Tools */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#071B46]">Related Tools</h2>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#4388E8] hover:text-[#071B46]"
          >
            All tools
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {relatedTools.map((rel) => (
            <Link
              key={rel.slug}
              to={rel.path}
              className="card-3d-surface group flex items-center gap-4 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <ToolIcon3D id={rel.id} size={48} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-bold text-[#071B46] group-hover:text-[#4388E8] transition-colors">
                  {rel.name}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[#071B46]/65">{rel.cardSummary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
