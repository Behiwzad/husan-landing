"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const TILT = ["-rotate-6 translate-y-6", "rotate-0 z-10", "rotate-6 translate-y-6"];

type Item = { src: string; alt: string };
type Labels = { open: string; close: string; prev: string; next: string };

const noop = () => () => {};

/** Fanned certificate cards; clicking one opens a full-size lightbox. */
export function CertificateGallery({ items, labels, rtl }: { items: Item[]; labels: Labels; rtl: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const [dirn, setDirn] = useState(1);
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  const go = useCallback(
    (step: number) => {
      setDirn(step);
      setOpen((i) => (i === null ? i : (i + step + items.length) % items.length));
    },
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      // in RTL the "next" item sits to the left
      if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
    };
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, rtl]);

  const cur = open === null ? null : items[open];
  const multi = items.length > 1;

  return (
    <>
      <div className="mt-16 flex items-start justify-center">
        {items.map((it, i) => (
          <Reveal key={it.src} delay={i * 0.12} y={60} blur={18} className={`-mx-6 w-[38%] max-w-[19rem] sm:-mx-4 ${TILT[i % TILT.length]}`}>
            <button
              type="button"
              onClick={() => {
                setDirn(1);
                setOpen(i);
              }}
              aria-label={`${labels.open}: ${it.alt}`}
              className="group relative block w-full cursor-zoom-in rounded-[1.5rem] bg-paper p-2 shadow-[0_0_0_1px_var(--hair),0_24px_49px_-21px_rgb(25_22_22/0.18)] transition-transform duration-500 hover:-translate-y-3 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-brand-500"
            >
              <SmartImage src={it.src} alt={it.alt} className="aspect-[3/4] rounded-[1.1rem] bg-ink-100" imgClassName="object-contain" />
              <span className="pointer-events-none absolute inset-2 flex items-center justify-center rounded-[1.1rem] bg-night/0 opacity-0 transition-all duration-500 group-hover:bg-night/25 group-hover:opacity-100">
                <span className="flex size-12 items-center justify-center rounded-full bg-paper/90 text-ink-950 backdrop-blur">
                  <ZoomIn className="size-5" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {cur && (
              <motion.div
                key="cert-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={cur.alt}
                data-lenis-prevent
                className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                {/* backdrop */}
                <button
                  type="button"
                  aria-label={labels.close}
                  onClick={() => setOpen(null)}
                  className="absolute inset-0 cursor-zoom-out bg-[rgb(14_12_12/0.72)] backdrop-blur-xl"
                />

                {/* image */}
                <AnimatePresence mode="popLayout" initial={false} custom={dirn}>
                  <motion.figure
                    key={cur.src}
                    className="relative flex max-h-full max-w-full flex-col items-center"
                    initial={{ opacity: 0, scale: 0.92, y: 30, x: (rtl ? -60 : 60) * dirn, filter: "blur(18px)" }}
                    animate={{ opacity: 1, scale: 1, y: 0, x: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                    exit={{ opacity: 0, scale: 0.94, x: (rtl ? 60 : -60) * dirn, filter: "blur(18px)" }}
                    transition={{ duration: 0.55, ease: EASE }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cur.src}
                      alt={cur.alt}
                      className="max-h-[calc(100dvh-8rem)] w-auto max-w-[min(92vw,56rem)] rounded-[1.25rem] bg-white object-contain shadow-[0_36px_84px_-28px_rgb(0_0_0/0.18)]"
                    />
                    <figcaption className="mt-4 flex items-center gap-3 text-sm text-white/70">
                      {cur.alt}
                      {multi && (
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs tabular-nums text-white/60" dir="ltr">
                          {(open ?? 0) + 1} / {items.length}
                        </span>
                      )}
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>

                {/* controls */}
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  aria-label={labels.close}
                  className="absolute end-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-brand-500 sm:end-6 sm:top-6"
                >
                  <X className="size-5" />
                </button>
                {multi && (
                  <>
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      aria-label={labels.prev}
                      className="absolute start-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:start-6"
                    >
                      {rtl ? <ChevronRight className="size-5" /> : <ChevronLeft className="size-5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      aria-label={labels.next}
                      className="absolute end-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:end-6"
                    >
                      {rtl ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
