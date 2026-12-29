export const SITE_CONFIG = {
  name: 'CreatorClick',
  tagline: 'Create Better. Click Smarter.',
  shortDescription:
    'Free browser-based YouTube tools to preview thumbnails, compare designs, check dimensions, inspect readability, and refine video titles.',
  logoUrl: '/assets/images/creatorclick-logo-trimmed.png',
  originalLogoUrl: '/assets/images/creatorclick-logo.png',
  symbolUrl: '/assets/images/creatorclick-symbol.png',
  contactEmail: 'hello@creatorclick.app',
  getBaseUrl(): string {
    const envUrl = import.meta.env.VITE_SITE_URL as string | undefined;
    if (envUrl && envUrl.trim().length > 0) {
      return envUrl.replace(/\/+$/, '');
    }
    if (typeof window !== 'undefined' && window.location.origin) {
      return window.location.origin;
    }
    return 'https://creatorclick.netlify.app';
  },
};

export const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/tools' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
] as const;

export const LEGAL_NAV = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Use', to: '/terms-of-use' },
  { label: 'Disclaimer', to: '/disclaimer' },
] as const;
