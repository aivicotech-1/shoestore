# Atelia shoe store

A responsive, two-page catalog built with HTML, CSS, and vanilla JavaScript in `E:\ShoeStore`. No dependencies or build step are required.

## Open the website

Open `index.html` in your browser, or run `node server.cjs` and visit http://127.0.0.1:4173. Stop the preview with Ctrl+C.

## Current inventory

Only the seven supplied products are listed. All 25 uploaded product photos are kept in `assets/images/`. The original sample products and online shoe photos have been removed.

| Product | Photos | Size on label |
| --- | --- | --- |
| Women's Athletic Running Shoes | 1–3 | EU 40.5 / UK 7 / US 9 |
| Brooks Running Shoes | 4–7 | EU 39 / UK 6 / US 8 / 25 cm; medium (B) |
| Reebok Liquifect Running Shoes | 8–11 | EU 39 / UK 6 / US 8.5 / 25.5 cm |
| ASICS GEL-DS Trainer Running Shoes | 12–14 | EU 41.5 / US 9.5 / 26 cm |
| FILA Athletic Shoes | 15–18 | US 8 / UK 5.5 / 25 cm; EU size not shown |
| Nike Athletic Shoes | 19–21 | EU 42 / UK 7.5 / US 8.5 / 26.5 cm |
| Under Armour Running Shoes | 22–25 | EU 40.5 / UK 6.5 / US 9 / 26 cm |

Preserve exact filename casing: `3.PNG`, `11.PNG`, `14.PNG`, `18.PNG`, and `25.PNG` have uppercase extensions. `21.webp` is WebP; the other photos use `.png`.

## Contact and prices

The store uses **+92 333 4407408** for calls and WhatsApp. Edit `store.whatsappNumber` (digits only) and `store.phoneDisplay` in `catalog.js` to update it.

Every current product has `price: null`, displaying “Call or message for price.” Price filtering and price sorting are hidden while there are no numeric prices. They return automatically when a product has a numeric price. Unpriced products remain visible across price ranges and sort after priced products when sorting by price.

WhatsApp enquiries include the product, colour, size, and a request for price. Publicly hosted pages include the product link. Opening WhatsApp does not send a message automatically.

## Manage products

Edit `catalog.js`. Each product needs a unique `id`, name, category, colour, price, sizes, availability, description, details, care, and images. Set `featured: true` for home-page products. Categories and EU size filters are generated automatically.

Use `sizes` only for confirmed EU sizes. If no EU size is provided, use `sizes: []` and `sizeLabel`, as in the FILA listing. These products can be enquired about without an EU selection and do not appear under a specific EU size filter.

Add photos to `assets/images/` and list their paths in `images`, with matching `imageAlts`. Use `imageFit: 'contain'` to show the entire photo without cropping. The product dialog includes thumbnails and photo zoom.

The hero edits use the women's athletic shoes, Nike, and Brooks listings. Update `edits` in `app.js` and the static hero markup in `index.html` to change these.

## Design assets and hosting

The studio theme uses cool grey surfaces, smoked-glass panels, white highlights, and a daylight city-loft background from the supplied VELL reference. All shoe photos are local; the loft background loads from the online Higgs/CloudFront reference. Google Fonts serves Figtree for text and Syne for the wordmark, with system-font fallbacks.

On Vercel choose **Other**, leave build and install commands empty, and use `.` as the output directory. Include `assets/images/` when pushing to GitHub. No backend, database, payment processing, or admin dashboard is included.

## Validation

Run `npm run check` for JavaScript syntax checks. The preview server needs Node.js; the website itself is plain static files.
