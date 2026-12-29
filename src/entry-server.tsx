import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { CollectedSEO, SEOCollectorProvider } from './components/SEO';
import { TOOLS } from './data/tools';
import { BLOG_POSTS } from './data/blogPosts';

export interface PrerenderResult {
  html: string;
  seo: CollectedSEO | null;
}

export function getPrerenderRoutes(): string[] {
  return [
    '/',
    '/tools',
    ...TOOLS.map((tool) => tool.path),
    '/blog',
    ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-of-use',
    '/disclaimer',
    '/404',
  ];
}

export function render(url: string): PrerenderResult {
  const collector: { data: CollectedSEO | null } = { data: null };
  const html = renderToString(
    <SEOCollectorProvider collector={collector}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </SEOCollectorProvider>,
  );

  return {
    html,
    seo: collector.data,
  };
}
