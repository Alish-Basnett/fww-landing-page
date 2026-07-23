# Forex Worldwide — Landing Page

Redesigned marketing landing page for Forex Worldwide, implemented from the
Claude Design handoff (`Forex Worldwide Landing.dc.html`). Built with **Next.js
(App Router) + TypeScript** for server-side rendering (SEO) and a server-side
live-rates API.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm run start   # production
```

## What's here

A single landing page in the **Modernist** design system (Archivo type, grid
layout, 2px rules, rounded corners) re-tinted to the logo blue (`#1487cf`),
with:

- **Live rate calculator** (hero) — swap, currency selects, and an anchored
  bank-vs-us "you keep" comparison.
- **Global reach** — an animated, generated dot-matrix world map with glowing
  city nodes, bidirectional comet-trail money packets, draw-on arcs and cursor
  parallax, plus count-up stats.
- **Savings visualiser** — a slider showing the margin a typical bank hides.
- **Live rates board** — mid-market rates vs AUD with sparklines.
- Scrolling FX ticker, scroll-progress bar, scroll-reveal, magnetic CTAs, and a
  sticky rate/CTA bar.
- Full "what we offer", "how it works", portal, free tools, support, closing
  poster and footer disclaimer.

All motion is disabled under `prefers-reduced-motion`, and all content is
server-rendered and visible without JavaScript (progressive enhancement).

## Architecture

| Path | Role |
| --- | --- |
| `app/page.tsx` | Server component — composes every section, fetches initial rates. |
| `app/layout.tsx` | SEO metadata, Open Graph, JSON-LD (`FinancialService`), Archivo font. |
| `app/api/rates/route.ts` | Server proxy for live mid-market rates (cached). |
| `lib/getRates.ts` | Server-side fetch with graceful indicative fallback. |
| `lib/fx.ts` | Rate types, quote math, sparkline + ticker/board builders (ported from the prototype). |
| `app/components/*` | Client components for the interactive pieces + static Nav/Footer. |
| `app/globals.css` | Design tokens, component classes and animations. |

### Live rates

The browser never calls a third-party FX host directly. `/api/rates` fetches
mid-market rates against AUD server-side (via `frankfurter.app`), caches them,
and **falls back to indicative rates** in `lib/fx.ts` when the upstream is
unreachable — so the page always renders real numbers. The client seeds from the
server payload and refreshes from `/api/rates` periodically.

> All FX figures are **indicative, inter-bank, mid-market** for display only, and
> the sparkline/delta movements are illustrative (labelled as such in the UI).
> To use a different upstream, edit `UPSTREAM` in `lib/getRates.ts`.

### SEO

Server-rendered content, a full metadata block (title/description/keywords,
Open Graph, Twitter, canonical, robots), `FinancialService` JSON-LD structured
data, and generated `robots.txt` / `sitemap.xml`. Update `SITE_URL` in
`app/layout.tsx`, `app/robots.ts` and `app/sitemap.ts` to the production domain.

## To swap in before launch

These weren't provided in the design handoff and currently render as on-brand
placeholders (`app/components/ImagePlaceholder.tsx`):

- **Portal screenshot** — section 05.
- **Team / support photo** — section 07.

Replace each `<ImagePlaceholder … />` with a `next/image` `<Image>` (keep the
`.grayscale` wrapper — the system prints photography in black and white). The
"Watch how it works" link points at the existing Forex Worldwide YouTube channel;
swap for a specific walkthrough video when available.
