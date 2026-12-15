"use client";

import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { Icon } from "@/components/ui/icons";
import { SmartImage } from "@/components/ui/SmartImage";
import { isRtl, lp, type Lang } from "@/i18n/path";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const R = 820; // wheel radius (px, before responsive scaling)
const CARD_W = 320;
const CARD_H = 252;
const HUB_Y = 28 + CARD_H / 2 + R; // hub sits below the stage so only the top arc shows
const AUTOPLAY_MS = 4200;
const DRAG_DEG_PER_PX = 0.055;

export type WheelItem = { slug: string; short: string; name: string; subtitle: string; category: string; icon: string; desc: string };
type Labels = { view: string; prev: string; next: string; hint: string };

/** wrap an angle to [-180, 180) */
const wrap = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;

/**
 * Products on a rotating wheel. The card at the top is the active one; its name and
 * a short description are shown underneath. Auto-rotates, drag to spin, click a side
 * card to bring it to the top. Rotation speed turns into motion blur.
 */
export function ProductWheel({ lang, items, labels }: { lang: Lang; items: WheelItem[]; labels: Labels }) {
  const rtl = isRtl(lang);
  const n = items.length;
  const step = 360 / n;
  const sign = rtl ? -1 : 1; // RTL: the next product comes in from the left
  const reduce = useReducedMotion();

  const [idx, setIdx] = useState(0); // unbounded, so the wheel always takes the short way round
  const [paused, setPaused] = useState(false);
  const rot = useMotionValue(0);
  const vel = useVelocity(rot);
  const dragBase = useRef(0);
  const dragging = useRef(false);

  const active = ((idx % n) + n) % n;
  const cur = items[active];

  const spinTo = useCallback(
    (i: number) => {
      setIdx(i);
      animate(rot, -sign * i * step, reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 18, mass: 1 });
    },
    [rot, sign, step, reduce],
  );

  const go = useCallback((d: number) => spinTo(idx + d), [idx, spinTo]);

  // bring item k (0..n-1) to the top via the shortest path
  const focus = (k: number) => {
    let d = k - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    spinTo(idx + d);
  };

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [idx, paused, reduce, go]);

  const ViewArrow = rtl ? ChevronLeft : ChevronRight;
  const BackArrow = rtl ? ChevronRight : ChevronLeft;

  return (
    <div
      className="relative mt-14 sm:mt-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* soft glow behind the active card (outside the clipped stage) */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-6 h-56 w-[28rem] max-w-full -translate-x-1/2 rounded-full bg-brand-500/15 blur-[90px]" />

      {/* stage: only the top arc of the wheel is visible */}
      <motion.div
        role="group"
        aria-roledescription="carousel"
        aria-label={labels.hint}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(rtl ? -1 : 1);
          if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
        }}
        onPanStart={() => {
          dragging.current = true;
          rot.stop();
          dragBase.current = rot.get();
        }}
        onPan={(_, info) => rot.set(dragBase.current + info.offset.x * DRAG_DEG_PER_PX)}
        onPanEnd={(_, info) => {
          const projected = rot.get() + info.velocity.x * DRAG_DEG_PER_PX * 0.25;
          spinTo(Math.round(-projected / (sign * step)));
          setTimeout(() => (dragging.current = false), 0);
        }}
        className="relative h-[19rem] cursor-grab touch-pan-y overflow-hidden outline-none active:cursor-grabbing sm:h-[26rem] lg:h-[30rem]"
        dir="ltr"
      >
        <div className="absolute left-1/2 top-0 h-0 w-0 origin-top scale-[0.58] sm:scale-[0.8] lg:scale-100">
          <div className="absolute left-0" style={{ top: HUB_Y }}>
            {items.map((it, i) => (
              <WheelCard
                key={it.slug}
                lang={lang}
                item={it}
                angle={sign * i * step}
                step={step}
                rot={rot}
                vel={vel}
                isActive={i === active}
                reduce={!!reduce}
                onPick={() => {
                  if (!dragging.current) focus(i);
                }}
                dragging={dragging}
              />
            ))}
          </div>
        </div>

        {/* fade the lower arc into the page */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-paper via-paper/70 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[12%] bg-gradient-to-r from-paper to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-[12%] bg-gradient-to-l from-paper to-transparent" />
      </motion.div>

      {/* active product info */}
      <div className="relative mx-auto -mt-6 flex max-w-2xl flex-col items-center px-5 text-center sm:-mt-10">
        <div className="relative min-h-[12rem] w-full sm:min-h-[11rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cur.slug}
              initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
              exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex flex-col items-center"
            >
              <span className="flex items-center gap-2 rounded-full bg-paper/80 px-3 py-1 text-xs text-ink-600 shadow-[0_0_0_1px_var(--hair)] backdrop-blur">
                <Icon name={cur.icon} className="size-3.5 text-brand-500" />
                {cur.category}
              </span>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.75rem)] font-black leading-tight text-ink-950">{cur.short}</h2>
              <p className="mt-1 text-[1.02rem] font-bold text-brand-500">{cur.subtitle}</p>
              <p className="mt-2 line-clamp-2 max-w-xl text-[0.95rem] leading-7 text-ink-600">{cur.desc}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={labels.prev}
            className="flex size-11 items-center justify-center rounded-full bg-paper text-ink-800 shadow-[0_0_0_1px_var(--hair)] transition-colors hover:bg-ink-950 hover:text-paper"
          >
            <BackArrow className="size-5" />
          </button>
          <Link
            href={lp(lang, `/products/${cur.slug}`)}
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink-950 px-5 text-sm font-semibold text-paper transition-colors hover:bg-brand-500 hover:text-snow"
          >
            {labels.view}
            <ArrowLeft className="size-4 transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
          </Link>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={labels.next}
            className="flex size-11 items-center justify-center rounded-full bg-paper text-ink-800 shadow-[0_0_0_1px_var(--hair)] transition-colors hover:bg-ink-950 hover:text-paper"
          >
            <ViewArrow className="size-5" />
          </button>
        </div>

        {/* progress dots */}
        <div className="mt-5 flex items-center gap-1.5" dir={rtl ? "rtl" : "ltr"}>
          {items.map((it, i) => (
            <button
              key={it.slug}
              type="button"
              aria-label={it.short}
              onClick={() => focus(i)}
              className="group flex h-4 items-center"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-brand-500" : "w-1.5 bg-ink-200 group-hover:bg-ink-400"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function WheelCard({
  lang,
  item,
  angle,
  step,
  rot,
  vel,
  isActive,
  reduce,
  onPick,
  dragging,
}: {
  lang: Lang;
  item: WheelItem;
  angle: number;
  step: number;
  rot: MotionValue<number>;
  vel: MotionValue<number>;
  isActive: boolean;
  reduce: boolean;
  onPick: () => void;
  dragging: React.RefObject<boolean>;
}) {
  const rotate = useTransform(rot, (r) => angle + r);
  const dist = useTransform(rot, (r) => Math.abs(wrap(angle + r)) / step); // 0 = top
  const scale = useTransform(dist, (d) => 1 - Math.min(d, 2.5) * 0.09);
  const opacity = useTransform(dist, (d) => 1 - Math.min(Math.max(d - 2, 0), 1));
  // depth blur for far cards + motion blur from spin speed
  const filter = useTransform([dist, vel], ([d, v]: number[]) => {
    const b = (reduce ? 0 : Math.min(Math.abs(v) / 45, 7)) + Math.max(d - 0.6, 0) * 1.6;
    return b < 0.15 ? "none" : `blur(${b.toFixed(1)}px)`;
  });
  const z = useTransform(dist, (d) => 100 - Math.round(d * 10));

  const face = (
    <div className="relative rounded-[1.9rem] bg-night p-1.5 [&_img]:pointer-events-none [&_img]:select-none shadow-[0_24px_56px_-21px_rgb(25_22_22/0.18),inset_0_1px_0_rgb(255_255_255/0.08)]">
      {/* device top bar */}
      <div className="flex items-center gap-1 px-3 pb-1 pt-0.5" dir="ltr">
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
      </div>
      <div className="relative overflow-hidden rounded-[1.45rem]" style={{ height: CARD_H - 34 }}>
        <SmartImage src={`/images/products/${item.slug}/cover.webp`} alt={item.short} className="h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-night/85 via-night/40 to-transparent p-3 pt-10 text-white" dir={lang === "fa" ? "rtl" : "ltr"}>
          <span className="flex size-7 items-center justify-center rounded-lg bg-white/15 backdrop-blur">
            <Icon name={item.icon} className="size-3.5" />
          </span>
          <span className="text-[0.95rem] font-extrabold">{item.short}</span>
        </div>
      </div>
      {isActive && <span aria-hidden className="pointer-events-none absolute -inset-[3px] rounded-[2.1rem] ring-2 ring-brand-500/70" />}
    </div>
  );

  return (
    <motion.div className="absolute left-0 top-0 h-0 w-0" style={{ rotate, zIndex: z }}>
      <motion.div
        className="absolute"
        style={{ width: CARD_W, left: -CARD_W / 2, top: -R - CARD_H / 2, scale, opacity, filter }}
      >
        {isActive ? (
          <Link
            href={lp(lang, `/products/${item.slug}`)}
            draggable={false}
            onClick={(e) => dragging.current && e.preventDefault()}
            className="block select-none"
          >
            {face}
          </Link>
        ) : (
          <button type="button" tabIndex={-1} aria-hidden onClick={onPick} className="block w-full select-none text-start">
            {face}
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}
