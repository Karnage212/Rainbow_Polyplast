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
import { NECK_PAGES, PRODUCT_GROUPS, SITE_COPY } from '../src/data/content.js';
import { GUIDE_PAGES } from '../src/data/guides.js';
import {
  TROUBLESHOOTING_CONTENT,
  TROUBLESHOOTING_ROUTE,
} from '../src/data/troubleshooting.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

const GBP_URL = 'https://share.google/04f4z2t1hMWEV6C8B';
const FACTORY_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Dharti+Apollo+Industrial+Park+Chhatral+Kalol+Gandhinagar+Gujarat+382729';
const HQ_MAPS_URL = 'https://maps.google.com/?q=Salister+Bodakdev+Ahmedabad';

const GUIDE_NAV_LINKS = [
  { label: 'Edible Oil Preforms Guide', path: '/edible-oil-pet-preforms' },
  { label: 'rPET & EPR Guide', path: '/rpet-preforms-india' },
  { label: 'Preform Weight & Neck Guide', path: '/pet-preform-weight-guide' },
  { label: 'Troubleshooting', path: TROUBLESHOOTING_ROUTE },
];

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

function renderTable(headers, rows) {
  const ths = headers
    .map(
      (h) =>
        `<th style="text-align:left;padding:10px 12px;border-bottom:2px solid #cbd5e1;font-size:13px;text-transform:uppercase;color:#334155;">${escapeHtml(h)}</th>`,
    )
    .join('');
  const trs = rows
    .map(
      (row) =>
        `<tr>${row
          .map(
            (cell, idx) =>
              `<td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;color:#1e293b;${idx === 0 ? 'font-weight:700;' : ''}">${escapeHtml(cell)}</td>`,
          )
          .join('')}</tr>`,
    )
    .join('');
  return `<div style="overflow-x:auto;margin:20px 0;"><table style="width:100%;border-collapse:collapse;font-size:15px;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

function renderFaqsHtml(faqs, heading = 'Frequently Asked Questions') {
  if (!faqs || faqs.length === 0) return '';
  const items = faqs
    .map(
      (item) =>
        `<div style="border-top:1px solid #e2e8f0;padding:14px 0;"><h3 style="font-size:17px;margin:0 0 6px;color:#0B0B0C;">${escapeHtml(item.q || item.question)}</h3><p style="font-size:15px;line-height:1.65;margin:0;color:#334155;">${escapeHtml(item.a || item.answer)}</p></div>`,
    )
    .join('');
  return `<section style="margin-top:32px;"><h2 style="font-size:22px;margin:0 0 10px;">${escapeHtml(heading)}</h2>${items}</section>`;
}

function renderRelatedLinksHtml(links, heading = 'Related Pages') {
  if (!links || links.length === 0) return '';
  const items = links
    .map(
      (l) =>
        `<li style="margin-bottom:8px;"><a href="${escapeHtml(l.path)}" style="color:#039544;text-decoration:underline;font-weight:600;">${escapeHtml(l.label)}</a>${l.note || l.description ? `: ${escapeHtml(l.note || l.description)}` : ''}</li>`,
    )
    .join('');
  return `<section style="margin-top:28px;"><h2 style="font-size:20px;margin:0 0 10px;">${escapeHtml(heading)}</h2><ul style="line-height:1.7;padding-left:20px;margin:0;">${items}</ul></section>`;
}

function renderSectionsHtml(sections) {
  if (!sections || sections.length === 0) return '';
  return sections
    .map(
      (sec) =>
        `<section style="margin-top:26px;"><h2 style="font-size:22px;margin:0 0 10px;color:#0B0B0C;">${escapeHtml(sec.heading)}</h2>${sec.paragraphs
          .map(
            (p) =>
              `<p style="font-size:16px;line-height:1.7;margin:0 0 12px;color:#334155;">${escapeHtml(p)}</p>`,
          )
          .join('')}</section>`,
    )
    .join('');
}

function renderProductCatalogRows() {
  const rows = [];
  for (const group of PRODUCT_GROUPS) {
    for (const v of group.variants) {
      rows.push([group.name, `${v.weight}g`, v.usage, v.apps]);
    }
  }
  return renderTable(['Series', 'Weight', 'Bottle Usage', 'Applications'], rows);
}

function renderRouteBodyHtml(route) {
  const slug = route.path.replace(/^\/+/, '');
  const neck = NECK_PAGES[slug];
  const guide = GUIDE_PAGES[slug];

  if (neck) {
    const group = PRODUCT_GROUPS.find((g) => g.id === neck.groupId);
    const imgHtml = group
      ? `<img src="${escapeHtml(group.image)}" alt="${escapeHtml(neck.imageAlt)}" width="${group.imgWidth}" height="${group.imgHeight}" loading="eager" style="max-width:460px;width:100%;height:auto;border-radius:12px;margin:16px 0;" />`
      : '';
    const variantRows = group
      ? group.variants.map((v) => [`${v.weight}g`, group.shortName, v.usage, v.apps])
      : [];
    const specsDl = neck.specs
      .map(
        (s) =>
          `<li style="margin-bottom:6px;"><strong>${escapeHtml(s.label)}:</strong> ${escapeHtml(s.value)}</li>`,
      )
      .join('');

    return `${imgHtml}
      <p style="font-size:17px;line-height:1.65;margin:0 0 18px;color:#334155;">${escapeHtml(neck.lead)}</p>
      <section style="margin-top:24px;">
        <h2 style="font-size:22px;margin:0 0 10px;">Available Weights</h2>
        ${renderTable(['Weight', 'Neck Finish', 'Bottle Usage', 'Applications'], variantRows)}
      </section>
      <section style="margin-top:24px;">
        <h2 style="font-size:20px;margin:0 0 10px;">Technical Specifications</h2>
        <ul style="line-height:1.7;padding-left:20px;margin:0;color:#1e293b;">${specsDl}</ul>
      </section>
      ${renderSectionsHtml(neck.sections)}
      <section style="margin-top:28px;padding:18px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
        <h2 style="font-size:20px;margin:0 0 8px;">${escapeHtml(neck.ctaHeading)}</h2>
        <p style="font-size:15px;line-height:1.6;margin:0 0 10px;color:#334155;">${escapeHtml(neck.ctaBody)}</p>
        <a href="/enquiry" style="color:#039544;font-weight:700;text-decoration:underline;">Request a Quote or Sample Box</a>
      </section>
      ${renderFaqsHtml(neck.faqs)}
      ${renderRelatedLinksHtml(neck.relatedLinks)}`;
  }

  if (guide) {
    const imgHtml = `<img src="${escapeHtml(guide.image)}" alt="${escapeHtml(guide.imageAlt)}" width="${guide.imageWidth}" height="${guide.imageHeight}" loading="eager" style="max-width:480px;width:100%;height:auto;border-radius:12px;margin:16px 0;" />`;
    const refsHtml =
      guide.references && guide.references.length > 0
        ? `<section style="margin-top:26px;padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;"><h2 style="font-size:18px;margin:0 0 8px;">Official References</h2><ul style="line-height:1.7;padding-left:20px;margin:0;color:#1e293b;">${guide.references
            .map(
              (r) =>
                `<li><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" style="color:#039544;text-decoration:underline;font-weight:700;">${escapeHtml(r.label)}</a>${r.note ? `: ${escapeHtml(r.note)}` : ''}</li>`,
            )
            .join('')}</ul></section>`
        : '';
    const bylineHtml =
      guide.slug !== 'rpet-preforms-india'
        ? `<p style="font-size:13px;color:#475569;margin:0 0 10px;">Last updated: ${escapeHtml(guide.lastUpdated || 'December 26, 2026')} | Reviewed by Rainbow Polypack Technical Team</p>`
        : '';
    return `${bylineHtml}
      ${imgHtml}
      <p class="direct-answer-summary" style="font-size:17px;line-height:1.65;margin:0 0 18px;color:#334155;">${escapeHtml(guide.lead)}</p>
      <section style="margin-top:24px;">
        <h2 style="font-size:22px;margin:0 0 10px;">${escapeHtml(guide.tableHeading)}</h2>
        ${renderTable(guide.tableHeaders, guide.tableRows)}
      </section>
      ${renderSectionsHtml(guide.sections)}
      ${refsHtml}
      <section style="margin-top:28px;padding:18px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
        <h2 style="font-size:20px;margin:0 0 8px;">${escapeHtml(guide.ctaHeading)}</h2>
        <p style="font-size:15px;line-height:1.6;margin:0 0 10px;color:#334155;">${escapeHtml(guide.ctaBody)}</p>
        <a href="/enquiry" style="color:#039544;font-weight:700;text-decoration:underline;">Enquire Now</a>
      </section>
      ${renderFaqsHtml(guide.faqs)}
      ${renderRelatedLinksHtml(guide.relatedLinks)}`;
  }

  if (route.path === TROUBLESHOOTING_ROUTE) {
    const tc = TROUBLESHOOTING_CONTENT;
    const rows = tc.defects.map((d) => [
      d.number,
      `${d.defect} (${d.category})`,
      d.rootCauses,
      d.correctiveActions,
      d.qualityCheck,
    ]);
    return `<p style="font-size:16px;line-height:1.65;margin:0 0 12px;color:#334155;">${escapeHtml(tc.subtitle)}</p>
      <p class="direct-answer-summary" style="font-size:15px;line-height:1.65;margin:0 0 18px;color:#1e293b;">${escapeHtml(tc.summary)}</p>
      <section style="margin-top:20px;">
        <h2 style="font-size:20px;margin:0 0 10px;">Common blowing defects and fixes</h2>
        ${renderTable(
          ['#', 'Defect', 'Why it happens', 'How to fix it', 'Preform check'],
          rows,
        )}
      </section>
      ${renderFaqsHtml(tc.faqs, 'Common questions')}`;
  }

  if (route.path === '/') {
    return `<img src="/assets/optimized/pet-preform-hero.webp" alt="${escapeHtml(SITE_COPY.global.anatomy_img_alt)}" width="1400" height="781" loading="eager" style="max-width:480px;width:100%;height:auto;margin:12px 0;" />
      <p style="font-size:17px;line-height:1.65;margin:0 0 16px;color:#334155;">${escapeHtml(SITE_COPY.home.lead)}</p>
      <p style="font-size:15px;line-height:1.65;margin:0 0 16px;color:#334155;">${escapeHtml(SITE_COPY.global.trial_desc)}</p>
      <p style="margin:0 0 22px;"><a href="/enquiry" style="color:#039544;font-weight:700;text-decoration:underline;margin-right:16px;">Request a Technical Quote</a><a href="/ctc-29-21mm-preforms" style="color:#0B0B0C;font-weight:700;text-decoration:underline;">Explore CTC 29/21mm</a></p>
      <section style="margin-top:24px;">
        <h2 style="font-size:22px;margin:0 0 10px;">Our Core Portfolio</h2>
        ${renderProductCatalogRows()}
      </section>
      <section style="margin-top:26px;">
        <h2 style="font-size:22px;margin:0 0 10px;">${escapeHtml(SITE_COPY.home.gujaratSection.heading)}</h2>
        ${SITE_COPY.home.gujaratSection.paragraphs
          .map(
            (p) =>
              `<p style="font-size:16px;line-height:1.7;margin:0 0 12px;color:#334155;">${escapeHtml(p)}</p>`,
          )
          .join('')}
      </section>
      ${renderRelatedLinksHtml(
        [
          { path: '/ctc-29-21mm-preforms', label: 'CTC 29/21mm Oil Bottle PET Preforms', note: '15g, 22.5g, 24g, and 26g preforms with 48-hour trial samples.' },
          { path: '/26-22-short-neck-preforms', label: '26/22 Short Neck Water Bottle Preforms', note: '6.6g and 10.2g drinking water bottle preforms.' },
          { path: '/82mm-wide-mouth-preforms', label: '82mm Wide-Mouth PET Preforms', note: '60g wide-mouth preform; usage on request.' },
          { path: '/73mm-wide-mouth-preforms', label: '73mm Wide-Mouth PET Preforms', note: '26g, 29g, and 34g wide-mouth preforms; usage on request.' },
          { path: '/ctc-29-21mm-hdpe-caps', label: 'CTC 29/21mm HDPE Oil Bottle Caps', note: '3.2g matching closures for edible oil and liquid bottles.' },
        ],
        'Product Series',
      )}
      ${renderRelatedLinksHtml(
        GUIDE_NAV_LINKS.map((g) => ({ path: g.path, label: g.label })),
        'Technical Guides',
      )}
      ${renderFaqsHtml(SITE_COPY.home.faqs)}`;
  }

  if (route.path === '/products') {
    const cards = SITE_COPY.products.categoryLinks
      .map(
        (c) =>
          `<li style="margin-bottom:8px;"><a href="${escapeHtml(c.path)}" style="color:#039544;text-decoration:underline;font-weight:700;">${escapeHtml(c.label)}</a>: ${escapeHtml(c.description)}</li>`,
      )
      .join('');
    return `<img src="/assets/optimized/ctc-neck-image.webp" alt="Clear virgin CTC 29/21mm PET preforms by Rainbow Polypack" width="1200" height="896" loading="eager" style="max-width:440px;width:100%;height:auto;border-radius:12px;margin:14px 0;" />
      <p style="font-size:17px;line-height:1.65;margin:0 0 14px;color:#334155;">${escapeHtml(SITE_COPY.products.lead)}</p>
      <p style="font-size:16px;line-height:1.65;margin:0 0 18px;color:#334155;">${escapeHtml(SITE_COPY.products.intro)}</p>
      <section style="margin-top:22px;"><h2 style="font-size:20px;margin:0 0 10px;">Browse by Neck Finish</h2><ul style="line-height:1.7;padding-left:20px;margin:0;">${cards}</ul></section>
      <section style="margin-top:26px;"><h2 style="font-size:22px;margin:0 0 10px;">All Products Table</h2>${renderProductCatalogRows()}</section>
      ${renderFaqsHtml(SITE_COPY.products.faqs, 'PET Preform Buyer FAQs')}
      ${renderRelatedLinksHtml(
        GUIDE_NAV_LINKS.map((g) => ({ path: g.path, label: g.label })),
        'Technical Guides',
      )}`;
  }

  if (route.path === '/about') {
    return `<img src="/assets/optimized/logo-full.webp" alt="Rainbow Polypack Logo" width="1000" height="279" loading="eager" style="max-width:340px;width:100%;height:auto;margin:14px 0;" />
      <p style="font-size:17px;line-height:1.65;margin:0 0 14px;color:#334155;">${escapeHtml(SITE_COPY.global.about_desc_1)}</p>
      <p style="font-size:16px;line-height:1.7;margin:0 0 16px;color:#334155;">${escapeHtml(SITE_COPY.global.about_desc_2)}</p>
      <section style="margin-top:22px;"><h2 style="font-size:20px;margin:0 0 10px;">Locations</h2><ul style="line-height:1.8;padding-left:20px;margin:0;color:#1e293b;"><li><strong>Manufacturing Unit:</strong> ${escapeHtml(COMPANY_INFO.factory.full)}</li><li><strong>Head Office:</strong> ${escapeHtml(COMPANY_INFO.headOffice.full)}</li><li><strong>Phone / WhatsApp:</strong> <a href="tel:+918735817667" style="color:#039544;">${escapeHtml(COMPANY_INFO.telephone)}</a></li><li><strong>Email:</strong> <a href="mailto:${escapeHtml(COMPANY_INFO.email)}" style="color:#039544;">${escapeHtml(COMPANY_INFO.email)}</a></li></ul></section>
      ${renderRelatedLinksHtml(
        [
          { path: '/ctc-29-21mm-preforms', label: 'CTC 29/21mm Oil Bottle PET Preforms' },
          { path: '/manufacturing', label: 'Manufacturing & Quality Checks' },
          { path: '/sustainability', label: 'Sustainability & rPET Readiness' },
          { path: '/enquiry', label: 'Request a Quote or Trial Sample Box' },
        ],
        'Explore Further',
      )}`;
  }

  if (route.path === '/manufacturing') {
    return `<p style="font-size:13px;color:#475569;margin:0 0 10px;">Last updated: December 29, 2026 | Reviewed by Rainbow Polypack Technical Team</p>
      <img src="/assets/optimized/pet-preform-hero.webp" alt="Precision PET preform core geometry" width="1400" height="781" loading="eager" style="max-width:440px;width:100%;height:auto;margin:14px 0;" />
      <p style="font-size:17px;line-height:1.65;margin:0 0 18px;color:#334155;">${escapeHtml(SITE_COPY.manufacturing.lead)}</p>
      <section style="margin-top:22px;">
        <h2 style="font-size:22px;margin:0 0 10px;">Production Stages</h2>
        <h3 style="font-size:18px;margin:14px 0 6px;">1. Injection Moulding on 100% Hot Runner Moulds</h3>
        <p style="font-size:16px;line-height:1.65;margin:0 0 10px;color:#334155;">Molten virgin PET flows directly through heated runner channels into each cavity, eliminating solid runner scrap and keeping gate finishes clean.</p>
        <h3 style="font-size:18px;margin:14px 0 6px;">2. Quality Checks Before Packing</h3>
        <p style="font-size:16px;line-height:1.65;margin:0 0 10px;color:#334155;">Production batches undergo polariscope inspection, wall-thickness checks, and routine visual checks for clarity and consistent preform geometry.</p>
        <h3 style="font-size:18px;margin:14px 0 6px;">3. Ready for High-Speed Stretch Blow Moulding (ISBM)</h3>
        <p style="font-size:16px;line-height:1.65;margin:0 0 10px;color:#334155;">Consistent material distribution supports uniform reheating and predictable cycle times across commercial bottling lines.</p>
      </section>
      ${renderFaqsHtml(SITE_COPY.manufacturing.faqs, 'Manufacturing & Quality FAQs')}
      ${renderRelatedLinksHtml(
        [
          { path: '/ctc-29-21mm-preforms', label: 'CTC 29/21mm Oil Bottle PET Preforms' },
          { path: '/pet-preform-blow-molding-troubleshooting', label: 'Blow Molding Troubleshooting Guide' },
          { path: '/edible-oil-pet-preforms', label: 'Edible Oil PET Preforms Guide' },
          { path: '/pet-preform-weight-guide', label: 'PET Preform Weight & Neck Size Guide' },
          { path: '/products', label: 'All Products' },
        ],
        'Related Pages',
      )}`;
  }

  if (route.path === '/sustainability') {
    return `<img src="/assets/optimized/rpet-recycling.webp" alt="Food-grade rPET recycling process for recycled PET bottle preforms in India" width="1376" height="768" loading="eager" style="max-width:460px;width:100%;height:auto;border-radius:12px;margin:14px 0;" />
      <p style="font-size:17px;line-height:1.65;margin:0 0 16px;color:#334155;">${escapeHtml(SITE_COPY.sustainability.lead)}</p>
      <section style="margin-top:22px;">
        <h2 style="font-size:22px;margin:0 0 10px;">India's Phased Recycled-Content Mandate</h2>
        <p style="font-size:16px;line-height:1.7;margin:0 0 12px;color:#334155;">Under the Plastic Waste Management (Amendment) Rules, rigid plastic packaging carries phased recycled-content obligations beginning around 30% in FY 2025-26 and stepping toward 60% by FY 2028-29. Always verify exact current thresholds with MoEFCC, CPCB, FSSAI, and your compliance team.</p>
        <h2 style="font-size:22px;margin:20px 0 10px;">Our Position on rPET</h2>
        <p style="font-size:16px;line-height:1.7;margin:0 0 12px;color:#334155;">Our standing catalog runs on 100% virgin PET for consistent clarity and supply stability. Made-to-order food-grade rPET blends can be scheduled upfront based on recycled resin availability, MOQ, and lead time.</p>
      </section>
      ${renderFaqsHtml(SITE_COPY.sustainability.faqs, 'rPET & EPR FAQs')}
      ${renderRelatedLinksHtml(
        [
          { path: '/rpet-preforms-india', label: 'rPET Preforms & India EPR Guide' },
          { path: '/ctc-29-21mm-preforms', label: 'CTC 29/21mm Oil Bottle Preforms' },
          { path: '/26-22-short-neck-preforms', label: '26/22 Water Bottle Preforms' },
          { path: '/products', label: 'All Products' },
        ],
        'Related Pages',
      )}`;
  }

  const specsHtml =
    route.specs && route.specs.length > 0
      ? `<ul style="line-height:1.7;padding-left:20px;margin:20px 0;color:#1e293b;">${route.specs
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('')}</ul>`
      : '';
  return `<p style="font-size:17px;line-height:1.65;margin:0 0 16px;color:#334155;">${escapeHtml(route.fallbackSummary)}</p>${specsHtml}${renderRelatedLinksHtml(
    GUIDE_NAV_LINKS.map((g) => ({ path: g.path, label: g.label })),
    'Technical Guides',
  )}`;
}

function renderFallbackHtml(route) {
  const navLinks = PRERENDER_NAV_LINKS.map(
    (link) =>
      `<a href="${escapeHtml(link.path)}" style="color:#0B0B0C;text-decoration:underline;margin-right:16px;">${escapeHtml(link.label)}</a>`,
  ).join('');

  const guideLinks = GUIDE_NAV_LINKS.map(
    (link) =>
      `<a href="${escapeHtml(link.path)}" style="color:#039544;text-decoration:underline;margin-right:16px;">${escapeHtml(link.label)}</a>`,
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

  return `<div style="font-family:'DM Sans',sans-serif;background:#FFFFFF;color:#0B0B0C;max-width:960px;margin:0 auto;padding:24px;">
      <header style="border-bottom:1px solid #e2e8f0;padding-bottom:16px;margin-bottom:24px;">
        <p style="font-weight:800;font-size:18px;margin:0 0 10px;">Rainbow Polypack</p>
        <nav aria-label="Primary navigation">${navLinks}</nav>
      </header>
      <main id="main-content">
        ${breadcrumbHtml}
        <h1 style="font-size:32px;line-height:1.2;margin:0 0 16px;">${escapeHtml(route.h1)}</h1>
        ${renderRouteBodyHtml(route)}
      </main>
      <footer style="border-top:1px solid #e2e8f0;margin-top:40px;padding-top:20px;font-size:14px;line-height:1.7;color:#475569;">
        <p style="margin:0 0 6px;"><strong>Factory:</strong> <a href="${FACTORY_MAPS_URL}" rel="noopener noreferrer" style="color:#0B0B0C;text-decoration:underline;">${escapeHtml(COMPANY_INFO.factory.full)}</a></p>
        <p style="margin:0 0 6px;"><strong>Head Office:</strong> <a href="${HQ_MAPS_URL}" rel="noopener noreferrer" style="color:#0B0B0C;text-decoration:underline;">${escapeHtml(COMPANY_INFO.headOffice.full)}</a></p>
        <p style="margin:0 0 6px;"><strong>Phone:</strong> <a href="tel:+918735817667" style="color:#0B0B0C;">${escapeHtml(COMPANY_INFO.telephone)}</a> | <strong>Email:</strong> <a href="mailto:${escapeHtml(COMPANY_INFO.email)}" style="color:#0B0B0C;">${escapeHtml(COMPANY_INFO.email)}</a> | <a href="${GBP_URL}" rel="noopener noreferrer" style="color:#039544;text-decoration:underline;">Google Business Profile</a></p>
        <p style="margin:10px 0 6px;"><strong>Guides:</strong> ${guideLinks}</p>
        <p style="margin:8px 0 0;"><a href="/privacy" style="color:#475569;text-decoration:underline;margin-right:16px;">Privacy Policy</a><a href="/terms" style="color:#475569;text-decoration:underline;">Terms of Service</a></p>
      </footer>
    </div>`;
}

function buildRouteHtml(template, route) {
  const escapedTitle = escapeHtml(route.title);
  const escapedDesc = escapeHtml(route.description);
  const escapedUrl = escapeHtml(route.canonical);
  const ogImage = escapeHtml(OG_IMAGE);
  const jsonLd = JSON.stringify(buildGraphForRoute(route), null, 2).replace(
    /<\/script/gi,
    '<\\/script',
  );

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

function writeNotFoundPage(template) {
  let out = template;
  out = replaceOrThrow(
    out,
    /<title>[\s\S]*?<\/title>/i,
    '<title>Page Not Found | Rainbow Polypack</title>',
    '404 <title>',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="description" content="The page you requested could not be found on rainbowpolypack.com.">',
    '404 description',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="robots" content="noindex, follow">',
    '404 robots',
  );
  out = replaceOrThrow(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i,
    '',
    '404 canonical removal',
  );
  out = replaceOrThrow(
    out,
    /<link\s+rel="preload"\s+as="image"\s+href="[^"]*"\s*\/?>\s*/i,
    '',
    '404 image preload removal',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>\s*/i,
    '',
    '404 og:url removal',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    '<meta property="og:title" content="Page Not Found | Rainbow Polypack">',
    '404 og:title',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    '<meta property="og:description" content="The page you requested could not be found on rainbowpolypack.com.">',
    '404 og:description',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+(?:name|property)="twitter:url"\s+content="[^"]*"\s*\/?>\s*/i,
    '',
    '404 twitter:url removal',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+(?:name|property)="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="twitter:title" content="Page Not Found | Rainbow Polypack">',
    '404 twitter:title',
  );
  out = replaceOrThrow(
    out,
    /<meta\s+(?:name|property)="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="twitter:description" content="The page you requested could not be found on rainbowpolypack.com.">',
    '404 twitter:description',
  );
  out = replaceOrThrow(
    out,
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/i,
    '',
    '404 json-ld removal',
  );
  out = replaceOrThrow(
    out,
    /<div\s+id="root">[\s\S]*?<\/div>/i,
    `<div id="root"><div style="font-family:'DM Sans',sans-serif;max-width:720px;margin:80px auto;padding:24px;text-align:center;"><h1 style="font-size:48px;color:#039544;margin:0 0 12px;">404</h1><p style="font-size:20px;font-weight:700;margin:0 0 10px;">Page Not Found</p><p style="color:#475569;margin:0 0 24px;">The page you requested does not exist or has moved.</p><p><a href="/" style="color:#039544;text-decoration:underline;margin-right:16px;">Home</a><a href="/products" style="color:#039544;text-decoration:underline;margin-right:16px;">Products</a><a href="/ctc-29-21mm-preforms" style="color:#039544;text-decoration:underline;margin-right:16px;">CTC 29/21mm Preforms</a><a href="/enquiry" style="color:#039544;text-decoration:underline;">Enquiry</a></p></div></div>`,
    '404 root',
  );
  fs.writeFileSync(path.join(distDir, '404.html'), out, 'utf8');
  console.log('[prerender] Wrote dist/404.html (true HTTP 404 fallback)');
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

  writeNotFoundPage(template);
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

  const lastmodDefault = '2026-12-27';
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
    const updatedToday = new Set([
      '/',
      '/products',
      '/about',
      '/manufacturing',
      '/sustainability',
      '/ctc-29-21mm-preforms',
      '/edible-oil-pet-preforms',
      '/pet-preform-weight-guide',
      '/rpet-preforms-india',
      '/privacy',
      '/terms',
      TROUBLESHOOTING_ROUTE,
    ]);
    const lastmod = updatedToday.has(route.path) ? '2026-12-29' : lastmodDefault;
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
