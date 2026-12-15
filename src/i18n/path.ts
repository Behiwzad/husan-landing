// Client-safe helpers (no content imports).
export const locales = ["fa", "en", "ar", "tr"] as const;
export type Lang = (typeof locales)[number];
export const isLang = (v: string): v is Lang => (locales as readonly string[]).includes(v);
export const isRtl = (l: Lang) => l === "fa" || l === "ar";
export const dirOf = (l: Lang) => (isRtl(l) ? "rtl" : "ltr");

/** Native names for the language switcher. */
export const langNames: Record<Lang, { name: string; short: string }> = {
  fa: { name: "فارسی", short: "FA" },
  en: { name: "English", short: "EN" },
  ar: { name: "العربية", short: "AR" },
  tr: { name: "Türkçe", short: "TR" },
};

/** Intl locale per language (Arabic for Iraq, Turkish for Türkiye). */
export const intlLocale: Record<Lang, string> = { fa: "fa-IR", en: "en-US", ar: "ar-IQ", tr: "tr-TR" };
/** OpenGraph locale. */
export const ogLocale: Record<Lang, string> = { fa: "fa_IR", en: "en_US", ar: "ar_IQ", tr: "tr_TR" };

/** Locale-prefixed path: lp("fa", "/products") → "/fa/products" */
export const lp = (l: Lang, path: string) => `/${l}${path === "/" ? "" : path}`;

/** Numbers in the right digits (۱۲ / ١٢ / 12). */
export const num = (n: number, l: Lang, pad = false) => {
  const fmt = (x: number) => x.toLocaleString(intlLocale[l], { useGrouping: false });
  return pad ? fmt(0) + fmt(n) : fmt(n);
};
