#!/usr/bin/env node
// Builds guides.html and one page per guide in tools/guides.mjs, using plates.html for the header and footer.
// The guides are written in Arabic only; the article keeps lang="ar" dir="rtl" when the site is switched to English.
// Idempotent. Usage: node tools/gen-guides.mjs   (then node tools/prerender-ar.js)
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GUIDES, GUIDES_HUB, GUIDES_UPDATED } from './guides.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://souqalarqam.com';
const rd = (f) => readFileSync(path.join(ROOT, f), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dateAr = (d) => { const [y, m, dd] = d.split('-'); return `${+dd}/${+m}/${y}`; };

function swap(h, re, val, what, file) {
  if (!re.test(h)) throw new Error(`${file}: ${what} not found (plates.html changed?)`);
  return h.replace(re, val);
}

function page(g, file, inner, ld) {
  const url = `${BASE}/${file}`, title = esc(g.title), desc = esc(g.desc);
  let h = rd('plates.html');
  h = swap(h, /<title>[^<]*<\/title>/, `<title>${title}</title>`, 'title', file);
  h = swap(h, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${desc}">`, 'description', file);
  h = swap(h, /<meta property="og:type" content="[^"]*">/, `<meta property="og:type" content="${ld.some((x) => x['@type'] === 'Article') ? 'article' : 'website'}">`, 'og:type', file);
  h = swap(h, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title}">`, 'og:title', file);
  h = swap(h, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${desc}">`, 'og:description', file);
  h = swap(h, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`, 'og:url', file);
  h = swap(h, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`, 'canonical', file);
  h = swap(h, /<\/head>/, ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n') + '\n</head>', '</head>', file);
  h = swap(h, /<section class="page-hero">[\s\S]*?(?=<footer>)/, inner + '\n\n', 'page body', file);
  h = swap(h, /<script>const PAGE_TYPE = 'plate';<\/script>/, `<script>const PAGE_TYPE = 'guide';</script>`, 'PAGE_TYPE', file);
  writeFileSync(path.join(ROOT, file), h);
}
const crumbsLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
const crumbsHtml = (items) => `<div class="breadcrumb"><a href="./" onclick="navTo('./', event)" data-i18n="nav.home">الرئيسية</a>` +
  items.map(([t, href]) => ' / ' + (href ? `<a href="${href}">${esc(t)}</a>` : `<span>${esc(t)}</span>`)).join('') + '</div>';
const card = (g) => `<li><a href="${g.slug}.html"><b>${esc(g.h1)}</b><span>${esc(g.lead)}</span></a></li>`;

// hub
page(GUIDES_HUB, 'guides.html',
  `<main class="guide"><div class="wrap" lang="ar" dir="rtl">${crumbsHtml([[GUIDES_HUB.h1]])}` +
  `<h1>${esc(GUIDES_HUB.h1)}</h1><p class="guide-lead">${esc(GUIDES_HUB.lead)}</p><ul class="guide-list">${GUIDES.map(card).join('')}</ul></div></main>`,
  [crumbsLd([['الرئيسية', `${BASE}/`], [GUIDES_HUB.h1, `${BASE}/guides.html`]])]);

// articles
for (const g of GUIDES) {
  const file = `${g.slug}.html`, url = `${BASE}/${file}`;
  const others = GUIDES.filter((o) => o.slug !== g.slug);
  page(g, file,
    `<main class="guide"><div class="wrap"><article lang="ar" dir="rtl">${crumbsHtml([[GUIDES_HUB.h1, 'guides.html'], [g.h1]])}` +
    `<h1>${esc(g.h1)}</h1><p class="guide-lead">${esc(g.lead)}</p><p class="guide-date">آخر تحديث: <time datetime="${GUIDES_UPDATED}">${dateAr(GUIDES_UPDATED)}</time></p>` +
    g.body.trim() +
    `<aside class="guide-more"><h2>أدلة أخرى</h2><ul class="guide-list">${others.map(card).join('')}</ul></aside></article></div></main>`,
    [crumbsLd([['الرئيسية', `${BASE}/`], [GUIDES_HUB.h1, `${BASE}/guides.html`], [g.h1, url]]),
      { '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc, inLanguage: 'ar', mainEntityOfPage: url,
        datePublished: GUIDES_UPDATED, dateModified: GUIDES_UPDATED, image: `${BASE}/images/og-v3.png`,
        author: { '@type': 'Organization', name: 'سوق الأرقام', url: `${BASE}/` },
        publisher: { '@type': 'Organization', name: 'سوق الأرقام', url: `${BASE}/` } }]);
}
console.log(`guides: hub + ${GUIDES.length} articles`);
