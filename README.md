# Thrift Queen India

[Mobile homepage](docs/mobile.jpg) · [Desktop homepage](docs/desktop.jpg) · [Shop](docs/shop.jpg) · [Outfits](docs/looks.jpg)

A static, mobile-first affiliate catalogue for Instagram and Pinterest. React, Vite, Tailwind and Lucide run without a backend, paid services or runtime API keys. Fonts ship locally via Fontsource.

## Run locally

Use Node 24 and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. Production checks run from the same directory.

```sh
npm run lint
npm run build
npx playwright install chromium
npm test
npm run preview
```

Alternatively skip browser installation and use CHROME=/usr/bin/chromium npm test with an installed Chromium executable. Tests start their own preview on port 4191. The smoke test expects the launch DressBerry listing, Tops category and ₹299 budget. Update test.js when retiring or repricing that fixture. Tests inspect the outbound link without following it.

## Publish a find

1. Verify the retailer listing, affiliate programme terms and permitted channels. Record today's actual price and date. Never commit tokens, customer information or unpublished business data to this public repository.
2. Copy one object inside src/products.json, separating objects with commas. Use a unique string id, brand, name, colour, category and retailer. Use numeric rupees for price and original, and the verified numeric percentage for discount. Set verified to YYYY-MM-DD. Paste the complete HTTPS affiliate link into url without rewriting or appending tracking parameters.
3. Leave image as null for the generic illustration. Once you have documented usage rights, put an optimised square photo in public/products and use a root-relative path such as /products/35451365.webp. Use lowercase extensions and simple filenames. Keep evidence of permission separately.
4. Set trending to true for homepage placement. The first six flagged entries appear in file order. Categories derive from the data. Under means strictly below the threshold. Search matches all entered words across product details. Share /shop?budget=299 or /shop?category=Tops for filtered entry points.
5. Edit src/looks.json independently. Each entry has a unique name, a styling tip and an ids array of product ID strings in display order. Leave ids empty for Coming soon or include at least two distinct live IDs. The first three looks appear on the homepage. Remove retired IDs from every look before deleting products.
6. Run the checks above, review changes, commit and push. Build validation rejects invalid dates, missing images, duplicate IDs and broken references. Prices and stock do not refresh automatically. Recheck listings frequently and remove stale offers.

## Deploy with the existing Cloudflare Worker

Keep main as the production branch, use `npm run build` and deploy with `npx wrangler deploy`. The root wrangler.jsonc serves dist directly with extensionless routes and the generated 404 page. Check locally with `npx wrangler deploy --dry-run` after building. Set SITE_URL in build variables if the production origin differs from https://thrift-queen-india.jainriya5454.workers.dev. The Pages instructions below are an alternative.

## Deploy on Cloudflare Pages

1. In Cloudflare Workers & Pages create a Pages project using Git integration. Connect GitHub, grant access to Riyajain11/thrift-queen-india and select main for production. Use the free plan, repository root and no Functions.
2. Set build command `npm run build`, output directory `dist`, and NODE_VERSION to 24. Set SITE_URL to the actual public HTTPS origin without a path. If unknown, deploy once, copy the assigned production origin and rebuild with SITE_URL set. The generator falls back to CF_PAGES_URL and then the default Worker URL. Update SITE_URL when changing domains.
3. Verify /shop, /looks, /saved, /about, /disclosure and /privacy on direct refresh. Check /robots.txt, /sitemap.xml, canonical URLs, social preview and the 404 response. Cloudflare Pages serves extensionless HTML automatically. Keep 404.html and avoid a catch-all rewrite.
4. Production branch pushes rebuild the catalogue. Review preview deployments before merging future changes. Revert a bad commit or roll back in Pages if needed.

## Launch review

The build pre-renders each page with React and hydrates interactions in the browser. Standard links keep routes shareable without a router dependency. Only saved IDs persist locally, with no account sync. No analytics or checkout is installed.

The launch listing and price date come from the owner. Confirm the exact EarnKaro redirect, retailer terms, required disclosures and current pricing before promotion. The AI-generated hero is styling inspiration only. Review commercial usage and any visible lettering before launch. No retailer photography is bundled. Replace public/edit.webp with rights-cleared square artwork to change both the hero and Open Graph image. Review privacy and affiliate copy for actual hosting and programme practices. Shopping, fulfilment and returns happen on retailer sites.
