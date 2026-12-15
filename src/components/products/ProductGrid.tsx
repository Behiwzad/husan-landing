"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useMemo, useState } from "react";
import { ProductCard, type CardProduct } from "./ProductCard";
import { cn } from "@/lib/cn";
import { intlLocale, type Lang } from "@/i18n/path";

const EASE = [0.2, 0.8, 0.2, 1] as const;

export function ProductGrid({ items, lang, all, system }: { items: CardProduct[]; lang: Lang; all: string; system: string }) {
  const cats = useMemo(() => [all, ...Array.from(new Set(items.map((p) => p.category)))], [items, all]);
  const [cat, setCat] = useState(all);
  const list = cat === all ? items : items.filter((p) => p.category === cat);

  return (
    <LayoutGroup>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn("relative rounded-full px-4 py-2 text-sm transition-colors", c === cat ? "text-paper" : "text-ink-600 hover:text-ink-950")}
          >
            {c === cat && <motion.span layoutId="cat-pill" className="absolute inset-0 -z-10 rounded-full bg-ink-950" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            {c}
            <span className={cn("ms-1.5 text-xs", c === cat ? "text-paper/50" : "text-ink-400")}>
              {(c === all ? items.length : items.filter((p) => p.category === c).length).toLocaleString(intlLocale[lang])}
            </span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30, filter: "blur(14px)", scale: 0.97 }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0, filter: "blur(14px)", scale: 0.95 }}
              transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.05, ease: EASE }}
            >
              <ProductCard p={p} lang={lang} system={system} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
}
