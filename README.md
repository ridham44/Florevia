# Florévia — Every Celebration in Bloom

Website for **Florévia**, a supplier of premium artificial flowers, wedding garlands, mandap florals and event decoration across India.

Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Motion (Framer Motion), Lenis, React Hook Form + Zod, Sonner and Lucide.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in real contact details
npm run dev                  # http://localhost:3000
```

Production build: `npm run build && npm start`.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home — hero, story, pinned horizontal collections, mandap showcase, editorial arrangements, why us, occasions index, gallery collage, testimonials, bulk-order CTA |
| `/collections` | Catalogue with category filters (synced to `?category=`), search and an enquiry shortlist |
| `/decor` | Wedding & event decoration — one editorial chapter per occasion (`/decor#mandap` etc.) and the process |
| `/gallery` | Filterable masonry gallery with a keyboard- and swipe-friendly lightbox |
| `/about` | Story, promises, fresh-vs-artificial comparison, numbers |
| `/contact` | Quote request form (validated with Zod) plus WhatsApp and direct contact |
| `/credits` | Photography credits and licences |

## Configuration

All business details live in [`src/lib/site.ts`](src/lib/site.ts) and can be overridden with environment variables — see [`.env.example`](.env.example).

**Before launch, replace:**

- `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_CONTACT_EMAIL` (the defaults are placeholders).
- The sample testimonials and the stats in [`src/lib/data.ts`](src/lib/data.ts) — they are placeholders for layout and must be replaced with real client reviews and real figures.
- Product names, minimum quantities and copy in `src/lib/data.ts` as needed.

## Enquiries

The contact form posts to [`/api/enquiry`](src/app/api/enquiry/route.ts), which validates with the same Zod schema as the form.

- Set `ENQUIRY_WEBHOOK_URL` to forward each enquiry as JSON to Zapier / Make / n8n / Google Apps Script / Slack / a CRM. `ENQUIRY_WEBHOOK_SECRET` is sent as a bearer token if set.
- Without a webhook the API responds `503 not_configured` and the form shows a **Send on WhatsApp** button with every detail pre-filled — nothing is silently lost or faked.
- To store enquiries in PostgreSQL instead, add Prisma and replace `deliver()` in the route with `prisma.enquiry.create({ data })`. A suitable model:

```prisma
model Enquiry {
  id           String   @id @default(cuid())
  name         String
  phone        String
  eventType    String
  eventDate    String
  requirements String
  quantity     String
  location     String
  notes        String?
  createdAt    DateTime @default(now())
}
```

## Project structure

```
src/
  app/                 routes, metadata, sitemap, robots, API route
  components/
    layout/            header, mobile menu, footer, floating WhatsApp
    motion/            Reveal, SplitText, ImageReveal, Parallax, Petals, CountUp
    home/ collections/ decor/ gallery/ contact/   page sections
    providers/         Lenis smooth scroll, enquiry shortlist
    ui/                buttons, logo, headings, ornaments, icons
  lib/                 site config, data, images, zod schema, gsap setup
  assets/images/       photography (static imports → automatic blur placeholders)
public/brand/          logo and icons
```

## Motion

One motion language across the site: a single "bloom" ease (`cubic-bezier(0.22, 1, 0.36, 1)`), masked word reveals for headlines, clip-path curtains for images, GSAP ScrollTrigger for parallax/pinning/scrubbing, and Lenis for smooth scrolling. Everything respects `prefers-reduced-motion`.

## Credits

Photography from Unsplash (Unsplash License) and Wikimedia Commons (Creative Commons — see `/credits`).

Designed & developed in India by [OrbitDevStudio](https://orbit-dev-studio.vercel.app/).
