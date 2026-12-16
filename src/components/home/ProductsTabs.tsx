"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft } from "@/components/ui/icons";
import { Icon } from "@/components/ui/icons";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/cn";
import { lp, type Lang } from "@/i18n/path";

const EASE = [0.2, 0.8, 0.2, 1] as const;

type P = { slug: string; name: string; short: string; subtitle: string; icon: string; category: string; blurb: string };

export function ProductsTabs({ items, label, more, lang }: { items: P[]; label: string; more: string; lang: Lang }) {
  const [active, setActive] = useState(0);
  const cur = items[active];
  return (
    <div className="grid gap-4 lg:grid-cols-[18rem_1fr]">
      {/* tab list */}
      <div role="tablist" aria-label={label} className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {items.map((p, i) => (
          <button
            key={p.slug}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            className={cn(
              "relative flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-start transition-colors",
              i === active ? "text-paper" : "text-ink-700 hover:bg-ink-100",
            )}
          >
            {i === active && (
              <motion.span layoutId="prod-tab" className="absolute inset-0 -z-10 rounded-2xl bg-ink-950" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
            )}
            <span className={cn("duo-brand flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors", i === active ? "bg-brand-500 text-snow" : "bg-ink-100")}>
              <Icon name={p.icon} className="size-[1.05rem]" />
            </span>
            <span className="min-w-0 whitespace-nowrap lg:whitespace-normal">
              <span className="block text-[0.95rem] font-bold">{p.short}</span>
              <span className={cn("hidden text-xs leading-snug lg:block", i === active ? "text-paper/60" : "text-ink-500")}>{p.subtitle}</span>
            </span>
          </button>
        ))}
      </div>

      {/* panel */}
      <div className="relative min-h-[34rem] overflow-hidden rounded-[2.25rem] bg-ink-100">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={cur.slug}
            initial={{ opacity: 0, filter: "blur(16px)", x: -30 }}
            animate={{ opacity: 1, filter: "blur(0px)", x: 0 }}
            exit={{ opacity: 0, filter: "blur(16px)", x: 30 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="grid h-full gap-6 p-4 sm:p-6 xl:grid-cols-[1fr_1.05fr]"
          >
            <SmartImage
              src={`/images/products/${cur.slug}/cover.webp`}
              alt={cur.name}
              className="aspect-[4/3] w-full rounded-[1.75rem] bg-paper xl:aspect-auto xl:h-full"
            />
            <div className="flex flex-col justify-center gap-4 px-2 pb-4 xl:py-6">
              <span className="w-fit rounded-full bg-paper px-3 py-1 text-xs text-ink-600 shadow-[0_0_0_1px_var(--hair)]">{cur.category}</span>
              <h3 className="text-[clamp(1.6rem,3vw,2.25rem)] font-black leading-tight">{cur.name}</h3>
              <p className="line-clamp-[9] text-[0.93rem] leading-8 text-ink-600">{cur.blurb}</p>
              <Link
                href={lp(lang, `/products/${cur.slug}`)}
                className="group mt-2 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-ink-950 px-5 text-sm font-semibold text-paper transition-colors hover:bg-brand-500 hover:text-snow"
              >
                {more}
                <ArrowLeft className="size-4 transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
