# Monetag setup for EasyToolKit

The website now includes a small loader on each HTML page. It reads the exact tag you paste into `monetag-tag.html` and executes its script elements. This lets you update the tag in one place.

## Add your ad tag
1. Sign in to Monetag and add/verify your actual website domain.
2. Create the ad zone/format you want and copy the complete tag from the dashboard.
3. Open `monetag-tag.html` in this GitHub repository and paste the full tag after the comments. Keep the provided script tags intact.
4. If Monetag gives a verification meta tag, paste it into the `<head>` of `index.html` and redeploy.
5. If the format requires `sw.js` (such as some MultiTag/Push setups), download that exact file from Monetag and place it in the repository root. Do not create a fake service worker.
6. After Vercel redeploys, run Monetag's Installation Check.

Monetag says its generated ad tag should be placed in the site's `<head>`, and some formats also require its supplied root `sw.js`. See the [official tag installation guide](https://help.monetag.com/en/articles/6726318-how-do-i-get-started-as-a-publisher-paste-the-ad-tag-into-your-website) and [site verification guide](https://help.monetag.com/en/articles/6726312-how-do-i-get-started-as-a-publisher-add-and-verify-your-website-s).

## Important
- The tag is not active until you paste your own dashboard code.
- Keep the exact tag associated with the domain registered in Monetag. Tags are domain-specific.
- Check ad experience and privacy disclosures before enabling intrusive formats.
- A valid custom domain is needed to create an accurate sitemap and canonical URLs.
