# Disconnected Studio — review before publication

The English site is a draft for Adriaan Bastien and Janosch Nemes. The primary line is “Getting connected with Disconnected.” The studio’s ambition is “Less online. More offline.”

## What changed

- The homepage leads with the studio, then SHOUT, the philosophy and the interactive ten-code artwork. The original QR images remain available in the separate gallery at /kunst.
- Studio uses the existing /about URL. /philosophy presents the six principles. Contact opens the existing studio mailbox. The existing typography comparison stays at /typografie, unlinked and marked noindex.
- The app index and detail pages share one component and a public product list in src/products.ts. Adding an entry generates a route and displays it publicly. Keep unapproved concepts out of that file. SHOUT is in development and has no download or store link.
- The Angular static build supplies English titles, descriptions and Open Graph text per route. Space Grotesk, Space Mono, the plug mark and the artwork are local. Homepage thumbnails are WebP copies. For replacement images, run `cwebp -lossless -resize 366 411 input.png -o output.webp` and check each QR destination.
- Shared typography, spacing, colours and responsive layout are in src/styles.css. The QR selection uses optional session storage. No analytics, ad scripts or additional production dependencies were added.

## Decisions for the founders

1. Review the English copy, roles, experience and SHOUT examples. Verify status and concepts again before publication.
2. Confirm the use of the existing SHOUT illustration until approved product screenshots are available. Review the separate disco animation on Studio against the brief’s restrained motion direction.
3. Confirm the BASX contact address, trading name, VAT and privacy wording from the existing site. Confirm the public domain and a sharing image before adding absolute share-image URLs.
4. Check how the production host handles previously shared app links. Only approved apps have pages in the static build.

## Checks

From the repository root, run `npm run build:disconnected`. Serve dist/disconnected/browser over HTTP or use `npm run start:disconnected` for development.

The local production build was checked in Chromium at 320, 390, 768 and 1440 CSS pixels. Automated axe-core checks on the six public pages at 390 and 1440 pixels with reduced motion found no violations in the tested WCAG A/AA rules. Keyboard checks included skip-link order, changing the QR message, opening and dismissing Privacy, and following the SHOUT link. All ten thumbnail files decoded to the intended Google queries. These checks do not establish full WCAG conformance. Before release, review the experience with a screen reader and on physical phones.
