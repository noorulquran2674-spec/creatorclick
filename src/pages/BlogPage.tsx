import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BlogCoverArt3D } from '../components/ToolIcons3D';
import { BLOG_POSTS } from '../data/blogPosts';
import { SITE_CONFIG } from '../data/siteConfig';

export function BlogPage() {
  const baseUrl = SITE_CONFIG.getBaseUrl();

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'CreatorClick Blog – YouTube Thumbnail & Title Guides',
      url: `${baseUrl}/blog`,
      description: 'Practical guides covering YouTube thumbnail dimensions, mobile legibility, side-by-side comparison, and clear video titles.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title="Blog & Creator Guides – CreatorClick"
        description="Read original, practical guides on YouTube thumbnail dimensions, mobile readability, objective comparisons, and writing clear video titles."
        path="/blog"
        structuredData={structuredData}
      />

      <section className="hero-navy-bg py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} inverted />
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            CreatorClick Guides
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Clear, practical articles on thumbnail dimensions, visual contrast, title clarity, and pre-publish workflows—free of fluff and hype.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="card-3d-surface group flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
            >
              <BlogCoverArt3D symbol={post.coverSymbol} accent={post.accent} />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-medium text-[#071B46]/55">
                  {post.category} · {post.publishedDate} · {post.readTime}
                </p>
                <h2 className="mt-2.5 font-display text-xl font-bold leading-snug text-[#071B46] transition-colors group-hover:text-[#4388E8] sm:text-2xl">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#071B46]/72 sm:text-base">
                  {post.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#071B46] group-hover:text-[#F5222D]">
                  Read full guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
