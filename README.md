# StyleCraft — Custom Tailoring Website

A premium, production-ready Next.js 14 website for **StyleCraft**, a custom
tailoring atelier based in Agadir. Built with App Router, Tailwind CSS,
shadcn-style components, and Framer Motion.

> *L'élégance d'un vêtement pensé pour vous.*

## Tech stack

- **Framework** — Next.js 14 (App Router) + TypeScript
- **Styling** — Tailwind CSS with custom design tokens (charcoal / champagne gold / cream)
- **UI** — Radix primitives styled in a shadcn/ui-inspired pattern
- **Animations** — Framer Motion (page reveals, carousel, accordions)
- **Forms** — React Hook Form + Zod validation
- **Icons** — lucide-react
- **Fonts** — Playfair Display (display) + Inter (body) via `next/font`
- **Notifications** — Sonner toast

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero, trust bar, services, process timeline, featured gallery, testimonials, pricing, CTA |
| `/services` | Detailed service blocks, fabrics showcase, customization accordion |
| `/gallery` | Filterable masonry grid with lightbox |
| `/booking` | 4-step appointment flow (service → date → details → confirmation) |
| `/about` | Story, values, team, process |
| `/contact` | Contact form, atelier details, map embed, WhatsApp & social |

Also: `/sitemap.xml`, `/robots.txt`, custom 404, loading skeleton.

## Getting started

```bash
# 1. install deps
npm install

# 2. copy environment template
cp .env.example .env.local

# 3. start dev server
npm run dev

# → http://localhost:3000
```

## Environment variables

All variables are public (prefixed `NEXT_PUBLIC_`) — see `.env.example`.
They feed `lib/utils.ts → siteConfig`, which is consumed by the layout
metadata, footer, contact page and schema.org markup.

| Var | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, OG metadata, sitemap |
| `NEXT_PUBLIC_PHONE` / `NEXT_PUBLIC_WHATSAPP` / `NEXT_PUBLIC_EMAIL` | Footer, Contact page, floating WhatsApp button |
| `NEXT_PUBLIC_ADDRESS_*` | Footer, Contact page, JSON-LD `LocalBusiness` |
| `NEXT_PUBLIC_INSTAGRAM` / `NEXT_PUBLIC_FACEBOOK` / `NEXT_PUBLIC_PINTEREST` | Footer + Contact socials |

## Project structure

```
stylecraft/
├── app/                       # App Router routes + global config
│   ├── layout.tsx             # Fonts, metadata, JSON-LD, Toaster, layout shell
│   ├── page.tsx               # Homepage
│   ├── globals.css            # Tailwind layers + design tokens
│   ├── services/, gallery/, booking/, about/, contact/
│   ├── not-found.tsx, loading.tsx
│   └── sitemap.ts, robots.ts
├── components/
│   ├── ui/                    # Reusable primitives (Button, Input, Card, Dialog, …)
│   ├── layout/                # Navbar, Footer, WhatsAppButton
│   ├── sections/              # Hero, Services, Process, Pricing, CTA, BookingForm, …
│   └── shared/                # Reveal, SectionHeading, PageHero
├── lib/
│   ├── utils.ts               # cn(), formatPrice(), siteConfig
│   └── data.ts                # Mock content — services, gallery, testimonials, etc.
├── types/                     # Shared TypeScript types
├── public/
└── tailwind.config.ts, tsconfig.json, next.config.mjs
```

## Replacing the mock content

All copy and imagery placeholders live in **`lib/data.ts`**. Swap the Unsplash
URLs for your studio photography, edit the French copy in place, and the entire
site updates without component changes.

The team photos in `app/about/page.tsx` and the founder narrative are inline —
edit them directly.

## Design system

| Token | Value |
| --- | --- |
| Charcoal (primary) | `#1a1a1a` |
| Champagne gold (accent) | `#c9a961` |
| Warm cream (secondary) | `#f5f1ea` |
| Background / off-white | `#ffffff` / `#fafaf7` |
| Display font | Playfair Display |
| Body font | Inter |
| Border radius | 4–6px (subtle) |

CSS variables in `app/globals.css` mirror the shadcn/ui pattern so any
additional shadcn components drop in cleanly.

## Accessibility & SEO

- Skip-to-content link, semantic landmarks (`<main>`, `<nav>`, `<footer>`)
- Focus rings on every interactive element
- `aria-label`s on icon-only buttons, dialogs are Radix-backed
- French as primary `lang`, English toggle in the navbar
- Per-page `metadata` exports, Open Graph + Twitter cards
- `LocalBusiness` JSON-LD in the root layout
- `sitemap.xml` + `robots.txt` generated at build time
- Lighthouse-optimised: next/font, next/image with `sizes`, lazy section animations

## Deployment

Optimised for **Vercel**:

```bash
# preview
npx vercel

# production
npx vercel --prod
```

Or any Node 18+ host:

```bash
npm run build
npm run start
```

Add the `NEXT_PUBLIC_*` variables in your provider's dashboard before deploying.

## Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start dev server (http://localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint (next/core-web-vitals) |
| `npm run type-check` | Strict TypeScript check |

---

Made in Agadir. © StyleCraft.
