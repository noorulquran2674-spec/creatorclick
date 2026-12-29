import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(rootDir, 'dist-ssr');

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function buildHeadInjection(template, seo) {
  let html = template;

  // Replace static title
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlText(seo.title)}</title>`);

  // Replace meta description (supports multiline attributes)
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
  );

  // Replace robots meta
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${escapeAttr(seo.robots)}" />`,
  );

  // Replace or remove canonical URL
  if (seo.canonicalUrl) {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`,
    );
  } else {
    html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, '');
  }

  // Replace Open Graph tags
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeAttr(seo.type)}" />`,
  );
  if (seo.ogUrl) {
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapeAttr(seo.ogUrl)}" />`,
    );
  } else {
    html = html.replace(/\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/, '');
  }
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:width" content="${escapeAttr(seo.ogImageWidth)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:height" content="${escapeAttr(seo.ogImageHeight)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:alt" content="${escapeAttr(seo.ogImageAlt)}" />`,
  );

  // Replace Twitter tags
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image:alt" content="${escapeAttr(seo.ogImageAlt)}" />`,
  );

  // Inject route JSON-LD scripts cleanly before </head>
  if (seo.structuredData && seo.structuredData.length > 0) {
    const ldScripts = seo.structuredData
      .map(
        (schema) =>
          `    <script type="application/ld+json" data-creatorclick-ld="true">${JSON.stringify(schema)}</script>`,
      )
      .join('\n');
    html = html.replace('</head>', `${ldScripts}\n  </head>`);
  }

  return html;
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run "vite build" first.');
  }

  const template = fs.readFileSync(templatePath, 'utf-8');

  // Build SSR bundle using Vite into temporary dist-ssr directory
  execSync('npx vite build --ssr src/entry-server.tsx --outDir dist-ssr --emptyOutDir', {
    cwd: rootDir,
    stdio: 'inherit',
  });

  const entryFile = path.join(ssrOutDir, 'entry-server.js');
  const ssrModule = await import(pathToFileURL(entryFile).href);
  const routes = ssrModule.getPrerenderRoutes();

  let generatedCount = 0;

  for (const route of routes) {
    const { html: appHtml, seo } = ssrModule.render(route);
    let pageHtml = template;
    if (seo) {
      pageHtml = buildHeadInjection(pageHtml, seo);
    }
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    let outPath;
    if (route === '/') {
      outPath = path.join(distDir, 'index.html');
    } else if (route === '/404') {
      outPath = path.join(distDir, '404.html');
    } else {
      const routeDir = path.join(distDir, route.replace(/^\/+/, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      outPath = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    generatedCount++;
  }

  // Clean up temporary SSR build folder
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  console.log(`Prerendered ${generatedCount} static HTML pages into dist/`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  if (fs.existsSync(ssrOutDir)) {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }
  process.exit(1);
});
