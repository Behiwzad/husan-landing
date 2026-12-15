"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[var(--hair)] rounded-[2rem] bg-paper px-2 shadow-[0_0_0_1px_var(--hair)] sm:px-4">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center gap-4 px-3 py-5 text-start"
            >
              <span className="flex-1 text-[0.98rem] font-bold leading-7">{it.q}</span>
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-500",
                  isOpen ? "rotate-45 bg-brand-500 text-white" : "bg-ink-100 text-ink-700",
                )}
              >
                <Plus className="size-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0, filter: "blur(8px)" }}
                  animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
                  exit={{ height: 0, opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-3 pb-6 text-[0.93rem] leading-8 text-ink-600">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
