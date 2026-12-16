# Sailpilot website

Static HTML, CSS and JavaScript. No build step, no dependencies to install.

    open index.html                       # or
    python3 -m http.server 4173           # then http://localhost:4173

| Page | File |
| --- | --- |
| Company | `index.html` |
| Commerce | `commerce.html` |
| SoftBill | `softbill.html` |

- Shared: `assets/css/base.css`, `assets/js/core.js` (header, footer, motion), `assets/js/mocks.js` (product graphics)
- `assets/js/chart.js` draws the sea chart on canvas
- Button and email addresses: `LINKS` at the top of `assets/js/core.js`

## Design direction

- Product: software for shops in Bangladesh (online store and counter; billing and accounts)
- Character: nautical, exact, shopkeeper-practical
- World: a harbour chart, with one harbour per product
- Moments: the live chart, and product screens that actually work
- Signature: the dashed course line with waypoints

## Check before publishing

- [ ] `LINKS` in `core.js`: the store sign-up address is assumed
- [ ] The product name "Commerce" was created for this site
- [ ] Product photos in `assets/img` come from `ecommerce-next/public/products`; confirm you may use them publicly
- [ ] Feature claims come from the repositories; confirm each is live in production
- [ ] All shop names, numbers and amounts in the graphics are sample data

The company logo is a copy of `sailpilot-landing/Logo SVG/Sailpilot Logo.svg`.

Fonts are self-hosted under the SIL Open Font License (`assets/fonts/OFL.txt`).
`assets/js/vendor/qrcode.js` is qrcode-generator by Kazuhiko Arase (MIT).
