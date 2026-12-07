# Adsterra setup for EasyToolKit

Adsterra ad placements are loaded by the shared script at `assets/js/monetag-loader.js` (the filename remains only to avoid changing every existing page reference). The script contains the publisher-provided Adsterra codes and places ads outside tool input/result panels.

## Configured formats
- Responsive banner: 320×50 on mobile and 728×90 on wider screens.
- 300×250 banner.
- Native Banner.

Adult ads, Popunder, Smartlink and Social Bar are not enabled.

## Updating ad codes
If Adsterra issues replacement codes, update the corresponding keys and script URL in the shared loader. Keep each banner key paired with its matching dimensions. Do not paste the same banner key into multiple ad placements.

## Verification
After the Vercel deployment completes, check the homepage and several tool pages on desktop and mobile. Confirm that each ad loads, does not cover controls, and that the browser console has no site errors. Ad blockers may prevent ads from appearing during testing.

The Google Tag Manager and Google Search Console verification tags are independent of Adsterra and should remain in place.
