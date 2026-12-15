"use client";

import { usePathname } from "next/navigation";
import { Mark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/primitives";
import { isLang } from "@/i18n/path";

const T = {
  fa: { title: "صفحه پیدا نشد", text: "صفحه‌ای که به دنبال آن هستید وجود ندارد یا جابه‌جا شده است.", back: "بازگشت به خانه" },
  en: { title: "Page not found", text: "The page you are looking for doesn't exist or has moved.", back: "Back to home" },
  ar: { title: "الصفحة غير موجودة", text: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.", back: "العودة إلى الرئيسية" },
  tr: { title: "Sayfa bulunamadı", text: "Aradığınız sayfa mevcut değil veya taşınmış.", back: "Ana sayfaya dön" },
};

export default function NotFound() {
  const seg = usePathname()?.split("/")[1] ?? "";
  const lang = isLang(seg) ? seg : "fa";
  const t = T[lang];
  return (
    <section className="flex min-h-[80dvh] flex-col items-center justify-center gap-6 px-5 pt-28 text-center">
      <Mark className="size-24 animate-float" />
      <h1 className="text-4xl font-black">{t.title}</h1>
      <p className="max-w-md leading-8 text-ink-600">{t.text}</p>
      <Button href={`/${lang}`} arrow>{t.back}</Button>
    </section>
  );
}
