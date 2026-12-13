import { readFileSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "./.ssr/App.js";
const base = new URL(
  process.env.SITE_URL ||
    process.env.CF_PAGES_URL ||
    "https://thrift-queen-india.jainriya5454.workers.dev",
).origin;
const template = readFileSync("dist/index.html", "utf8");
const pages = {
  "/": "Affordable fashion for Indian students",
  "/shop": "Shop All",
  "/looks": "Shop the Look",
  "/about": "About us",
  "/privacy": "Privacy policy",
  "/disclosure": "Affiliate disclosure",
  "/saved": "Saved finds",
  "/404": "Page not found",
};
const urls = [];
for (const [path, name] of Object.entries(pages)) {
  const title = name + " | Thrift Queen India";
  const description =
    "Discover affordable Indian fashion, college streetwear and capsule wardrobe ideas. Browse curated finds by budget.";
  const indexable = !["/404", "/saved"].includes(path);
  if (indexable) urls.push("<url><loc>" + base + path + "</loc></url>");
  const meta = `<title>${title}</title><meta name="description" content="${description}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${base}/edit.webp"><meta property="og:url" content="${base + path}">${indexable ? '<link rel="canonical" href="' + base + path + '">' : '<meta name="robots" content="noindex">'}`;
  writeFileSync(
    "dist" + (path === "/" ? "/index" : path) + ".html",
    template
      .replace("<title>Thrift Queen India</title>", meta)
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root">' +
          renderToString(createElement(App, { path })) +
          "</div>",
      ),
  );
}
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml\n",
);
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.join("") +
    "</urlset>",
);
