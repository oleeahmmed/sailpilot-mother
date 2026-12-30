# Sailpilot website (Next.js)

The company page, Commerce and SoftBill, as a Next.js 15 App Router site with React 19 and TypeScript.
It is a port of the static site in `../website`, which is left untouched for reference.

    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start
    npm run typecheck && npm run lint

All three pages are prerendered as static HTML. Set `NEXT_PUBLIC_SITE_URL` for absolute metadata URLs.

## Layout

    src/app/                 routes: / , /commerce , /softbill (metadata and theme colour per page)
    src/components/
      layout/                SiteHeader, SiteFooter, PageShell (sets data-page for colour scoping)
      ui/                    Reveal, Segmented, Tilt, Depth, SeaChart, SectionHead, Ticks,
                             FeatureIndex, Nightfall, AnimatedTaka, Icon, Dot
      mocks/                 Storefront, Invoice, Receipt, Barcode, QrCode, AiDemo (product graphics)
      home/  commerce/  softbill/   one component per page section
    src/lib/                 links, format, motion (scroll loop, spring), chart (canvas), barcode, qr, products
    src/styles/              base, mocks and one stylesheet per page (plain CSS, same class names as before)
    public/                  fonts, product photos, logo

## Notes

- Sections that are only content are server components; anything with state, timers or scroll
  behaviour is a client component (`"use client"`).
- Page colours are scoped with `[data-page]` so stylesheets from different pages cannot collide on client navigation.
- Edit button and email addresses in `src/lib/links.ts` (the store sign-up address is assumed).
- Open items from the static site still apply: confirm the "Commerce" name, product photo rights,
  and that each feature claim is live in production. All shop names and amounts are sample data.
- The logo is a copy of `sailpilot-landing/Logo SVG/Sailpilot Logo.svg`.
