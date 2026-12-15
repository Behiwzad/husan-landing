"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { langNames, locales, type Lang } from "@/i18n/path";
import { Check, ChevronDown, Translate } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

const swap = (pathname: string, to: Lang) =>
  pathname.replace(new RegExp(`^/(${locales.join("|")})(?=/|$)`), `/${to}`) || `/${to}`;

/** Desktop: compact pill that opens a 4-language menu. */
export function LangSwitch({ lang, aria, className }: { lang: Lang; aria: string; className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        aria-label={aria}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-1.5 rounded-full bg-ink-100 pe-2.5 ps-3 text-sm font-bold text-ink-900 transition-colors hover:bg-ink-200"
      >
        <Translate className="size-4 text-ink-600" />
        <span className="font-[family-name:var(--font-inter)]">{langNames[lang].short}</span>
        <ChevronDown className={cn("size-3.5 text-ink-500 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
            exit={{ opacity: 0, y: -6, scale: 0.97, filter: "blur(6px)" }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute top-full z-50 mt-2 w-44 origin-top rounded-2xl bg-paper p-1.5 shadow-[0_12px_32px_-18px_rgb(25_22_22/0.25)] ring-1 ring-[var(--hair)] ltr:right-0 rtl:left-0"
          >
            {locales.map((l) => (
              <li key={l} role="none">
                <Link
                  role="menuitem"
                  href={swap(pathname, l)}
                  hrefLang={l}
                  lang={l}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-ink-50",
                    l === lang ? "font-bold text-ink-950" : "text-ink-700",
                  )}
                >
                  <span>{langNames[l].name}</span>
                  {l === lang ? (
                    <Check className="size-4 text-brand-500" />
                  ) : (
                    <span className="font-[family-name:var(--font-inter)] text-xs text-ink-400">{langNames[l].short}</span>
                  )}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Mobile menu: all four languages as a segmented row. */
export function LangRow({ lang, aria, className }: { lang: Lang; aria: string; className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={aria} className={cn("grid grid-cols-4 gap-1 rounded-full bg-ink-100 p-1", className)}>
      {locales.map((l) => (
        <Link
          key={l}
          href={swap(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          className={cn(
            "flex h-9 items-center justify-center rounded-full text-[0.8rem] font-bold transition-colors",
            l === lang ? "bg-paper text-ink-950 ring-1 ring-[var(--hair)]" : "text-ink-600 hover:text-ink-950",
          )}
        >
          {langNames[l].name}
        </Link>
      ))}
    </nav>
  );
}
