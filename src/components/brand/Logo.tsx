import { cn } from "@/lib/cn";

/**
 * Husan mark — from the identity guide:
 * a circle (r 84) with a centre gap (8) and four 135° arcs (r 52 / r 26) subtracted.
 * Below 48px use the simplified mask (`small`).
 */
export function LogoDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <mask id="hm-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <rect width="200" height="200" fill="#fff" />
          <g fill="none" stroke="#000" strokeWidth="8" strokeLinecap="round">
            <path d="M100 48A52 52 0 0 0 63.2 136.8" />
            <path d="M100 152A52 52 0 0 0 136.8 63.2" />
            <path d="M100 74A26 26 0 0 1 118.4 118.4" />
            <path d="M100 126A26 26 0 0 1 81.6 81.6" />
          </g>
          <rect x="96" y="0" width="8" height="200" fill="#000" />
        </mask>
        <mask id="hm-cut-s" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <rect width="200" height="200" fill="#fff" />
          <g fill="none" stroke="#000" strokeWidth="14" strokeLinecap="round">
            <path d="M100 56A44 44 0 0 0 69 131" />
            <path d="M100 144A44 44 0 0 0 131 69" />
          </g>
          <rect x="94" y="0" width="12" height="200" fill="#000" />
        </mask>
      </defs>
    </svg>
  );
}

export function Mark({ className, small = false, title }: { className?: string; small?: boolean; title?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={cn("text-brand-500", className)} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <circle cx="100" cy="100" r="84" fill="currentColor" mask={small ? "url(#hm-cut-s)" : "url(#hm-cut)"} />
    </svg>
  );
}

export function Logo({ className, dark = false, name = "هوسان" }: { className?: string; dark?: boolean; name?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Mark small className="size-7" />
      <span className={cn("font-display text-[1.35rem] font-black tracking-tight", dark ? "text-snow" : "text-ink-950")}>{name}</span>
    </span>
  );
}
