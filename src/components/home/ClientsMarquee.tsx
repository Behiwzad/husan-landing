import { Mark } from "@/components/brand/Logo";

export function ClientsMarquee({ names, aria, trusted, dir }: { names: string[]; aria: string; trusted: string[]; dir: "rtl" | "ltr" }) {
  const half = [...names, ...names];
  const row = [...half, ...half];
  return (
    <section aria-label={aria} className="relative py-10">
      <p className="mb-6 text-center text-sm text-ink-500">
        {trusted[0]} <span className="font-bold text-brand-500" dir="ltr">{trusted[1]}</span> {trusted[2]}
      </p>
      <div className="fade-x overflow-hidden" dir="ltr">
        <div className="flex w-max animate-marquee gap-3 [--marquee-duration:45s] hover:[animation-play-state:paused]">
          {row.map((n, i) => (
            <span
              key={i}
              dir={dir}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full bg-ink-100 px-5 py-2.5 text-[0.95rem] font-semibold text-ink-600"
            >
              <Mark small className="size-4 text-ink-300" />
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
