# CreatorClick — Free YouTube Creator Tools

> **Create Better. Click Smarter.**

CreatorClick is a fast, static, browser-based web application providing six free YouTube creator tools for checking thumbnails and video titles without accounts, backend servers, or paid APIs.

## Features

All image analysis runs locally inside the user's browser using standard File, Image, and Canvas APIs—uploaded images are never transmitted to an external server.

1. **Thumbnail Preview Studio** — Preview JPG, PNG, and WebP thumbnails inside desktop feed, mobile feed, and small suggested layouts with light/dark mode and PNG preview download.
2. **Thumbnail Comparison** — Compare up to three thumbnails side by side across dimensions, aspect ratio, file format, file size, and scaled feed previews.
3. **Thumbnail Size Checker** — Detect actual width, height, aspect ratio, format, and file size with YouTube 1280×720 / 2 MB guideline checks and a timestamp safe-zone overlay.
4. **YouTube Title Checker** — Live character counter (100-character YouTube limit), remaining count, desktop/mobile truncation indicators, live card preview, and readability checks.
5. **Title Comparison** — Compare up to three YouTube title drafts side by side for length, word count, mobile truncation, and clarity feedback.
6. **Thumbnail Readability Checker** — Inspect thumbnails at 320px, 168px, and 120px with grayscale/blur squint tests and local pixel luminance & contrast sampling.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- React Router DOM
- Lucide React Icons

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deploying to Netlify Free

This repository is pre-configured with `netlify.toml` and `public/_redirects` for single-page app routing.

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Optional environment variable:** `VITE_SITE_URL` — set this to your final Netlify subdomain or custom domain (for example, `https://creatorclick.netlify.app`) so canonical tags and Open Graph URLs match your live domain.

After choosing your final domain, also update the hostname inside `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt`.

## Official Brand Assets

The original CreatorClick logo is preserved in `public/assets/images/creatorclick-logo.png` (and the untouched white-margin-trimmed framing at `public/assets/images/creatorclick-logo-trimmed.png`), with favicons cropped strictly from the original symbol in `public/assets/icons/`.

## Disclaimer

CreatorClick is an independent utility project and is not affiliated with, endorsed by, or sponsored by YouTube or Google.
