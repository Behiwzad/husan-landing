"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

const SPEED = 38; // px per second
const HOVER_SPEED = 0.12; // share of SPEED while a card is hovered

/**
 * Endless, always-moving team rail. Children are rendered twice so the loop
 * is seamless; speed eases down (never to zero) while the pointer is on it.
 */
export function TeamRail({ children, rtl, label }: { children: ReactNode; rtl: boolean; label: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // The loop copy must stay hoverable (so no `inert`), but out of the tab order.
  useEffect(() => {
    copy.current?.querySelectorAll<HTMLElement>("[tabindex], a, button").forEach((el) => (el.tabIndex = -1));
  }, [reduce]);

  useEffect(() => {
    const el = wrap.current;
    const tr = track.current;
    if (!el || !tr || reduce) return;
    let x = 0;
    let v = 1;
    let target = 1;
    let last = 0;
    let id = 0;
    let visible = true;
    const dir = rtl ? 1 : -1;

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const slow = () => (target = HOVER_SPEED);
    const fast = () => (target = 1);
    el.addEventListener("pointerenter", slow);
    el.addEventListener("pointerleave", fast);
    el.addEventListener("focusin", slow);
    el.addEventListener("focusout", fast);

    const tick = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      if (visible && !document.hidden) {
        v += (target - v) * Math.min(1, dt * 4);
        const half = tr.scrollWidth / 2;
        x += dir * SPEED * v * dt;
        if (Math.abs(x) >= half) x += half * -dir;
        tr.style.transform = `translate3d(${x}px,0,0)`;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
      el.removeEventListener("pointerenter", slow);
      el.removeEventListener("pointerleave", fast);
      el.removeEventListener("focusin", slow);
      el.removeEventListener("focusout", fast);
    };
  }, [reduce, rtl]);

  return (
    <div
      ref={wrap}
      role="region"
      aria-label={label}
      className={
        reduce
          ? "no-scrollbar overflow-x-auto"
          : "overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
      }
    >
      <div ref={track} className="flex w-max will-change-transform">
        <div className="flex shrink-0 gap-3 pe-3 sm:gap-4 sm:pe-4">{children}</div>
        {!reduce && (
          <div ref={copy} className="flex shrink-0 gap-3 pe-3 sm:gap-4 sm:pe-4" aria-hidden>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
