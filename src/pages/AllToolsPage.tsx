import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { TiltCard } from '../components/TiltCard';
import { ToolIcon3D } from '../components/ToolIcons3D';
import { TOOLS, ToolCategory } from '../data/tools';
import { SITE_CONFIG } from '../data/siteConfig';

type FilterOption = 'All' | ToolCategory;

export function AllToolsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const baseUrl = SITE_CONFIG.getBaseUrl();

  const filteredTools =
    activeFilter === 'All' ? TOOLS : TOOLS.filter((tool) => tool.category === activeFilter);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'All Free YouTube Creator Tools – CreatorClick',
      url: `${baseUrl}/tools`,
      description: 'Browse all six free browser-based YouTube thumbnail and title tools on CreatorClick.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'All Tools', item: `${baseUrl}/tools` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="All Free YouTube Tools – CreatorClick"
        description="Explore all six free browser-based YouTube tools: Thumbnail Preview Studio, Comparison, Size Checker, Readability Checker, Title Checker, and Title Comparison."
        path="/tools"
        structuredData={structuredData}
      />

      <section className="hero-navy-bg py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tools' }]} inverted />
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            All Free YouTube Tools
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Every tool runs directly in your browser with no account required. Filter by category below to jump straight into thumbnail or title checks.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="Filter tools by category"
            className="inline-flex w-fit items-center gap-1 rounded-xl bg-white p-1 border border-[#071B46]/10"
          >
            {(['All', 'Thumbnail Tools', 'Title Tools'] as FilterOption[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`min-h-[38px] whitespace-nowrap rounded-lg px-4 text-sm font-semibold transition-colors ${
                  activeFilter === option
                    ? 'bg-[#071B46] text-white'
                    : 'text-[#071B46]/70 hover:text-[#071B46]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <p className="flex items-center gap-2 text-sm text-[#071B46]/65">
            <Lock className="h-4 w-4 text-[#4388E8]" aria-hidden="true" />
            All image checks run locally in your browser
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <TiltCard key={tool.slug} maxTiltDeg={3} className="h-full">
              <Link
                to={tool.path}
                className="card-3d-surface group flex h-full flex-col rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <ToolIcon3D id={tool.id} size={60} />
                  <span className="text-xs font-medium text-[#071B46]/50">{tool.category}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#071B46] group-hover:text-[#4388E8] transition-colors">
                  {tool.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#071B46]/70">
                  {tool.tagline}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#071B46]/8 pt-4 text-sm font-semibold text-[#071B46]">
                  <span className="group-hover:text-[#F5222D] transition-colors">Launch tool</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBF3FE] text-[#4388E8] transition-colors group-hover:bg-[#F5222D] group-hover:text-white">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </TiltCard>
          ))}
        </div>

        {/* Comparison quick matrix */}
        <div className="mt-16 rounded-2xl border border-[#071B46]/8 bg-white p-6 sm:p-8 shadow-[0_8px_24px_-12px_rgba(7,27,70,0.08)]">
          <h2 className="font-display text-2xl font-bold text-[#071B46]">
            Which tool should you use first?
          </h2>
          <p className="mt-2 text-sm text-[#071B46]/70">
            Use this quick summary table to match each CreatorClick tool to the question you want answered.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#071B46]/12 text-xs font-semibold text-[#071B46]/60">
                  <th className="py-3 pr-4">Tool</th>
                  <th className="py-3 pr-4">Category</th>
                  <th className="py-3 pr-4">Best For</th>
                  <th className="py-3">Input</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#071B46]/8">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#071B46]">
                    <Link to="/tools/thumbnail-preview-studio" className="hover:text-[#4388E8]">
                      Thumbnail Preview Studio
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-[#071B46]/70">Thumbnail Tools</td>
                  <td className="py-3.5 pr-4 text-[#071B46]/75">Checking feed appearance in desktop, mobile, and light/dark themes</td>
                  <td className="py-3.5 text-[#071B46]/70">1 image + optional title</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#071B46]">
                    <Link to="/tools/thumbnail-comparison" className="hover:text-[#4388E8]">
                      Thumbnail Comparison
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-[#071B46]/70">Thumbnail Tools</td>
                  <td className="py-3.5 pr-4 text-[#071B46]/75">Comparing dimensions, file size, and visual clarity across drafts</td>
                  <td className="py-3.5 text-[#071B46]/70">Up to 3 images</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#071B46]">
                    <Link to="/tools/thumbnail-size-checker" className="hover:text-[#4388E8]">
                      Thumbnail Size Checker
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-[#071B46]/70">Thumbnail Tools</td>
                  <td className="py-3.5 pr-4 text-[#071B46]/75">Confirming 1280×720, 16:9 ratio, 2 MB ceiling, and safe zone</td>
                  <td className="py-3.5 text-[#071B46]/70">1 image</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#071B46]">
                    <Link to="/tools/youtube-title-checker" className="hover:text-[#4388E8]">
                      YouTube Title Checker
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-[#071B46]/70">Title Tools</td>
                  <td className="py-3.5 pr-4 text-[#071B46]/75">Checking 100-char limit, mobile cut-off, and title readability</td>
                  <td className="py-3.5 text-[#071B46]/70">1 title draft</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#071B46]">
                    <Link to="/tools/title-comparison" className="hover:text-[#4388E8]">
                      Title Comparison
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-[#071B46]/70">Title Tools</td>
                  <td className="py-3.5 pr-4 text-[#071B46]/75">Comparing length and clarity across headline options</td>
                  <td className="py-3.5 text-[#071B46]/70">Up to 3 title drafts</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[#071B46]">
                    <Link to="/tools/thumbnail-readability-checker" className="hover:text-[#4388E8]">
                      Thumbnail Readability Checker
                    </Link>
                  </td>
                  <td className="py-3.5 pr-4 text-[#071B46]/70">Thumbnail Tools</td>
                  <td className="py-3.5 pr-4 text-[#071B46]/75">Testing 320px/168px/120px legibility, grayscale, and contrast balance</td>
                  <td className="py-3.5 text-[#071B46]/70">1 image</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
