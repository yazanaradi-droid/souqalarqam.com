// Builds the crawlable, static side of the listings from the public feed, in one pass:
//   1. listings/<id>.html   one page per active (not sold) public ad, made from listing.html, with its own
//                           title, description, canonical, social tags, Product JSON-LD and a visible summary.
//                           Pages of ads that were sold or removed are deleted, so they answer 404.
//   2. plates.html, numbers.html, bundles.html and the landing pages (tools/landing-pages.mjs): the block between <!-- STATIC-LISTINGS:START/END -->
//                           gets plain links to every active ad (crawlers see the ads without running JS).
//   3. sitemap.xml          the fixed pages + one URL per generated listing page.
// Read-only towards the database: it calls the same public feed with the same publishable key as the website.
// If the feed cannot be read, it exits with an error and changes nothing.
//
//   node tools/gen-listings.mjs                       -> reads the live feed
//   FEED_FILE=feed.json node tools/gen-listings.mjs   -> reads a saved JSON array instead (for testing)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { LANDING_PAGES, landingMatch } from './landing-pages.mjs';
import { GUIDES } from './guides.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://souqalarqam.com';
const OUT_DIR = 'listings';
const SB_URL = process.env.SB_URL || 'https://cjuxikvqdablznqhslpm.supabase.co';
const SB_KEY = process.env.SB_KEY || 'sb_publishable_Y39vuvjU2AfkmJyl0buCRQ_dRmIitly';
const MAX = 5000;                      // sitemap limit is 50,000; stay far below it
const STATIC = ['/', '/plates.html', '/numbers.html', '/bundles.html', '/plate-designer.html', ...LANDING_PAGES.map((p) => `/${p.slug}.html`), '/guides.html', ...GUIDES.map((g) => `/${g.slug}.html`)];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const rd = (f) => readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => writeFileSync(path.join(ROOT, f), s);
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function loadFeed() {
  if (process.env.FEED_FILE) return JSON.parse(readFileSync(process.env.FEED_FILE, 'utf8'));
  const r = await fetch(`${SB_URL}/rest/v1/rpc/xp_listings_feed`, {
    method: 'POST',
    headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
    body: '{}',
  });
  if (!r.ok) throw new Error('feed request failed: HTTP ' + r.status);
  return r.json();
}

// ---- the same wording the website uses (script.js: fmtMobile, carrierOf, applyListingSeo) ----
function fmtMobile(v) { const d = String(v || '').toUpperCase().replace(/[^0-9XYZ]/g, ''); return /^07[0-9XYZ]{8}$/.test(d) ? d.slice(0, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(6) : String(v || ''); }
function carrierOf(v) {
  const d = String(v || '').replace(/[^0-9]/g, '');
  const m = d.startsWith('962') ? '0' + d.slice(3) : (d.startsWith('7') && d.length === 9 ? '0' + d : d);
  return m.startsWith('077') ? 'orange' : m.startsWith('078') ? 'umniah' : (m.startsWith('079') || m.startsWith('0722')) ? 'zain' : '';
}
const CARRIER_AR = { zain: 'زين', orange: 'أورانج', umniah: 'أمنية' };
const label = (it) => it.type === 'plate' ? `${it.code} - ${it.number}` : fmtMobile(it.value);
function kindAr(it) {
  if (it.type === 'plate') return 'لوحة سيارة';
  const c = CARRIER_AR[carrierOf(it.value)];
  return c ? `رقم ${c} مميز` : 'رقم هاتف مميز';
}
const ownPrice = (it) => { const n = parseFloat(it.price); return !isNaN(n) && n > 0 ? n : 0; };
const priceAr = (n) => n.toLocaleString('en-US') + ' دينار أردني';

function plateHtml(code, number) {
  return '<div class="plate plate-lg" style="--fs:.205"><div class="plate-country"><span class="ar">الاردن</span><span class="en">JORDAN</span></div>' +
    `<div class="plate-digits"><span class="pw"><span class="pc">${esc(code)}</span><span class="pd">-</span><span class="pn">${esc(number)}</span></span></div>` +
    '<span class="plate-site">souqalarqam.com</span></div>';
}

// ---- 1. per-listing pages ----
function listingPage(tpl, it, bundleMates) {
  const url = `${BASE}/${OUT_DIR}/${it.id}.html`;
  const lab = label(it), kind = kindAr(it), p = it.pkg_id ? 0 : ownPrice(it);
  const title = `${kind} ${lab} للبيع في الأردن | سوق الأرقام`;
  const desc = `${kind} ${lab} للبيع${p ? ' بسعر ' + priceAr(p) : ''}. تواصل مباشرة مع البائع على سوق الأرقام.`;
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: `${kind} ${lab}`, description: desc, url,
    category: it.type === 'plate' ? 'Vehicle license plate' : 'Mobile phone number',
    brand: { '@type': 'Brand', name: 'سوق الأرقام' } };
  if (p) ld.offers = { '@type': 'Offer', priceCurrency: 'JOD', price: String(p), availability: 'https://schema.org/InStock', url };
  const crumbHref = it.pkg_id ? 'bundles.html' : (it.type === 'plate' ? 'plates.html' : 'numbers.html');
  const crumbText = it.pkg_id ? 'الباقات' : (it.type === 'plate' ? 'لوحات السيارات' : 'أرقام الهواتف');
  const visual = it.type === 'plate' ? plateHtml(it.code, it.number) : `<div class="detail-number" dir="ltr">${esc(lab)}</div>`;
  const mates = bundleMates.length > 1
    ? `<p>هذا الرقم جزء من باقة تضم ${bundleMates.length} ${it.type === 'plate' ? 'لوحات' : 'أرقام'}: ${bundleMates.map((m) => m.id === it.id ? `<bdi dir="ltr">${esc(label(m))}</bdi>` : `<a href="${OUT_DIR}/${m.id}.html"><bdi dir="ltr">${esc(label(m))}</bdi></a>`).join('، ')}.${it.pkg_price != null && Number(it.pkg_price) > 0 ? ' سعر الباقة ' + esc(priceAr(Number(it.pkg_price))) + '.' : ''}</p>`
    : '';
  const summary =
    `<div id="detailMsg" class="listing-static" style="display:block;">` +
    `<h1 class="detail-title">${esc(kind)} <bdi dir="ltr">${esc(lab)}</bdi> للبيع</h1>` +
    `<div class="detail-card"><div class="detail-visual">${visual}</div>` +
    (p ? `<div class="detail-price">${esc(priceAr(p))}</div>` : '') +
    `<p>${esc(kind)} <bdi dir="ltr">${esc(lab)}</bdi> معروض للبيع في الأردن على سوق الأرقام. سجّل الدخول لعرض بيانات التواصل مع البائع والتفاوض معه مباشرة بالاتصال أو واتساب.</p>` +
    mates +
    `<p>قبل الشراء: قابل البائع شخصياً، ولا تحوّل أي مبلغ مسبقاً، وتحقق من الملكية وإجراءات نقل الملكية لدى الجهة المختصة.</p>` +
    `<p><a href="${crumbHref}">تصفّح المزيد: ${crumbText}</a></p></div></div>`;

  let h = tpl;
  const rep = (re, val, what) => { if (!re.test(h)) throw new Error('listing.html template changed: ' + what + ' not found'); h = h.replace(re, val); };
  rep(/<meta charset="UTF-8">/, '<meta charset="UTF-8">\n<base href="/">', 'charset');
  rep(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`, 'title');
  rep(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`, 'description');
  rep(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">\n<meta property="og:url" content="${url}">\n<link rel="canonical" href="${url}">`, 'og:title');
  rep(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`, 'og:description');
  // Google requires offers/review/aggregateRating on Product, and an Offer needs a price: no price, no Product markup
  if (p) rep(/<\/head>/, `<script type="application/ld+json" id="listingLd">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n</head>`, '</head>');
  rep(/<div id="detailMsg"[^>]*>[^<]*<\/div>/, summary, 'detailMsg');
  rep(/<a id="detailCrumbType" href="[^"]*"><\/a>/, `<a id="detailCrumbType" href="${crumbHref}">${crumbText}</a>`, 'breadcrumb');
  rep(/<script>const PAGE_TYPE = 'listing';<\/script>/, `<script>window.LISTING_ID = ${JSON.stringify(it.id)};</script>\n<script>const PAGE_TYPE = 'listing';</script>`, 'PAGE_TYPE');
  return h;
}

// ---- 2. static link lists on the category pages ----
function linkItem(it) {
  const p = it.pkg_id ? 0 : ownPrice(it);
  return `<li><a href="${OUT_DIR}/${it.id}.html">${esc(kindAr(it))} <bdi dir="ltr">${esc(label(it))}</bdi></a>${p ? ` – ${esc(priceAr(p))}` : ''}</li>`;
}
function block(heading, itemsHtml, count) {
  return `<!-- STATIC-LISTINGS:START (generated by tools/gen-listings.mjs, do not edit by hand) -->\n` +
    `<section class="static-listings"><div class="wrap"><h2>${esc(heading)}</h2>` +
    (count ? `<ul>${itemsHtml}</ul>` : '<p>لا توجد إعلانات حالياً.</p>') +
    `</div></section>\n<!-- STATIC-LISTINGS:END -->`;
}
function putBlock(file, html) {
  let h = rd(file);
  const re = /<!-- STATIC-LISTINGS:START[\s\S]*?<!-- STATIC-LISTINGS:END -->/;
  if (re.test(h)) h = h.replace(re, html);
  else if (h.includes('<section class="seo-text">')) h = h.replace('<section class="seo-text">', html + '\n<section class="seo-text">');
  else throw new Error(file + ': no place for the static listings block');
  wr(file, h);
}

// ---- run ----
const feed = await loadFeed();
if (!Array.isArray(feed)) throw new Error('feed is not a list; refusing to change anything');

const seen = new Set(), ads = [];
for (const r of feed) {
  if (!r || !UUID.test(String(r.id || '')) || r.sold) continue;   // skip seed/demo ids and sold ads
  if (r.type !== 'plate' && !(r.value && String(r.value).trim())) continue;
  if (r.type === 'plate' && !(r.code && r.number)) continue;
  const id = String(r.id).toLowerCase();
  if (seen.has(id)) continue;
  seen.add(id);
  ads.push({ ...r, id });
  if (ads.length >= MAX) break;
}
const newest = (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0);
ads.sort(newest);

const tpl = rd('listing.html');
mkdirSync(path.join(ROOT, OUT_DIR), { recursive: true });
const byPkg = new Map();
for (const a of ads) if (a.pkg_id) { if (!byPkg.has(a.pkg_id)) byPkg.set(a.pkg_id, []); byPkg.get(a.pkg_id).push(a); }
for (const list of byPkg.values()) list.sort((a, b) => String(a.id).localeCompare(String(b.id)));
const keep = new Set();
for (const a of ads) {
  const f = `${a.id}.html`; keep.add(f);
  wr(path.join(OUT_DIR, f), listingPage(tpl, a, a.pkg_id ? byPkg.get(a.pkg_id) : []));
}
let removed = 0;
for (const f of readdirSync(path.join(ROOT, OUT_DIR))) {
  if (f.endsWith('.html') && !keep.has(f)) { unlinkSync(path.join(ROOT, OUT_DIR, f)); removed++; }
}

const plates = ads.filter((a) => a.type === 'plate' && !a.pkg_id);
const numbers = ads.filter((a) => a.type !== 'plate' && !a.pkg_id);
putBlock('plates.html', block('كل لوحات السيارات المعروضة للبيع', plates.map(linkItem).join(''), plates.length));
putBlock('numbers.html', block('كل أرقام الموبايل المعروضة للبيع', numbers.map(linkItem).join(''), numbers.length));
const bundleItems = [...byPkg.values()].map((m) => {
  const first = m[0], kind = first.type === 'plate' ? 'باقة لوحات' : 'باقة أرقام';
  const price = first.pkg_price != null && Number(first.pkg_price) > 0 ? ` – ${esc(priceAr(Number(first.pkg_price)))}` : '';
  return `<li><a href="${OUT_DIR}/${first.id}.html">${kind} (${m.length}): ${m.map((x) => `<bdi dir="ltr">${esc(label(x))}</bdi>`).join('، ')}</a>${price}</li>`;
});
for (const p of LANDING_PAGES) {   // evergreen pages (tools/landing-pages.mjs): only the ads that fit each one
  const m = ads.filter((a) => landingMatch(p, a));
  putBlock(`${p.slug}.html`, block(p.listTitle, m.map(linkItem).join(''), m.length));
}
putBlock('bundles.html', block('كل الباقات المعروضة للبيع', bundleItems.join(''), bundleItems.length));

const lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
for (const p of STATIC) lines.push(`  <url><loc>${BASE}${p}</loc></url>`);
for (const a of ads) {
  const d = new Date(a.updated_at || a.created_at || '');
  lines.push(`  <url><loc>${BASE}/${OUT_DIR}/${a.id}.html</loc>${isNaN(d) ? '' : `<lastmod>${d.toISOString().slice(0, 10)}</lastmod>`}</url>`);
}
lines.push('</urlset>', '');
wr('sitemap.xml', lines.join('\n'));

console.log(`listings: ${ads.length} pages written, ${removed} removed | plates ${plates.length}, numbers ${numbers.length}, bundles ${byPkg.size} | sitemap ${STATIC.length + ads.length} URLs`);
