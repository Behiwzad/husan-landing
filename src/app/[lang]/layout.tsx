import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { asset } from "@/lib/asset";
import { notFound } from "next/navigation";
import "../globals.css";
import { LogoDefs } from "@/components/brand/Logo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ScrollThumb } from "@/components/layout/ScrollThumb";
import { getProducts } from "@/content/products";
import { dirOf, getDict, getSite, isLang, lp, locales } from "@/i18n";
import { orgJsonLd, pageMeta, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

const yekan = localFont({
  src: "../../fonts/YekanBakhFaNum-VF.woff2",
  variable: "--font-yekan",
  weight: "100 1000",
  display: "swap",
});

// Turkish letters (ğ ş ı İ …) — Inter latin-ext subset
const interExt = localFont({
  src: "../../fonts/InterVariable-latin-ext.woff2",
  variable: "--font-inter-ext",
  preload: false, // only Turkish needs it; the browser fetches it when those letters appear
  adjustFontFallback: false, // a generated Arial face would win over later fonts for glyphs it has (ı ş ğ, Persian)
  weight: "100 900",
  display: "swap",
});

// Latin words inside Persian / Arabic text: Inter, letters only
// (digits and punctuation stay in Yekan Bakh so Persian numerals and spacing are untouched)
const interLatin = localFont({
  src: "../../fonts/InterVariable-latin.woff2",
  variable: "--font-latin",
  weight: "100 900",
  display: "swap",
  // no generated fallback face: it would have no unicode-range and swallow Persian letters
  adjustFontFallback: false,
  fallback: [],
  declarations: [{ prop: "unicode-range", value: "U+0041-005A, U+0061-007A, U+00C0-00D6, U+00D8-00F6, U+00F8-00FF" }],
});

// English headings: Clash Display (Fontshare, free licence), self-hosted
const display = localFont({
  src: [
    { path: "../../fonts/ClashDisplay-500.woff2", weight: "500" },
    { path: "../../fonts/ClashDisplay-600.woff2", weight: "600" },
    { path: "../../fonts/ClashDisplay-700.woff2", weight: "700" },
  ],
  variable: "--font-display",
  adjustFontFallback: false, // a generated Arial face would win over later fonts for glyphs it has (ı ş ğ, Persian)
  display: "swap",
});

// English pages: Inter (variable, self-hosted latin subset)
const inter = localFont({
  src: "../../fonts/InterVariable-latin.woff2",
  variable: "--font-inter",
  adjustFontFallback: false, // a generated Arial face would win over later fonts for glyphs it has (ı ş ğ, Persian)
  weight: "100 900",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDict(lang);
  return {
    ...pageMeta(lang, "/", { description: t.meta.description }),
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: t.meta.template },
    applicationName: t.brand,
    creator: t.brand,
    publisher: t.brand,
    formatDetection: { telephone: false, email: false, address: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    icons: { icon: asset("/icon.svg"), apple: asset("/apple-touch-icon.png") },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  const site = getSite(lang);
  const products = getProducts(lang);
  const navProducts = products.map(({ slug, short, subtitle, icon }) => ({ slug, short, subtitle, icon }));

  return (
    <html lang={lang} dir={dirOf(lang)} className={`${yekan.variable} ${inter.variable} ${interExt.variable} ${interLatin.variable} ${display.variable} antialiased`}>
      <body className="min-h-dvh overflow-x-clip bg-paper text-ink-950">
        <JsonLd data={orgJsonLd(lang)} />
        <LogoDefs />
        <SmoothScroll />
        <ScrollThumb />
        <Header
          lang={lang}
          products={navProducts}
          nav={site.nav.map((n) => ({ href: lp(lang, n.href), label: n.label }))}
          mobile={site.company.mobile}
          mobileHref={site.company.mobileHref}
          t={{
            brand: t.brand,
            homeAria: t.homeAria,
            mainNav: t.mainNav,
            openMenu: t.openMenu,
            closeMenu: t.closeMenu,
            products: t.products,
            langSwitch: t.langSwitch,
          }}
        />
        <main>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
