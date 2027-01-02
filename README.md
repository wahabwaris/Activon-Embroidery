# Activon Embroidery – Website

**Your Design. Our Craft.** Next.js 15 + React 19 + Tailwind CSS + Framer Motion.

B2B site for a custom patch manufacturer: **3 product categories** (Embroidered,
Sublimation, Woven) and **3 backing options** (Iron-On, Sew-On, Velcro) that are offered on
every category – never shown as separate products.

## Run it locally (Windows, macOS or Linux)

1. Install **Node.js 20 or newer** from https://nodejs.org (LTS).
2. Unzip the project, open a terminal in the `activon-embroidery` folder and run:

```bash
npm install
```

3. Copy `.env.example` to `.env.local` (optional for a first look – the site runs without it).
4. Start the development server:

```bash
npm run dev
```

5. Open **http://localhost:3000** in your browser.

Production mode (faster, what visitors get): `npm run build` then `npm start`.

## Pages

| URL | Purpose |
|---|---|
| `/` | Home – background-video hero, about, products, production, backing, industries, why us, process, global, OEM, gallery, feedback, FAQ, CTA |
| `/products/` | All products + comparison table |
| `/embroidered-patches/` `/sublimation-patches/` `/woven-patches/` | Product pages with SEO content, shapes, borders, backing, applications, FAQ, built-in quote form (category preselected) |
| `/services/` | Services overview |
| `/custom-patch-manufacturing/` | Custom manufacturing |
| `/industries/` | Industries served + recommended patch/backing |
| `/global-presence/` | Ordering from abroad, export steps, international FAQ |
| `/oem-private-label/` | OEM & private label |
| `/gallery/` | Filterable gallery + lightbox |
| `/catalogue/` | 7-page product catalogue (A4) with Download PDF + Print buttons |
| `/contact-us/` | Email, WhatsApp, social, contact form |
| `/get-a-quote/` | Main quote form (`?product=woven` preselects a category) |
| `/admin/` | Inquiry dashboard (password protected) |

## Quote form

- Fields per the brief, incl. file upload (JPG, JPEG, PNG, PDF, AI, EPS, SVG – 4 MB max, because
  Vercel rejects larger requests; bigger JPG/PNG photos are resized in the browser). The contact form takes the
  same patch details as optional fields.
- Live summary with an outline of the chosen shape.
- Emails the inquiry (with attachment) to `INQUIRY_TO` and sends the customer a confirmation.
- Saves every inquiry to `data/inquiries.json` (+ `data/uploads/`) – view, filter, update status,
  download designs and export CSV at `/admin/`.
- Spam protection: honeypot field, minimum fill time, per-IP rate limit.

**Email setup (Gmail):** turn on 2-Step Verification for activonembroidery@gmail.com, create an
App Password, and put it in `SMTP_PASS`. **On Vercel this is required:** without it the forms cannot deliver, so
visitors see an error with a button that sends their details on WhatsApp instead. On a host with a permanent disk,
inquiries are still saved to the dashboard without SMTP.

## Ordering information (MOQ, samples, lead time)

Fill in `terms` at the top of `src/lib/business.ts` once the figures are confirmed; the cards update automatically.

## Things you need to supply

1. **WhatsApp** – set to +92 344 3867900. To change it, edit `whatsapp` and `whatsappDisplay` in `src/lib/site.ts`,
   then regenerate the catalogue PDF (see "Catalogue").
2. **Social links** – Instagram, Facebook and TikTok are set in `src/lib/site.ts`; add LinkedIn or YouTube there.
3. **Photos still missing:** woven patches, and close-ups of iron-on, sew-on and Velcro backing. Woven pages use factory
   pictures and the backing cards use icons until they are supplied. See "Media" below.
4. **Genuine customer reviews** (with permission) → `src/lib/testimonials.ts`. None are invented.
5. **Domain** → `NEXT_PUBLIC_SITE_URL`.
6. **Google** → `NEXT_PUBLIC_GA_ID` (Analytics 4) and `GOOGLE_SITE_VERIFICATION` (Search Console),
   then submit `https://your-domain/sitemap.xml` in Search Console.

## Media

- **Hero video:** a seamless 6.7-second blend of the machine and hand-trimming clips, no audio.
  `public/media/hero-landscape.mp4` (~3.7 MB, wide screens) and `hero-portrait.mp4` (~2 MB, phones and upright tablets).
  The `.webp` beside each is its first frame, also shown on reduced-motion or data-saver devices.
- **Photos** are all real: `work-*` (product photos from the client, shown whole rather than cropped, see `contain` in
  `src/lib/media.ts`), `factory-*` and `production-*` (stills from the factory videos). Patch shapes are drawn in
  `src/components/ShapeIcon.tsx`.
- **To add or replace a picture:** save it as WebP in `public/media/photos/` (about 1500 x 1200 px), run
  `python scripts/make-image-sizes.py` (makes the smaller copies the site needs), then register it in
  `src/lib/media.ts`. Replacing a file with the same name needs only the script.
- **Only publish designs you own or are authorized to show.** Photos of patches carrying other
  companies' logos (car makers, sports leagues, clubs, universities, film characters) can trigger
  takedowns, search removal and customs seizures.

## Catalogue

- Page: `src/app/catalogue/page.tsx` – 7 A4 sheets (cover, company, 3 product pages, customization,
  how to order + contact with WhatsApp and quote QR codes). Email and phone appear on every page.
- Downloadable PDF: `public/catalogue/activon-embroidery-catalogue-2026.pdf`.
- **After editing catalogue content, regenerate the PDF:** run `npm run build && npm start`, open
  http://localhost:3000/catalogue/, press **Print**, choose **Save as PDF**, paper **A4**, margins
  **None**, enable **Background graphics**, and save over the file above.

## Animations (GSAP + Framer Motion)

The two libraries never animate the same element:

- **Framer Motion** – fades on wrappers, page-change curtain (`components/anim/PageCurtain.tsx`), card tilt,
  menus, FAQ, gallery, WhatsApp popup.
- **GSAP** – everything tied to scrolling. Setup in `src/lib/gsap.ts`.
  - `components/anim/StitchScene.tsx` – homepage scene: a patch goes from sketch to packed order through the 7 steps.
    Scroll length is the `3.6` in `end:` (screens of scrolling).
  - `components/anim/PageMotion.tsx` – site-wide effects, switched on with data attributes: `data-split` (headings),
    `data-img` (photos), `data-draw` (icons), `data-stitch` (seams), `data-rows` (tables); plus magnetic gold buttons.
  - `Marquee.tsx`, `FooterWordmark.tsx`, and the scroll-away effect in `Hero.tsx`.

Visitors who ask their device for reduced motion get a static site. `/catalogue/` is left static so it prints complete.

## Photo slideshows

Featured photos cross-fade to the next image every **1 second** (`SLIDE_INTERVAL_MS` in
`src/components/PhotoSlideshow.tsx` – change it to e.g. `3000` for a slower pace). Photo sets live in
`slides` in `src/lib/media.ts`. Slideshows pause when off-screen and for visitors who prefer
reduced motion. Gallery tiles appear one by one.

## Brand / logo

Official logo: metallic gold "Activon" with needle-and-thread "A", silver "EMBROIDERY", and an
embroidery machine – black, metallic gold and silver. The supplied artwork read "EMBROIDARY";
the website copies are corrected to **EMBROIDERY** (matching the business name and email).

| File | Use |
|---|---|
| `public/brand/activon-logo.webp` | Website logo (navbar, footer, catalogue) – transparent background |
| `public/brand/activon-logo-transparent.png` | Full-resolution logo, transparent – best on dark backgrounds |
| `public/brand/activon-logo-on-black.png` / `-on-white.png` | Logo on solid black / white |
| `public/brand/activon-avatar-1024.png` / `-512.png` | Social media profile pictures |
| `public/brand/activon-mark-512.png` / `activon-mark-transparent.png` | "A" mark only |
| `src/app/icon.png`, `src/app/apple-icon.png` | Browser favicon & iPhone home-screen icon |

Brand colours: Rich Black `#101010`, Graphite `#202124`, Charcoal `#383838`, Platinum Silver `#C5C5C5`,
Champagne Gold `#D4AF72` (accent; use `#7F6033` for gold text on light backgrounds), Off White `#F5F5F3`.

## WhatsApp

Number: +92 344 3867900 (change it in `src/lib/site.ts`).
Every WhatsApp link opens with a pre-filled message stating it comes from the Activon Embroidery
website and which page, e.g.:

> Hello Activon Embroidery! 👋
> This message comes from your Activon Embroidery website (www.activonembroidery.com/embroidered-patches/).
> I'd like a quote for custom patches.

The floating button first shows a chat preview of this message with a **Continue to WhatsApp**
button. Edit the wording in `whatsappMessage()` in `src/lib/site.ts`.

## SEO built in

Unique title/description/keywords + canonical per page, Open Graph & Twitter cards, generated
OG image, `sitemap.xml`, `robots.txt`, breadcrumbs (visible + schema), Organization, WebSite,
Service and FAQPage JSON-LD, one H1 per page, alt text on all patch images, internal links,
trailing-slash URLs as requested. Keyword & hashtag plan: `SEO-KEYWORDS-AND-HASHTAGS.md`.

## Editing content

- Products, keywords, FAQs, hashtags, border options: `src/lib/catalog.ts`
- Future categories (PVC, Chenille, Leather…): add an entry in `products` with `active: false`,
  switch to `true` when offered, and copy a product route folder.
- Contact details & nav: `src/lib/site.ts`

## Deploy on Vercel

1. Push this project to GitHub (repo: `wahabwaris/Activon-Embroidery`).
2. Go to https://vercel.com/new, sign in with GitHub, and **Import** the `Activon-Embroidery` repo.
   Framework preset: **Next.js** (auto-detected). Leave build settings as default.
3. Before clicking **Deploy**, open **Environment Variables** and add:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | your live address, e.g. `https://www.activonembroidery.com` (or the `*.vercel.app` URL at first) |
| `SMTP_HOST` / `SMTP_PORT` | `smtp.gmail.com` / `465` |
| `SMTP_USER` | `activonembroidery@gmail.com` |
| `SMTP_PASS` | your Gmail **App Password** (not your normal password) |
| `INQUIRY_TO` | `activonembroidery@gmail.com` |
| `ADMIN_USER` / `ADMIN_PASSWORD` | login for `/admin/` |
| `NEXT_PUBLIC_GA_ID`, `GOOGLE_SITE_VERIFICATION` | optional – Google Analytics / Search Console |

4. Click **Deploy**. Every later `git push` to `main` redeploys automatically.
5. Custom domain: Vercel project → **Settings → Domains** → add `activonembroidery.com`, then set the
   DNS records Vercel shows at your domain registrar. Update `NEXT_PUBLIC_SITE_URL` and redeploy.

**On Vercel, inquiries arrive by email** (set the SMTP variables). Vercel's disk is temporary, so the
`/admin/` dashboard only shows recent inquiries and loses them on redeploy. For a permanent
dashboard, connect a database (e.g. Vercel Postgres/Neon or Supabase) in `src/lib/store.ts`.

## Hosting

The dashboard stores data on disk, so use a Node host with a persistent disk (VPS, Hostinger
VPS, DigitalOcean, Railway, Render with disk). SSL via the host / Cloudflare. On Vercel
(serverless) swap `src/lib/store.ts` for a database such as Supabase or Neon. Back up the
`data/` folder regularly.
