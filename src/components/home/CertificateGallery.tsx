"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "@/components/ui/icons";
import { Reveal } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";

const EASE = [0.2, 0.8, 0.2, 1] as const;

type Item = { src: string; alt: string };
type Labels = { open: string; close: string; prev: string; next: string };

const noop = () => () => {};

/** Certificate thumbnails with a full-size lightbox. */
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
      {/* fanned "papers on a desk"; hover spreads them, click opens the lightbox */}
      <div className="cert-fan group/fan relative mx-auto h-[clamp(15rem,40vw,27rem)] w-full max-w-4xl">
        {items.map((it, i) => {
          const off = i - (items.length - 1) / 2;
          return (
            <Reveal
              key={it.src}
              delay={0.15 + Math.abs(off) * 0.12}
              y={40}
              blur={16}
              className="absolute left-1/2 top-1/2 w-[clamp(8.5rem,24vw,15.5rem)] -translate-x-1/2 -translate-y-1/2"
              style={{ zIndex: 10 - Math.abs(off) * 2 }}
            >
              <button
                type="button"
                onClick={() => {
                  setDirn(1);
                  setOpen(i);
                }}
                aria-label={`${labels.open}: ${it.alt}`}
                className="cert-paper group relative block w-full cursor-zoom-in rounded-xl bg-paper p-1.5 focus-visible:outline-2 focus-visible:outline-brand-500 sm:rounded-2xl sm:p-2"
                style={{ "--off": off } as React.CSSProperties}
              >
                <SmartImage src={it.src} alt={it.alt} className="aspect-[3/4] rounded-lg bg-white" imgClassName="object-contain" />
                <span className="pointer-events-none absolute end-2.5 bottom-2.5 flex size-8 items-center justify-center rounded-full bg-ink-950 text-snow opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn className="size-3.5" />
                </span>
              </button>
            </Reveal>
          );
        })}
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
