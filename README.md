# EasyToolKit

Responsive multi-page static website with free browser-based utilities for images, PDFs, text and everyday calculations.

## Pages and tools
- Home and searchable tool directory
- Image compressor
- PDF merger
- Text case converter
- Basic calculator
- Age, percentage, discount, GST and EMI calculators
- Word and character counter
- Length, weight and temperature converter
- QR code generator, image format converter and color palette generator
- About, services, FAQ, contact, privacy and custom 404 pages

## Design and accessibility
- Responsive layouts, mobile navigation, keyboard focus states and reduced-motion support
- Searchable tool directory and homepage tool search

## Advertising
EasyToolKit uses the Adsterra ad codes supplied by the site owner. The shared ad loader inserts:
- A responsive banner (320×50 on mobile or 728×90 on wider screens)
- A 300×250 banner placement
- A Native Banner placement

The ad loader is kept in `assets/js/monetag-loader.js` for compatibility with existing page references; its contents now load Adsterra only. No Monetag tags or Monetag service worker are used. Adult ads and intrusive popunder/smartlink formats are not enabled.

## SEO and launch checks
- Keep the production canonical URLs and sitemap aligned with the deployed domain.
- Review privacy, advertising and cookie/consent disclosures.
- Test every tool and ad placement on mobile and desktop after deployment.

## Deploy
The repository is a static site deployed through Vercel/GitHub integration. A push to the production branch normally triggers a deployment when Git integration is configured.
