import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  COMPANY_INFO,
  OG_IMAGE,
  PRERENDER_NAV_LINKS,
  SEO_ROUTES,
  buildGraphForRoute,
} from '../src/data/seoRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceOrThrow(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`[prerender] Failed to locate ${label} in dist/index.html`);
  }
  return html.replace(pattern, () => replacement);
}

function renderFallbackHtml(route) {
  const navLinks = PRERENDER_NAV_LINKS.map(
    (link) => `<a href="${escapeHtml(link.path)}" style="color:#0B0B0C;text-decoration:underline;margin-right:16px;">${escapeHtml(link.label)}</a>`,
  ).join('');

  const breadcrumbHtml =
    route.breadcrumbs && route.breadcrumbs.length > 0
      ? `<nav aria-label="Breadcrumb" style="font-size:14px;margin-bottom:16px;color:#475569;">${route.breadcrumbs
          .map((crumb, idx) => {
            const label = escapeHtml(crumb.name);
            if (idx === route.breadcrumbs.length - 1) {
              return `<span aria-current="page">${label}</span>`;
            }
            return `<a href="${escapeHtml(crumb.path)}" style="color:#475569;text-decoration:underline;">${label}</a>`;
          })
          .join(' / ')}</nav>`
      : '';

  const specsHtml =
    route.specs && route.specs.length > 0
      ? `<ul style="line-height:1.7;padding-left:20px;margin:20px 0;color:#1e293b;">${route.specs
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('')}</ul>`
      : '';

  const productLinks =
    route.path === '/products' || route.productSchema !== null || route.path === '/'
      ? `<section aria-label="Product Series" style="margin-top:28px;">
          <h2 style="font-size:20px;margin:0 0 12px;">Product Series</h2>
          <ul style="line-height:1.8;padding-left:20px;margin:0;">
            <li><a href="/ctc-29-21mm-preforms" style="color:#039544;text-decoration:underline;">CTC 29/21mm PET Preforms (15g, 22.5g, 24g, 26g)</a></li>
            <li><a href="/26-22-short-neck-preforms" style="color:#039544;text-decoration:underline;">26/22 Short Neck PET Preforms (6.6g, 10.2g)</a></li>
            <li><a href="/82mm-wide-mouth-preforms" style="color:#039544;text-decoration:underline;">82mm Wide-Mouth PET Preforms (60g)</a></li>
            <li><a href="/73mm-wide-mouth-preforms" style="color:#039544;text-decoration:underline;">73mm Wide-Mouth PET Preforms (26g, 29g, 34g)</a></li>
            <li><a href="/ctc-29-21mm-hdpe-caps" style="color:#039544;text-decoration:underline;">CTC 29/21mm HDPE Caps and Closures (3.2g)</a></li>
          </ul>
        </section>`
      : '';

  return `<div style="font-family:'DM Sans',sans-serif;background:#FFFFFF;color:#0B0B0C;max-width:960px;margin:0 auto;padding:24px;">
      <header style="border-bottom:1px solid #e2e8f0;padding-bottom:16px;margin-bottom:24px;">
        <p style="font-weight:800;font-size:18px;margin:0 0 10px;">Rainbow Polypack</p>
        <nav aria-label="Primary navigation">${navLinks}</nav>
      </header>
      <main>
        ${breadcrumbHtml}
        <h1 style="font-size:32px;line-height:1.2;margin:0 0 16px;">${escapeHtml(route.h1)}</h1>
        <p style="font-size:17px;line-height:1.65;margin:0 0 16px;color:#334155;">${escapeHtml(route.fallbackSummary)}</p>
        ${specsHtml}
        ${productLinks}
      </main>
      <footer style="border-top:1px solid #e2e8f0;margin-top:40px;padding-top:20px;font-size:14px;line-height:1.6;color:#475569;">
        <p style="margin:0 0 6px;"><strong>Factory:</strong> ${escapeHtml(COMPANY_INFO.factory.full)}</p>
        <p style="margin:0 0 6px;"><strong>Head Office:</strong> ${escapeHtml(COMPANY_INFO.headOffice.full)}</p>
        <p style="margin:0 0 6px;"><strong>Phone:</strong> <a href="tel:+918735817667" style="color:#0B0B0C;">${escapeHtml(COMPANY_INFO.telephone)}</a> | <strong>Email:</strong> <a href="mailto:${escapeHtml(COMPANY_INFO.email)}" style="color:#0B0B0C;">${escapeHtml(COMPANY_INFO.email)}</a></p>
        <p style="margin:8px 0 0;"><a href="/privacy" style="color:#475569;text-decoration:underline;margin-right:16px;">Privacy Policy</a><a href="/terms" style="color:#475569;text-decoration:underline;">Terms of Service</a></p>
      </footer>
    </div>`;
}

function buildRouteHtml(template, route) {
  const escapedTitle = escapeHtml(route.title);
  const escapedDesc = escapeHtml(route.description);
  const escapedUrl = escapeHtml(route.canonical);
  const ogImage = escapeHtml(OG_IMAGE);
  const jsonLd = JSON.stringify(buildGraphForRoute(route), null, 2).replace(/<\/script/gi, '<\\/script');

  let out = template;
  out = replaceOrThrow(out, /<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`, '<title>');
  out = replaceOrThrow(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapedDesc}">`,
    'meta[name="description"]',
  );
  out = replaceOrThrow(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapedUrl}">`,
    'link[rel="canonical"]',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapedUrl}">`,
    'meta[property="og:url"]',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapedTitle}">`,
    'meta[property="og:title"]',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapedDesc}">`,
    'meta[property="og:description"]',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${ogImage}">`,
    'meta[property="og:image"]',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+(?:name|property)="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${escapedUrl}">`,
    'meta[name="twitter:url"]',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+(?:name|property)="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapedTitle}">`,
    'meta[name="twitter:title"]',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+(?:name|property)="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapedDesc}">`,
    'meta[name="twitter:description"]',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+(?:name|property)="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${ogImage}">`,
    'meta[name="twitter:image"]',
  );
  out = replaceOrThrow(
    out,
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${jsonLd}\n  </script>`,
    'script[type="application/ld+json"]',
  );
  const preloadPath =
    route.productSchema?.image?.replace('https://www.rainbowpolypack.com', '') ||
    route.lcpImage ||
    '';
  const lcpPreload = preloadPath
    ? `<link rel="preload" as="image" href="${escapeHtml(preloadPath)}" fetchpriority="high">`
    : '';
  out = replaceOrThrow(
    out,
    /<link\s+rel="preload"\s+as="image"\s+href="\/assets\/frames\/preform_mould_frames_1080p_webp\/fram00001\.webp"\s*\/?>/i,
    route.path === '/'
      ? '<link rel="preload" as="image" href="/assets/frames/preform_mould_frames_1080p_webp/fram00001.webp">'
      : lcpPreload,
    'LCP preload link',
  );
  out = replaceOrThrow(
    out,
    /<div\s+id="root">[\s\S]*?<\/div>/i,
    `<div id="root">${renderFallbackHtml(route)}</div>`,
    '<div id="root">',
  );

  return out;
}

function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`[prerender] Missing ${templatePath}. Run "vite build" first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf8');
  let count = 0;

  for (const route of SEO_ROUTES) {
    const rendered = buildRouteHtml(template, route);
    const outPath =
      route.path === '/'
        ? templatePath
        : path.join(distDir, route.path.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, rendered, 'utf8');
    count += 1;
    console.log(`[prerender] Wrote ${path.relative(rootDir, outPath)} -> ${route.canonical}`);
  }

  console.log(`[prerender] Completed ${count} canonical routes.`);
  writeImageSitemap();
  pruneUnusedDistAssets();
}

/**
 * Generates sitemap.xml with Google Image Sitemap entries directly from SEO_ROUTES
 * so URLs, lastmod dates, and product/guide images never go out of sync.
 */
function writeImageSitemap() {
  const extraImages = {
    '/': [
      {
        loc: 'https://www.rainbowpolypack.com/assets/optimized/pet-preform-hero.webp',
        title: 'Rainbow Polypack PET preform anatomy and precision neck finish',
      },
      {
        loc: 'https://www.rainbowpolypack.com/assets/optimized/ctc-neck-image.webp',
        title: 'CTC 29/21mm oil bottle PET preforms by Rainbow Polypack',
      },
    ],
    '/ctc-29-21mm-preforms': [
      {
        loc: 'https://www.rainbowpolypack.com/assets/optimized/ctc-29-21mm-15g-preform.webp',
        title: '15g CTC 29/21mm PET preform for 250ml to 500ml bottles',
      },
      {
        loc: 'https://www.rainbowpolypack.com/assets/optimized/ctc-29-21mm-series.webp',
        title: 'CTC 29/21mm PET preform range by Rainbow Polypack',
      },
    ],
    '/sustainability': [
      {
        loc: 'https://www.rainbowpolypack.com/assets/optimized/rpet-recycling.webp',
        title: 'Food-grade rPET recycling process for recycled PET bottle preforms in India',
      },
    ],
  };

  const lastmodDefault = '2026-12-26';
  const urls = SEO_ROUTES.map((route) => {
    const imgs = [];
    if (route.productSchema?.image) {
      imgs.push({
        loc: route.productSchema.image,
        title: route.productSchema.name,
      });
    } else if (route.article?.image) {
      imgs.push({
        loc: route.article.image,
        title: route.article.imageTitle || route.article.headline,
      });
    }
    if (extraImages[route.path]) {
      for (const extra of extraImages[route.path]) {
        if (!imgs.some((i) => i.loc === extra.loc)) imgs.push(extra);
      }
    }
    const imageXml = imgs
      .map(
        (img) =>
          `\n    <image:image>\n      <image:loc>${escapeHtml(img.loc)}</image:loc>\n      <image:title>${escapeHtml(img.title)}</image:title>\n    </image:image>`,
      )
      .join('');
    const lastmod =
      route.path === '/privacy' || route.path === '/terms' ? '2026-12-21' : lastmodDefault;
    return `  <url>\n    <loc>${escapeHtml(route.canonical)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>${imageXml}\n  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), xml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
  console.log(`[sitemap] Wrote ${SEO_ROUTES.length} routes with image sitemap entries.`);
}

/**
 * Removes unreferenced legacy/raw media from dist/assets/ only (originals in
 * public/assets/ remain untouched) so deployments stay lean and fast.
 */
function pruneUnusedDistAssets() {
  const distAssetsDir = path.join(distDir, 'assets');
  const keepPaths = new Set([
    path.join(distAssetsDir, 'mobile-bg.mp4'),
    path.join(distAssetsDir, 'frames', 'preform_mould_frames_1080p_webp', 'fram00001.webp'),
  ]);
  const keepDirs = new Set([path.join(distAssetsDir, 'optimized')]);
  const pruneOptimized = new Set(['logo-full.png']);

  let removedBytes = 0;
  let removedCount = 0;

  for (const name of pruneOptimized) {
    const p = path.join(distAssetsDir, 'optimized', name);
    if (fs.existsSync(p)) {
      removedBytes += fs.statSync(p).size;
      fs.unlinkSync(p);
      removedCount += 1;
    }
  }

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (keepDirs.has(full)) continue;
        walk(full);
        if (fs.readdirSync(full).length === 0) fs.rmdirSync(full);
        continue;
      }
      // Always keep Vite build chunks (top-level .js / .css files in dist/assets/)
      if (dir === distAssetsDir && (entry.name.endsWith('.js') || entry.name.endsWith('.css'))) {
        continue;
      }
      if (keepPaths.has(full)) continue;
      removedBytes += fs.statSync(full).size;
      fs.unlinkSync(full);
      removedCount += 1;
    }
  }

  walk(distAssetsDir);
  const savedMB = (removedBytes / (1024 * 1024)).toFixed(2);
  console.log(`[prune] Removed ${removedCount} unreferenced files (${savedMB} MB) from dist/assets/`);
}

main();
