# Souq Al Arqam — Website Package

A static, front-end-only prototype for a Jordanian license plate & mobile number marketplace.

## Structure

```
index.html      — Homepage (category names only, no listing data)
plates.html     — Dedicated License Plates listing page
numbers.html    — Dedicated Mobile Numbers listing page
style.css       — All shared styling
script.js       — All shared logic (translations, modals, listings, forms)
images/
  favicon.svg   — Brand mark used as the site favicon
```

## How to run it

No build step or server required — just keep all files in this same folder
and open `index.html` in a browser. All internal links are relative, so the
folder must stay together (don't rename or move individual files without
updating the references in the HTML).

## What this is

- A static prototype: no backend, no database, no real accounts or payments.
- Data (sample + anything you submit through the upload forms) lives only in
  browser memory for the current page — it resets on refresh.
- Fully bilingual: English and Arabic, with a language toggle in the header
  that also flips the layout to right-to-left.

## Known limitations

- The wishlist heart, theme toggle, and mobile hamburger menu icons in the
  header are decorative only.
- Language choice is passed between pages via a `?lang=ar` URL parameter,
  not persisted storage — it survives normal in-site navigation but resets
  if a URL is opened directly.

## Accounts (demo)
Register: username, first name, last name, phone, password. Login: username + password. Usernames are unique (case-insensitive). Accounts are stored in the browser (localStorage) with salted SHA-256 password hashes. This is a front-end demo only; a real backend is needed for production.

## Database (Supabase)
Accounts and listings are stored in Supabase. One-time setup:
1. Supabase -> SQL Editor -> paste and run `supabase-setup.sql`.
2. Authentication -> Providers -> Email -> turn OFF "Confirm email".
Login is by email or phone number only (a server function finds the email that belongs to the phone).

## Admin panel, security & anti-spam

1. Run `supabase-admin-security.sql` once in Supabase > SQL Editor.
2. Make yourself admin (replace the username):
   `insert into public.xp_admins (user_id) select id from public.xp_profiles where lower(username)=lower('YOUR_USERNAME') on conflict do nothing;`
3. Log in on the site → user menu → **Admin panel** (`admin.html`). Review/hide/delete ads, activate or reject featured requests, ban/unban users, change limits.

What it enforces (server side, in the database):
- Nobody can edit prices / featured status / hidden flag from the browser; only through controlled functions.
- Banned users cannot post; their ads are hidden; login is blocked.
- Daily ad limit + burst limit per user, promo-code brute-force limit, report auto-hide (default 5 reports).
- Seller phone only for logged-in visitors (toggle in Settings), max 40 phone views/hour per user.
- Honeypot + minimum-fill-time on registration. Optional Cloudflare Turnstile: put the site key in `TURNSTILE_SITE_KEY` (script.js) and enable CAPTCHA in Supabase > Authentication > Attack Protection.
- Also in Supabase > Authentication: turn off "Confirm email", keep Rate Limits on, set minimum password length 8.

## Scaling notes
- The listings feed (`xp_listings_feed`) loads every listing on page open. Fine up to ~2,000-3,000 listings; beyond that add pagination (50 per page).
- Free Supabase limits (approx.): 500 MB database, 5 GB egress/month, ~50k monthly active users, project pauses after ~1 week of inactivity.
- `.github/workflows/keepalive.yml` pings the database every 2 days and opens a GitHub issue ("Scaling reminder") once the site reaches 2,000 listings.
- Next step when traffic grows: Supabase Pro (~$25/mo).

## Crawlable listing pages (SEO)

`tools/gen-listings.mjs` runs every 6 hours (`.github/workflows/sitemap.yml`, or run it by hand from the Actions tab). From the public feed it writes:

- `listings/<id>.html`: one static page per active ad (title, description, canonical, a 1200x630 picture in `listings/img/` (rendered with Playwright; used as og:image and Product image), Product JSON-LD only when the ad has a price and a picture, and a visible summary), built from `listing.html`. Pages of sold or removed ads are deleted.
- The `STATIC-LISTINGS` block in `plates.html`, `numbers.html` and `bundles.html`: plain links to every active ad.
- `sitemap.xml`.

Do not edit those files or that block by hand; change `listing.html` or the tool instead. The mobile app build strips the block.

## Evergreen landing pages (SEO)

`numbers-zain.html`, `numbers-orange.html`, `numbers-umniah.html` and `plates-1-digit.html` … `plates-5-digits.html` target searches that do not depend on any one ad ("ارقام زين مميزة", "نمر رباعية" …). Their copy lives in `tools/landing-pages.mjs`; after editing it, or after changing `numbers.html` / `plates.html`, run:

    node tools/gen-landing.mjs && node tools/gen-guides.mjs && node tools/prerender-ar.js

That rebuilds the pages from `numbers.html` / `plates.html`, their translations (the `LANDING-I18N` block in `script.js`), the "browse by" links (`LP-CHIPS`) and the footer links (`LP-FOOTER`). Each page opens with its filter set (`window.PRESET_SEARCH`), and `gen-listings.mjs` fills its ad list and adds it to the sitemap.

## Guides (SEO)

`guides.html` and the `guide-*.html` articles are built from `tools/guides.mjs` (Arabic only) with:

    node tools/gen-landing.mjs && node tools/gen-guides.mjs && node tools/prerender-ar.js

It also maintains the links to the guides: the header "More" menu (`GUIDES-NAV`), the home page cards (`GUIDES-HOME`) and the line under the questions on the category and landing pages (`GUIDES-LINK`). Run it after `gen-landing.mjs`, which rebuilds the landing pages without that line.

Keep the rule written at the top of `tools/guides.mjs`: no official procedure, fee or price is stated as fact unless it has been checked. Update `GUIDES_UPDATED` when the text changes.
