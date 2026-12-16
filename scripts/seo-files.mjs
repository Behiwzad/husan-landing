// Writes public/robots.txt and public/sitemap.xml (static files work in both the
// dev server and the GitHub Pages export). Runs before every build: `npm run build`.
import { readFileSync, writeFileSync } from "node:fs";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://husan.ir").replace(/\/$/, "");
const LOCALES = ["fa", "en", "ar", "tr"];

const src = readFileSync(new URL("../src/content/products.ts", import.meta.url), "utf8");
const slugs = [...new Set([...src.matchAll(/"slug":\s*"([a-z0-9-]+)"/g)].map((m) => m[1]))];
if (slugs.length === 0) throw new Error("no product slugs found in src/content/products.ts");

const pages = [
  ["/", 1, "weekly"],
  ["/products", 0.9, "monthly"],
  ["/services", 0.8, "monthly"],
  ["/contact-us", 0.6, "monthly"],
  ...slugs.map((s) => [`/products/${s}`, 0.8, "monthly"]),
];
// the static export (GitHub Pages) uses trailing slashes; match the canonical tags
const slash = process.env.PAGES_BASE_PATH !== undefined ? "/" : "";
const url = (l, p) => `${SITE}/${l}${p === "/" ? "" : p}${slash}`;

const entries = pages.flatMap(([path, priority, freq]) =>
  LOCALES.map((l) => {
    const alts = [...LOCALES.map((a) => [a, url(a, path)]), ["x-default", url("fa", path)]]
      .map(([h, u]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${u}"/>`)
      .join("\n");
    const pr = l === "fa" ? priority : Math.round(priority * 9) / 10;
    return `  <url>\n    <loc>${url(l, path)}</loc>\n${alts}\n    <changefreq>${freq}</changefreq>\n    <priority>${pr}</priority>\n  </url>`;
  }),
);

writeFileSync(
  new URL("../public/sitemap.xml", import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`,
);
writeFileSync(new URL("../public/robots.txt", import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`sitemap.xml: ${entries.length} URLs (${slugs.length} products × ${LOCALES.length} languages + pages)`);
