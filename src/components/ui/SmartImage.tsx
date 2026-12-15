"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { asset } from "@/lib/asset";

/**
 * Plain <img> that falls back to a branded placeholder slot when the file
 * doesn't exist yet. Every slot path is listed in the image-prompt file on the
 * Desktop — generate the image, drop it at that path, and it appears.
 */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  label,
  priority = false,
  decorative = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  label?: string;
  priority?: boolean;
  /** decorative backdrops fall back to a soft gradient with no slot label */
  decorative?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // catch errors that fired before hydration
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={asset(src)}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className={cn("h-full w-full object-cover", imgClassName)}
        />
      ) : decorative ? (
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,var(--color-brand-50),transparent_70%),linear-gradient(to_bottom,var(--color-ink-50),#fff)]" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-ink-100 via-paper to-brand-50 text-ink-400">
          <div className="absolute inset-2 rounded-[inherit] border-[1.5px] border-dashed border-ink-300" />
          <svg viewBox="0 0 200 200" className="size-10 text-ink-300" aria-hidden>
            <circle cx="100" cy="100" r="84" fill="currentColor" mask="url(#hm-cut-s)" />
          </svg>
          <span className="relative px-4 text-center text-xs" dir="ltr">
            {label ?? src.replace(/^\/images\//, "")}
          </span>
        </div>
      )}
    </div>
  );
}
