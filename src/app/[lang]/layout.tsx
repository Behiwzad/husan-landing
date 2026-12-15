import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { asset } from "@/lib/asset";
import { notFound } from "next/navigation";
import "../globals.css";
import { LogoDefs } from "@/components/brand/Logo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { getProducts } from "@/content/products";
import { dirOf, getDict, getSite, isLang, lp, locales, ogLocale } from "@/i18n";

const yekan = localFont({
  src: "../../../public/fonts/YekanBakhFaNum-VF.ttf",
  variable: "--font-yekan",
  weight: "100 1000",
  display: "swap",
});

// Turkish letters (ğ ş ı İ …) — Inter latin-ext subset
const interExt = localFont({
  src: "../../../public/fonts/InterVariable-latin-ext.woff2",
  variable: "--font-inter-ext",
  adjustFontFallback: false, // a generated Arial face would win over later fonts for glyphs it has (ı ş ğ, Persian)
  weight: "100 900",
  display: "swap",
});

// Latin words inside Persian / Arabic text: Inter, letters only
// (digits and punctuation stay in Yekan Bakh so Persian numerals and spacing are untouched)
const interLatin = localFont({
  src: "../../../public/fonts/InterVariable-latin.woff2",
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
    { path: "../../../public/fonts/ClashDisplay-500.woff2", weight: "500" },
    { path: "../../../public/fonts/ClashDisplay-600.woff2", weight: "600" },
    { path: "../../../public/fonts/ClashDisplay-700.woff2", weight: "700" },
  ],
  variable: "--font-display",
  adjustFontFallback: false, // a generated Arial face would win over later fonts for glyphs it has (ı ş ğ, Persian)
  display: "swap",
});

// English pages: Inter (variable, self-hosted latin subset)
const inter = localFont({
  src: "../../../public/fonts/InterVariable-latin.woff2",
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
    metadataBase: new URL("https://husan.ir"),
    title: { default: t.meta.title, template: t.meta.template },
    description: t.meta.description,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) },
    openGraph: { locale: ogLocale[lang], siteName: t.brand, type: "website", images: [asset("/images/og/og-cover.webp")] },
    icons: { icon: asset("/icon.svg") },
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
        <LogoDefs />
        <SmoothScroll />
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
