"use client";

import { useEffect, useRef } from "react";

const INSET = 4; // gap at top and bottom of the viewport

/** A lone red scroll thumb over the page; the native scrollbar is hidden. Draggable. */
export function ScrollThumb() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const doc = document.documentElement;
    let frame = 0;
    let h = 0;

    const measure = () => {
      const vh = window.innerHeight;
      const sh = doc.scrollHeight;
      const track = vh - INSET * 2;
      if (sh <= vh + 1) {
        el.style.opacity = "0";
        return { track, max: 0 };
      }
      h = Math.max(40, (vh / sh) * track);
      el.style.opacity = "1";
      el.style.height = `${h}px`;
      return { track, max: sh - vh };
    };

    const paint = () => {
      frame = 0;
      const { track, max } = measure();
      if (!max) return;
      const y = INSET + (window.scrollY / max) * (track - h);
      el.style.transform = `translate3d(0, ${y}px, 0)`;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    // drag the thumb to scroll
    let startY = 0;
    let startScroll = 0;
    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.dataset.drag = "";
      startY = e.clientY;
      startScroll = window.scrollY;
    };
    const onMove = (e: PointerEvent) => {
      if (!el.hasPointerCapture(e.pointerId)) return;
      const { track, max } = measure();
      const ratio = max / Math.max(1, track - h);
      window.scrollTo({ top: startScroll + (e.clientY - startY) * ratio, behavior: "instant" });
    };
    const onUp = (e: PointerEvent) => {
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      delete el.dataset.drag;
    };

    const ro = new ResizeObserver(queue);
    ro.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return <div ref={ref} aria-hidden className="scroll-thumb" style={{ opacity: 0 }} />;
}
