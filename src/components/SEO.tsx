import { createContext, ReactNode, useContext, useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface CollectedSEO {
  title: string;
  description: string;
  robots: string;
  canonicalUrl: string | null;
  type: 'website' | 'article';
  ogUrl: string | null;
  ogImage: string;
  ogImageWidth: string;
  ogImageHeight: string;
  ogImageAlt: string;
  structuredData: Record<string, unknown>[];
}

interface SEOCollector {
  data: CollectedSEO | null;
}

const SEOContext = createContext<SEOCollector | null>(null);

export function SEOCollectorProvider({
  collector,
  children,
}: {
  collector: SEOCollector;
  children: ReactNode;
}) {
  return <SEOContext.Provider value={collector}>{children}</SEOContext.Provider>;
}

interface SEOProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function upsertCanonical(href: string | null) {
  const existing = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!href) {
    if (existing) existing.remove();
    return;
  }
  if (existing) {
    existing.setAttribute('href', href);
    return;
  }
  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  document.head.appendChild(link);
}

export function SEO({
  title,
  description,
  path,
  type = 'website',
  structuredData,
  noIndex = false,
}: SEOProps) {
  const collector = useContext(SEOContext);
  const schemaArray = structuredData
    ? Array.isArray(structuredData)
      ? structuredData
      : [structuredData]
    : [];
  const serializedSchema = JSON.stringify(schemaArray);

  const baseUrl = SITE_CONFIG.getBaseUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = noIndex ? null : `${baseUrl}${normalizedPath}`;
  const ogImage = `${baseUrl}${SITE_CONFIG.originalLogoUrl}`;
  const ogImageAlt = `${SITE_CONFIG.name} logo — ${SITE_CONFIG.tagline}`;

  // Capture metadata synchronously during SSR build-time prerendering
  if (collector) {
    collector.data = {
      title,
      description,
      robots: noIndex ? 'noindex, follow' : 'index, follow',
      canonicalUrl,
      type,
      ogUrl: canonicalUrl,
      ogImage,
      ogImageWidth: '1672',
      ogImageHeight: '941',
      ogImageAlt,
      structuredData: schemaArray,
    };
  }

  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.name);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    if (canonicalUrl) {
      upsertMeta('property', 'og:url', canonicalUrl);
    } else {
      removeMeta('property', 'og:url');
    }
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:width', '1672');
    upsertMeta('property', 'og:image:height', '941');
    upsertMeta('property', 'og:image:alt', ogImageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertMeta('name', 'twitter:image:alt', ogImageAlt);

    upsertCanonical(canonicalUrl);

    // Replace route-managed JSON-LD scripts only when serialized schema or route changes
    const existing = document.head.querySelectorAll('script[data-creatorclick-ld="true"]');
    existing.forEach((node) => node.remove());

    const parsedSchemas = JSON.parse(serializedSchema) as Record<string, unknown>[];
    parsedSchemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-creatorclick-ld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      const nodes = document.head.querySelectorAll('script[data-creatorclick-ld="true"]');
      nodes.forEach((node) => node.remove());
    };
  }, [title, description, canonicalUrl, ogImage, ogImageAlt, type, noIndex, serializedSchema]);

  return null;
}
