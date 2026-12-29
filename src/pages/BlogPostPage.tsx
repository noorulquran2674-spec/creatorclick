import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BlogCoverArt3D, ToolIcon3D } from '../components/ToolIcons3D';
import { getBlogPostBySlug } from '../data/blogPosts';
import { getToolBySlug } from '../data/tools';
import { SITE_CONFIG } from '../data/siteConfig';
import { NotFoundPage } from './NotFoundPage';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedTool = getToolBySlug(post.relatedToolSlug);
  const baseUrl = SITE_CONFIG.getBaseUrl();

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription,
      url: `${baseUrl}/blog/${post.slug}`,
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}${SITE_CONFIG.originalLogoUrl}`,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${baseUrl}/blog/${post.slug}` },
      ],
    },
  ];

  return (
    <>
      <SEO
        title={`${post.title} – CreatorClick`}
        description={post.metaDescription}
        path={`/blog/${post.slug}`}
        type="article"
        structuredData={structuredData}
      />

      <section className="hero-navy-bg py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            inverted
            items={[
              { label: 'Home', to: '/' },
              { label: 'Blog', to: '/blog' },
              { label: post.category },
            ]}
          />
          <p className="text-xs font-semibold text-[#7FB4FF]">
            {post.category} · {post.publishedDate} · {post.readTime}
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            {post.excerpt}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#071B46]/8 bg-white shadow-[0_8px_28px_-14px_rgba(7,27,70,0.08)]">
          <BlogCoverArt3D symbol={post.coverSymbol} accent={post.accent} />

          <div className="space-y-9 p-6 sm:p-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-[#071B46]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-[#071B46]/78">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-[#071B46]/78">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-[#071B46]/10">
                    <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                      <thead className="bg-[#F5F7FC] text-xs font-semibold text-[#071B46]">
                        <tr>
                          {section.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#071B46]/8">
                        {section.table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-3 ${
                                  cellIdx === 0
                                    ? 'font-semibold text-[#071B46]'
                                    : cellIdx === 1
                                      ? 'font-mono text-xs font-semibold text-[#4388E8] tabular-nums'
                                      : 'text-[#071B46]/72'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {relatedTool && (
              <div className="rounded-2xl border border-[#4388E8]/20 bg-[#EBF3FE] p-6">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <ToolIcon3D id={relatedTool.id} size={52} />
                    <div>
                      <p className="text-xs font-semibold text-[#4388E8]">Try the matching tool</p>
                      <h3 className="font-display text-lg font-bold text-[#071B46]">
                        {relatedTool.name}
                      </h3>
                      <p className="text-sm text-[#071B46]/75">{relatedTool.cardSummary}</p>
                    </div>
                  </div>
                  <Link
                    to={relatedTool.path}
                    className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl bg-[#071B46] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#102B66]"
                  >
                    Open Tool
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}

            <div className="border-t border-[#071B46]/10 pt-6">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#071B46] hover:text-[#4388E8]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all guides
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
