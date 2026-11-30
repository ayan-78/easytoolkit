# EasyToolKit

Responsive multi-page static website with free browser-based utilities for images, PDFs, text and everyday calculations.

## Pages and tools
- Home and searchable tool directory
- Image compressor
- PDF merger
- Text case converter
- Basic calculator
- Age calculator
- Percentage calculator and percentage change
- Discount calculator
- Word and character counter
- Length, weight and temperature converter
- About, services, FAQ, contact, privacy and custom 404 pages

## Design and accessibility
- Updated blue-violet accent theme, responsive layouts and subtle card motion
- Mobile navigation, keyboard focus states and reduced-motion support
- Searchable tool directory and homepage tool search

## Monetag
See [MONETAG_SETUP.md](MONETAG_SETUP.md). The Monetag loader is prepared, but ads remain inactive until you paste the exact tag generated in your Monetag dashboard into `monetag-tag.html`. Some ad formats require the verification meta tag and/or Monetag-provided `sw.js` in the root.

## SEO before launch
- Set the real production domain in the sitemap and robots sitemap directive.
- Add a canonical URL for the production homepage and all indexable pages.
- Confirm each page's title, description and content matches the actual tool.
- Review privacy, advertising and cookie/consent disclosures.
- Test every tool on mobile and desktop after Vercel redeploys.

## Deploy
The repository is a static site and can be deployed through the connected Vercel/GitHub workflow. A push to the production branch normally triggers a deployment when Git integration is configured.
