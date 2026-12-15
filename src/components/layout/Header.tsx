"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { ChevronDown, Menu, Phone, X } from "@/components/ui/icons";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/icons";
import { LangRow, LangSwitch } from "./HeaderControls";
import type { Lang } from "@/i18n/path";
import { cn } from "@/lib/cn";

const EASE = [0.2, 0.8, 0.2, 1] as const;

export type NavProduct = { slug: string; short: string; subtitle: string; icon: string };
type HeaderText = {
  brand: string;
  homeAria: string;
  mainNav: string;
  openMenu: string;
  closeMenu: string;
  products: string;
  langSwitch: { aria: string };
};

export function Header({
  lang,
  products,
  nav,
  mobile,
  mobileHref,
  t,
}: {
  lang: Lang;
  products: NavProduct[];
  nav: { href: string; label: string }[];
  mobile: string;
  mobileHref: string;
  t: HeaderText;
}) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const home = `/${lang}`;

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  const isActive = (href: string) => (href === home ? pathname === home : pathname.startsWith(href));
  const isProductsLink = (href: string) => href.endsWith("/products");

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0, filter: "blur(8px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
        transition={{ duration: 0.8, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4"
        onMouseLeave={() => setMega(false)}
      >
        <div
          className={cn(
            "glass relative flex w-full max-w-[66rem] items-center gap-2 rounded-full py-2 ps-4 pe-2 transition-shadow duration-500",
            scrolled
              ? "shadow-[0_0_0_1px_var(--hair),0_9px_28px_-11px_rgb(0_0_0/0.11)]"
              : "shadow-[0_0_0_1px_var(--hair),0_4px_16px_-12px_rgb(0_0_0/0.08)]",
          )}
        >
          <Link href={home} aria-label={t.homeAria} className="me-auto flex items-center lg:me-0">
            <Logo name={t.brand} />
          </Link>

          <nav aria-label={t.mainNav} className="mx-auto hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = isActive(item.href);
              const isProducts = isProductsLink(item.href);
              return (
                <div key={item.href} className="relative" onMouseEnter={() => setMega(isProducts)}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative flex items-center gap-1 rounded-full px-4 py-2 text-[0.9rem] transition-colors",
                      active ? "text-paper" : "text-ink-600 hover:text-ink-950",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-ink-950"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                    {isProducts && <ChevronDown className={cn("size-3.5 transition-transform", mega && "rotate-180")} />}
                  </Link>
                </div>
              );
            })}
          </nav>

          <LangSwitch lang={lang} aria={t.langSwitch.aria} className="hidden sm:block" />

          <a
            href={mobileHref}
            className="hidden h-10 items-center gap-2 rounded-full bg-brand-500 px-4 text-sm font-semibold text-snow transition-colors hover:bg-brand-600 md:flex"
          >
            <Phone className="size-4" />
            <span dir="ltr">{mobile}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex size-10 items-center justify-center rounded-full bg-ink-100 text-ink-950 lg:hidden"
            aria-label={t.openMenu}
          >
            <Menu className="size-5" />
          </button>

          {/* products mega menu */}
          <AnimatePresence>
            {mega && (
              <motion.div
                initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 6, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute inset-x-0 top-full hidden pt-3 lg:block"
              >
                <div className="grid grid-cols-3 gap-1 rounded-[1.75rem] bg-paper p-3 shadow-[0_0_0_1px_var(--hair),0_18px_42px_-16px_rgb(0_0_0/0.14)]">
                  {products.map((p) => (
                    <Link
                      key={p.slug}
                      href={`${home}/products/${p.slug}`}
                      onClick={() => setMega(false)}
                      className="group flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-ink-100"
                    >
                      <span className="duo-brand flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-100 text-ink-700 transition-colors group-hover:bg-brand-500 group-hover:text-snow">
                        <Icon name={p.icon} className="size-[1.15rem]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-ink-950">{p.short}</span>
                        <span className="block truncate text-xs text-ink-500">{p.subtitle}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ y: -20, opacity: 0, filter: "blur(10px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -12, opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="no-scrollbar absolute inset-x-3 top-3 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[2rem] bg-paper p-5 shadow-[0_18px_56px_-14px_rgb(0_0_0/0.16)]"
            >
              <div className="flex items-center justify-between gap-2">
                <Logo name={t.brand} className="me-auto" />
                <button onClick={() => setOpen(false)} className="flex size-10 items-center justify-center rounded-full bg-ink-100" aria-label={t.closeMenu}>
                  <X className="size-5" />
                </button>
              </div>
              <LangRow lang={lang} aria={t.langSwitch.aria} className="mt-5" />
              <nav className="mt-4 flex flex-col gap-1">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn("rounded-2xl px-4 py-3 text-lg font-bold", isActive(item.href) ? "bg-ink-950 text-paper" : "text-ink-900 hover:bg-ink-100")}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <p className="mt-6 px-1 text-xs text-ink-500">{t.products}</p>
              <div className="mt-2 grid grid-cols-2 gap-1">
                {products.map((p) => (
                  <Link key={p.slug} href={`${home}/products/${p.slug}`} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm text-ink-700 hover:bg-ink-100">
                    {p.short}
                  </Link>
                ))}
              </div>
              <a href={mobileHref} className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-brand-500 font-semibold text-snow">
                <Phone className="size-4" /> <span dir="ltr">{mobile}</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
