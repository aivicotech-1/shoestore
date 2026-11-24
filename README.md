# Atelia shoe store

A responsive, two-page shoe catalog built with HTML, CSS, and vanilla JavaScript. All project work is in `E:\ShoeStore`. No dependency installation or build is needed.

## Open the website

Open `index.html` directly in your browser, or run from this folder:

```powershell
node server.cjs
```

Then visit http://127.0.0.1:4173. Stop the preview with Ctrl+C.

## Pages and features

- `index.html`: spatial closet-inspired hero, interactive editorial tabs, featured pairs, shopping guide, and contact controls.
- `collection.html`: all shoes, category/search/EU size/price/availability filters, sorting, and empty-state reset. Filters are reflected in the URL.
- Shoe details open in an accessible native dialog on either page. Includes photo zoom, thumbnail switching for multiple images, size selection, details, and a WhatsApp enquiry.
- Keyboard support, Escape-to-close dialogs, responsive layouts, and reduced-motion support.

## Add your WhatsApp number

Edit the `store.whatsappNumber` value in `catalog.js`. Use your real number with country code, digits only. Leave it empty until ready. The website displays a contact-coming-soon dialog while no valid number is configured.

Enquiry messages include the selected shoe, product ID, colour, EU size, and listed price. Publicly hosted previews also include a product link. Opening WhatsApp does not send a message automatically.

## Replace sample inventory

All six current shoes, prices, sizes, and availability are **demonstration data**, not verified stock. Currency currently defaults to PKR and can be changed using `store.currency` and `store.locale` in `catalog.js`.

For each product, edit its unique `id`, name, category, colour, price, sizes, availability, description, details, care, and images. Categories and size filters are generated automatically. Mark `featured: true` for home-page products. Set `store.demo: false` after replacing sample inventory to remove the demo notices.

Put your photos inside `assets/images/` and use paths such as `assets/images/my-shoe-front.jpg`. Add as many real angles as you like to the product's `images` array. The sample gallery has one photo per product; additional thumbnails appear automatically when you add more.

The hero's three edits reference the sample product IDs `sand-court`, `classic-oxford`, and `red-runner`, with fallback photos. Update the `edits` object in `app.js` and the static hero images in `index.html` when changing those styles.

## Images and fonts

The image download was not approved during development. Demo photos therefore load from online Unsplash image URLs, and the closet background comes from the supplied Higgs/CloudFront reference. Google Fonts serves Fraunces and DM Sans, with local system fallbacks. The preview needs internet for those photos and fonts; all application code is local.

`download-assets.ps1` is an optional helper for downloading the sample image files if you later choose to do so. It does not change the website's image references. To use downloaded or your own photos, replace the URLs in `catalog.js`, `index.html`, and the `.room` background in `styles.css` with local paths.

No account system, payment processing, shopping cart, database, admin dashboard, or tracking is included. Stock is edited manually in the catalog file. Before accepting orders, replace sample inventory, add your WhatsApp number, and confirm currency and fulfillment details.

## Validation

Run `npm run check` for JavaScript syntax checks. The preview server requires Node.js but the website itself is plain static files and can be hosted on any static hosting service.
