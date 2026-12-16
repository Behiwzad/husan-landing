import { Award, CalendarDays, Lightbulb, Users } from "@/components/ui/icons";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { SmartImage } from "@/components/ui/SmartImage";
import { getDict, intlLocale, isRtl, type Lang } from "@/i18n";

export function AboutStats({ lang, text, productCount }: { lang: Lang; text: string; productCount: number }) {
  const t = getDict(lang).about;
  const loc = intlLocale[lang];
  return (
    <section className="sec sec--tone bg-ink-50">
      <Container>
        <SectionHeading kicker={t.kicker} title={t.title} accent={t.accent} />

        <div className="mt-14 grid gap-3 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="flex flex-col gap-6 rounded-[2rem] bg-paper p-7 shadow-[0_0_0_1px_var(--hair)] sm:p-9">
            <SmartImage src="/images/home/about-team.webp" alt={t.imgAlt} className="aspect-[16/9] rounded-[1.5rem]" />
            <p className="text-[0.97rem] leading-8 text-ink-700">{text}</p>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-3" gap={0.08}>
            <Stat icon={<Users className="size-5" />} big={<span dir="ltr"><NumberTicker locale={loc} value={176} {...(isRtl(lang) ? { prefix: "+" } : { suffix: "+" })} /></span>} label={t.clients} highlight deco={<RingsDeco />} />
            <Stat icon={<Award className="size-5" />} big={t.kb} label={t.kbLabel} word deco={<SealDeco />} />
            <Stat icon={<CalendarDays className="size-5" />} big={<NumberTicker locale={loc} value={t.since} />} label={t.sinceLabel} deco={<TimelineDeco />} />
            <Stat icon={<Lightbulb className="size-5" />} big={<NumberTicker locale={loc} value={productCount} />} label={t.productsLabel} deco={<GridDeco />} />
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

function Stat({ icon, big, label, highlight, word, deco }: { icon: React.ReactNode; big: React.ReactNode; label: string; highlight?: boolean; word?: boolean; deco?: React.ReactNode }) {
  return (
    <div
      className={`group relative flex h-full min-h-[10.5rem] flex-col justify-between overflow-hidden rounded-[1.75rem] p-5 [container-type:inline-size] sm:min-h-[12.5rem] sm:p-6 ${
        highlight ? "bg-brand-500 text-snow" : "bg-paper shadow-[0_0_0_1px_var(--hair)]"
      }`}
    >
      <div aria-hidden className={`stat-deco pointer-events-none absolute inset-0 ${highlight ? "text-white" : "text-ink-950"}`}>{deco}</div>
      <span className={`relative flex size-10 items-center justify-center rounded-2xl ${highlight ? "bg-white/15" : "bg-ink-100 text-brand-500"}`}>{icon}</span>
      <div className="relative">
        {/* sized to the card's own width so it never wraps or overflows */}
        <p className="whitespace-nowrap font-black leading-none tracking-tight" style={{ fontSize: word ? "clamp(1.35rem, 15cqi, 2.6rem)" : "clamp(1.9rem, 22cqi, 3.2rem)" }}>
          {big}
        </p>
        <p className={`mt-2 text-[0.78rem] leading-5 [text-wrap:balance] sm:text-sm ${highlight ? "text-white/80" : "text-ink-500"}`}>{label}</p>
      </div>
    </div>
  );
}

/*
 * Full-card patterns, one per stat. Each fills the card (viewBox "slice"),
 * fades out toward the text at the bottom (.stat-deco mask) and moves slowly.
 */
const svgProps = { viewBox: "0 0 240 260", preserveAspectRatio: "xMidYMid slice", className: "size-full rtl:-scale-x-100", fill: "none" } as const;

/* customers: a few rings from the corner, one small dot drifting on each */
const RingsDeco = () => (
  <svg {...svgProps}>
    {Array.from({ length: 7 }, (_, i) => (
      <circle key={i} cx="240" cy="0" r={40 + i * 34} stroke="currentColor" strokeOpacity="0.34" strokeWidth="0.8" />
    ))}
    {[74, 142, 210].map((r, i) => {
      const a = Math.PI / 2 + (0.3 + i * 0.22) * (Math.PI / 2);
      return (
        <g key={r} className="deco-orbit" style={{ animationDuration: `${60 + i * 20}s`, animationDirection: i % 2 ? "reverse" : "normal" }}>
          <circle cx={240 + r * Math.cos(a)} cy={r * Math.sin(a)} r="2.6" fill="currentColor" fillOpacity="0.8" />
        </g>
      );
    })}
  </svg>
);

/* knowledge-based: a light guilloche rosette, turning very slowly */
const SealDeco = () => (
  <svg {...svgProps}>
    <g className="deco-spin" style={{ transformOrigin: "168px 74px" }}>
      {Array.from({ length: 20 }, (_, i) => {
        const a = (i / 20) * Math.PI * 2;
        return <circle key={i} cx={168 + 58 * Math.cos(a)} cy={74 + 58 * Math.sin(a)} r="58" stroke="currentColor" strokeOpacity="0.07" strokeWidth="0.6" />;
      })}
    </g>
  </svg>
);

/* since 1399: sparse activity grid, a little busier toward the present */
const rnd = (i: number) => ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
const TimelineDeco = () => (
  <svg {...svgProps}>
    {Array.from({ length: 12 * 13 }, (_, i) => {
      const col = i % 12;
      const row = Math.floor(i / 12);
      const level = (col / 11) * 0.6 + rnd(i) * 0.4;
      if (level < 0.35) return null;
      const hot = level > 0.95;
      return (
        <rect key={i} x={6 + col * 20} y={6 + row * 20} width="12" height="12" rx="3"
          fill={hot ? "var(--color-brand-500)" : "currentColor"} fillOpacity={hot ? 0.22 : 0.025 + (level - 0.35) * 0.08} />
      );
    })}
  </svg>
);

/* products: a few circuit traces, one soft pulse */
const TRACES = ["M0 40H80V90H150V30H240", "M0 130H50V170H140V200H240", "M170 0V60H210V150H240"];
const NODES: [number, number][] = [[80, 40], [150, 90], [150, 30], [50, 130], [140, 170], [170, 60], [210, 150]];
const GridDeco = () => (
  <svg {...svgProps}>
    {TRACES.map((d, i) => (
      <path key={i} d={d} stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.9" strokeLinejoin="round" />
    ))}
    <path d={TRACES[0]} pathLength={100} className="deco-flow" stroke="var(--color-brand-500)" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
    {NODES.map(([x, y], i) => (
      <rect key={i} x={x - 3.5} y={y - 3.5} width="7" height="7" rx="2" fill="var(--paper)" stroke="currentColor" strokeOpacity="0.18" />
    ))}
  </svg>
);
