"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Bento cell shell: marks itself `.seen` once (reveal) and `.live` while on
 * screen (ambient loops run only then).
 */
export function BentoCell({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        el.classList.toggle("live", e.isIntersecting);
        if (e.isIntersecting) el.classList.add("seen");
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article ref={ref} className={cn("bcell flex flex-col", className)}>
      {children}
    </article>
  );
}
