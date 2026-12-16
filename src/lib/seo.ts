import type { Metadata } from "next";
import { getDict, getSite, locales, lp, ogLocale, type Lang } from "@/i18n";

/**
 * Canonical origin of the site. The GitHub Pages build is a preview, so every
 * canonical / hreflang / sitemap URL points at the real domain unless
 * NEXT_PUBLIC_SITE_URL says otherwise.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://husan.ir").replace(/\/$/, "");

export const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
export const OG_IMAGE = { url: abs("/images/og/og-cover.jpg"), width: 1200, height: 630 };
export const LOGO = abs("/images/og/logo.png");

/** hreflang map for one page in every language, plus x-default (Persian). */
export const languageAlternates = (path: string) => ({
  ...Object.fromEntries(locales.map((l) => [l, abs(lp(l, path))])),
  "x-default": abs(lp("fa", path)),
});

/** Trim to a search-snippet length at a word boundary. */
export const clip = (text: string, max = 160) => {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.lastIndexOf(" ", max - 1);
  return `${t.slice(0, cut > 60 ? cut : max - 1).replace(/[\s،,.:;—-]+$/, "")}…`;
};

/** Per-page metadata: canonical, hreflang, Open Graph and Twitter card. */
export function pageMeta(lang: Lang, path: string, { title, description, image }: { title?: string; description: string; image?: string }): Metadata {
  const t = getDict(lang);
  const url = abs(lp(lang, path));
  const desc = clip(description);
  const fullTitle = title ? t.meta.template.replace("%s", title) : t.meta.title;
  const images = image ? [{ url: abs(image), alt: fullTitle }] : [{ ...OG_IMAGE, alt: fullTitle }];
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url,
      siteName: t.brand,
      title: fullTitle,
      description: desc,
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: images.map((i) => i.url) },
  };
}

const ORG_ID = `${SITE_URL}/#organization`;

/** Company + website graph, rendered once per page from the root layout. */
export function orgJsonLd(lang: Lang) {
  const { company } = getSite(lang);
  const t = getDict(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: company.nameEn,
        alternateName: [company.name, company.tagline].filter((n) => n && n !== company.nameEn),
        url: abs(lp(lang, "/")),
        logo: { "@type": "ImageObject", url: LOGO, width: 512, height: 512 },
        image: OG_IMAGE.url,
        description: t.meta.description,
        email: company.email,
        telephone: "+98-41-33830728",
        foundingDate: "2020",
        address: {
          "@type": "PostalAddress",
          streetAddress: company.address,
          addressLocality: lang === "fa" ? "تبریز" : "Tabriz",
          addressRegion: lang === "fa" ? "آذربایجان شرقی" : "East Azerbaijan",
          addressCountry: "IR",
        },
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer service", telephone: "+98-41-33830728", email: company.email, availableLanguage: ["fa", "en", "ar", "tr"] },
          { "@type": "ContactPoint", contactType: "sales", telephone: "+98-912-798-3569" },
        ],
        sameAs: [company.instagram.href.split("?")[0], company.linkedin.href],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website-${lang}`,
        url: abs(lp(lang, "/")),
        name: t.brand,
        description: t.meta.description,
        inLanguage: lang,
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/** Breadcrumb trail: [label, path] pairs, home first. */
export function breadcrumbJsonLd(lang: Lang, trail: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(lp(lang, path)) })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function productJsonLd(lang: Lang, p: { slug: string; name: string; subtitle: string; category: string; description: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    alternateName: p.subtitle,
    description: clip(p.description.join(" "), 300),
    url: abs(lp(lang, `/products/${p.slug}`)),
    image: abs(`/images/products/${p.slug}/cover.webp`),
    screenshot: abs(`/images/products/${p.slug}/dashboard.webp`),
    applicationCategory: "BusinessApplication",
    applicationSubCategory: p.category,
    operatingSystem: "Web",
    inLanguage: lang,
    publisher: { "@id": ORG_ID },
    provider: { "@id": ORG_ID },
  };
}
