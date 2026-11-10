# HY Tech Media Hub — website (Next.js 15 · Tailwind 4 · Vercel)

A rebuild of https://hytechmediahub.com: same sections, copy, brand colours and portfolio, ready to deploy on Vercel.

- **Pages:** `/` (Hero · Clients · Services · Work · Why HY Tech · Team · CTA) and `/contact`
- **API routes:** `/api/contact` (sends enquiries by email via Resend), `/api/thumb` (Instagram thumbnails for the Work grid)
- **SEO:** metadata, Open Graph, JSON-LD (`MarketingAgency`), `sitemap.xml`, `robots.txt`
- **All copy / clients / team / portfolio links live in `lib/site.ts`** — edit that one file to update the site.

## 1 · Get the images (one-time)

The brand images (logo, client logos, team photos, service photos) are not in this zip. On your own computer:

```bash
npm install
npm run assets      # downloads the 26 images from hytechmediahub.com into public/assets
```

Commit `public/assets` afterwards. (Until you do, set `NEXT_PUBLIC_ASSET_BASE=https://hytechmediahub.com` to load them from the live site — remove it before you move the domain.)

## 2 · Run locally

```bash
npm run dev         # http://localhost:3000
npm run build && npm start
```

## 3 · Deploy on Vercel

1. Push this folder to a GitHub repo.
2. vercel.com → **Add New → Project** → import the repo (Framework: Next.js is auto-detected, no settings needed).
3. Add environment variables (Project → Settings → Environment Variables), see `.env.example`:
   - `RESEND_API_KEY` — from https://resend.com
   - `CONTACT_FROM_EMAIL` — e.g. `HY Tech Website <website@hytechmediahub.com>` (domain must be verified in Resend)
   - `CONTACT_TO_EMAIL` — defaults to `info@hytechmediahub.com`
4. Deploy, test the contact form on the preview URL.
5. Project → Settings → **Domains** → add `hytechmediahub.com` and `www.hytechmediahub.com`, then update DNS as Vercel instructs.

## Notes

- **Contact form:** without the Resend variables the form shows a friendly "temporarily unavailable" message with your email/WhatsApp as fallback.
- **Instagram thumbnails:** `/api/thumb` reads each reel's public Open Graph image. Instagram sometimes blocks server IPs; when that happens the card keeps its coloured gradient (nothing breaks). For guaranteed thumbnails, save images to `public/thumbs/` and point `thumb` in `lib/site.ts` at them.
- **"About" nav link** scrolls to the "Why HY Tech" section (the live site has no separate About section).
- **Adding a portfolio piece:** add `igReel("Title", "<shortcode>")`, `igPost(...)` or `yt("Title", "<videoId>", "<url>")` to a category in `lib/site.ts`.
# Rebuild trigger
