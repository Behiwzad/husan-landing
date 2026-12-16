import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft, Check, Icon } from "@/components/ui/icons";
import { Mark } from "@/components/brand/Logo";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { intlLocale, isRtl, lp, type Lang } from "@/i18n/path";
import { BentoCell } from "./BentoCell";

type Service = { icon: string; title: string; text: string };
type T = { kicker: string; title: string; accent: string[]; all: string };

/* Labels inside the mini-UIs. Technical names stay in English everywhere. */
const UI: Record<Lang, { accuracy: string; live: string; progress: string; steps: string[]; processed: string; week: string; build: string }> = {
  fa: {
    accuracy: "دقت پیش‌بینی",
    live: "زنده",
    progress: "پیشرفت پروژه",
    steps: ["تهیه RFP", "تحلیل نیازمندی‌ها", "طراحی سیستم", "استقرار و پشتیبانی"],
    processed: "داده پردازش‌شده",
    week: "۷ روز اخیر",
    build: "ساخت موفق · روی سرور مستقر شد",
  },
  en: {
    accuracy: "Forecast accuracy",
    live: "Live",
    progress: "Project progress",
    steps: ["RFP preparation", "Requirements analysis", "System design", "Deployment & support"],
    processed: "Data processed",
    week: "Last 7 days",
    build: "Build passed · deployed",
  },
  ar: {
    accuracy: "دقة التنبؤ",
    live: "مباشر",
    progress: "تقدم المشروع",
    steps: ["إعداد RFP", "تحليل المتطلبات", "تصميم النظام", "النشر والدعم"],
    processed: "البيانات المعالجة",
    week: "آخر ٧ أيام",
    build: "نجح البناء · تم النشر",
  },
  tr: {
    accuracy: "Tahmin doğruluğu",
    live: "Canlı",
    progress: "Proje ilerlemesi",
    steps: ["RFP hazırlığı", "Gereksinim analizi", "Sistem tasarımı", "Kurulum ve destek"],
    processed: "İşlenen veri",
    week: "Son 7 gün",
    build: "Derleme başarılı · yayında",
  },
};

const TAGS = ["Machine Learning", "IoT", "RFP", "Computer Vision", "Big Data", "NLP", "Edge AI", "Cloud", "API", "Dashboards", "DevOps", "Microservices"];

const iv = (i: number) => ({ "--i": i }) as CSSProperties;

export function ServicesBento({ lang, intro, services, t }: { lang: Lang; intro: string; services: Service[]; t: T }) {
  const ui = UI[lang];
  const fmt = (n: number, o?: Intl.NumberFormatOptions) => n.toLocaleString(intlLocale[lang], o);
  const [ai, consult, software, data] = services;

  return (
    <section className="sec">
      <Container>
        <SectionHeading kicker={t.kicker} title={t.title} accent={t.accent} />

        <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {/* ── hero: AI, beam network into the Husan core ── */}
          <BentoCell className="bcell--hero md:col-span-2 lg:row-span-2">
            <div className="vis rev bstage bstage--grid relative m-3 mb-0 flex flex-1 items-center overflow-hidden" style={iv(0)}>
              <span aria-hidden className="absolute top-3 font-mono text-[0.6rem] text-ink-400 ltr:right-4 rtl:left-4" dir="ltr">husan.ai / inference</span>
              <BeamNetwork />
              <div className="b-chip amb absolute top-3 flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-xs font-bold shadow-[0_0_0_1px_var(--hair),0_6px_16px_-10px_rgb(25_22_22/0.25)] ltr:left-3 rtl:right-3">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-ok-500/60" />
                  <span className="relative size-2 rounded-full bg-ok-500" />
                </span>
                {ui.accuracy}
                <bdi dir="ltr" className="tabular-nums text-brand-500">{fmt(0.942, { style: "percent", maximumFractionDigits: 1 })}</bdi>
              </div>
            </div>
            <CellText i={1} title={ai.title} text={ai.text} icon={ai.icon} />
          </BentoCell>

          {/* ── consulting: delivery checklist on a sky stage ── */}
          <BentoCell className="lg:row-span-2">
            <div className="vis rev bstage bstage--sky relative m-3 mb-0 h-[16.5rem] overflow-hidden px-4 pt-5" style={iv(1)} aria-hidden>
              <span className="absolute bottom-3 z-10 rotate-[-6deg] rounded-md bg-[#fde68a] px-2.5 py-1.5 font-mono text-[0.62rem] font-bold text-[#713f12] shadow-[0_6px_14px_-8px_rgb(113_63_18/0.5)] ltr:right-4 rtl:left-4" dir="ltr">
                RFP v2.1
              </span>
              <div className="relative rounded-2xl bg-paper p-4 shadow-[0_0_0_1px_rgb(37_99_235/0.10),0_14px_28px_-18px_rgb(30_64_175/0.35)]">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{ui.progress}</span>
                  <span className="flex -space-x-1.5 rtl:space-x-reverse" dir="ltr">
                    {["#2563eb", "#f59e0b", "#f50031"].map((c, i) => (
                      <span key={c} className="size-5 rounded-full ring-2 ring-white" style={{ background: c, opacity: 1 - i * 0.08 }} />
                    ))}
                    <span className="flex size-5 items-center justify-center rounded-full bg-ink-100 text-[0.55rem] text-ink-600 ring-2 ring-white">+4</span>
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#dbeafe]">
                  <div className="b-progress amb h-full rounded-full bg-[#2563eb] rtl:[--origin:right]" />
                </div>
                <ul className="mt-4 space-y-2.5">
                  {ui.steps.map((s, i) => (
                    <li key={s} className="amb flex items-center gap-2.5 text-[0.8rem] text-ink-700">
                      <span className="b-box flex size-[1.1rem] shrink-0 items-center justify-center rounded-md border" style={iv(i)}>
                        <svg viewBox="0 0 12 12" className="size-2.5" fill="none">
                          <path className="b-tick" style={iv(i)} pathLength={1} d="M2.5 6.4 5 8.8 9.6 3.6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <CellText i={2} title={consult.title} text={consult.text} icon={consult.icon} />
          </BentoCell>

          {/* ── big data: live chart on a mint stage ── */}
          <BentoCell className="lg:row-span-2">
            <div className="vis rev bstage bstage--mint relative m-3 mb-0 h-[16.5rem] overflow-hidden px-4 pt-5" style={iv(2)} aria-hidden>
              <div dir="ltr" className="relative rounded-2xl bg-paper p-4 shadow-[0_0_0_1px_rgb(0_167_76/0.12),0_14px_28px_-18px_rgb(4_120_87/0.35)]">
                <div className="flex items-start justify-between" dir={isRtl(lang) ? "rtl" : "ltr"}>
                  <div>
                    <p className="text-[0.7rem] text-ink-500">{ui.processed}</p>
                    <p className="mt-0.5 text-xl font-extrabold tabular-nums">
                      <bdi dir="ltr">{fmt(2.4, { maximumFractionDigits: 1 })}</bdi> <span className="text-xs font-bold text-ink-500">TB</span>
                    </p>
                  </div>
                  <span className="rounded-full bg-ok-500/10 px-2 py-0.5 text-[0.7rem] font-bold text-ok-500">
                    <bdi dir="ltr">+{fmt(38)}%</bdi>
                  </span>
                </div>
                <LiveChart />
                <div className="mt-1 flex justify-between font-mono text-[0.58rem] text-ink-400">
                  {Array.from({ length: 7 }, (_, i) => (
                    <span key={i}>{fmt(i + 1)}</span>
                  ))}
                </div>
                <div className="mt-3 flex h-8 items-end gap-1">
                  {Array.from({ length: 16 }, (_, i) => (
                    <span key={i} className="b-bar amb flex-1 rounded-sm bg-[#bbf0d3] last:bg-ok-500" style={{ ...iv(i), height: `${40 + ((i * 37) % 60)}%` }} />
                  ))}
                </div>
              </div>
            </div>
            <CellText i={3} title={data.title} text={data.text} icon={data.icon} />
          </BentoCell>

          {/* ── custom software: dark editor stretches to the row height, text below ── */}
          <BentoCell className="md:col-span-2">
            <div className="vis rev bstage bstage--night relative m-3 mb-0 flex min-h-[13rem] flex-1 flex-col overflow-hidden px-4 pt-4" style={iv(3)}>
              <Editor />
              <div className="b-toast absolute bottom-12 flex items-center gap-2 rounded-xl bg-paper px-3 py-2 text-xs font-bold text-ink-950 shadow-[0_10px_24px_-12px_rgb(0_0_0/0.5)] ltr:right-6 rtl:left-6">
                <span className="flex size-4 items-center justify-center rounded-full bg-ok-500 text-white"><Check className="size-2.5" /></span>
                {ui.build}
              </div>
            </div>
            <CellText i={4} title={software.title} text={software.text} icon={software.icon} />
          </BentoCell>

          {/* ── intro (inverted): tag rails + CTA ── */}
          <BentoCell className="bcell--night md:col-span-2">
            <div aria-hidden className="pointer-events-none absolute -top-24 size-72 rounded-full bg-brand-500/25 blur-[90px] ltr:-right-16 rtl:-left-16" />
            <div className="rev relative space-y-2 overflow-hidden pt-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" style={iv(4)} aria-hidden>
              <Rail tags={TAGS} />
              <Rail tags={[...TAGS].reverse()} rev />
            </div>
            <div className="rev relative mt-auto p-6 pt-8 sm:p-7" style={iv(5)}>
              <p className="max-w-[62ch] text-[0.92rem] leading-8 text-white/70">{intro}</p>
              <Link href={lp(lang, "/services")} className="group mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink-950 transition-colors hover:bg-brand-500 hover:text-white">
                {t.all}
                <ArrowLeft className="size-4 transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
              </Link>
            </div>
          </BentoCell>
        </div>
      </Container>
    </section>
  );
}

function CellText({ i, title, text, icon, className = "" }: { i: number; title: string; text: string; icon: string; className?: string }) {
  return (
    <div className={`rev relative p-6 sm:p-7 ${className}`} style={iv(i)}>
      <h3 className="flex items-center gap-2.5 text-lg font-extrabold">
        <span className="duo-brand flex size-8 items-center justify-center rounded-xl bg-ink-100 text-ink-900">
          <Icon name={icon} className="size-4" />
        </span>
        {title}
      </h3>
      <p className="mt-2.5 text-[0.9rem] leading-7 text-ink-600">{text}</p>
    </div>
  );
}

/* Nodes around the core, in a 400×250 frame. */
const NODES: { x: number; y: number; icon: string; label: string }[] = [
  { x: 70, y: 56, icon: "energy", label: "meters" },
  { x: 44, y: 150, icon: "video", label: "vision" },
  { x: 122, y: 218, icon: "voice", label: "speech" },
  { x: 330, y: 56, icon: "chart", label: "forecast" },
  { x: 356, y: 150, icon: "water", label: "iot" },
  { x: 278, y: 218, icon: "files", label: "docs" },
];
const HUB = { x: 200, y: 128 };

function BeamNetwork() {
  return (
    <div dir="ltr" className="relative mx-auto aspect-[400/250] w-[92%] max-w-[34rem]" aria-hidden>
      <svg viewBox="0 0 400 250" className="absolute inset-0 size-full overflow-visible" fill="none">
        {NODES.map((n, i) => {
          const d = `M${n.x} ${n.y} Q${(n.x + HUB.x) / 2} ${n.y} ${HUB.x} ${HUB.y}`;
          return (
            <g key={i}>
              <path d={d} stroke="var(--color-ink-300)" strokeWidth="1" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
              <path d={d} className="b-beam amb" style={iv(i)} pathLength={100} stroke="var(--color-brand-500)" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </g>
          );
        })}
        <g className="amb">
          <circle className="b-ring" cx={HUB.x} cy={HUB.y} r="30" stroke="var(--color-brand-500)" strokeWidth="1" />
          <circle className="b-ring" cx={HUB.x} cy={HUB.y} r="30" stroke="var(--color-brand-500)" strokeWidth="1" />
        </g>
      </svg>
      <div className="absolute flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper shadow-[0_0_0_1px_var(--hair),0_12px_30px_-12px_rgb(245_0_49/0.45)]" style={{ left: `${(HUB.x / 400) * 100}%`, top: `${(HUB.y / 250) * 100}%` }}>
        <Mark className="size-10" />
      </div>
      {NODES.map((n, i) => (
        <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(n.x / 400) * 100}%`, top: `${(n.y / 250) * 100}%` }}>
          <div className="b-node amb duo-brand flex size-10 items-center justify-center rounded-xl bg-paper text-ink-800 shadow-[0_0_0_1px_var(--hair),0_6px_14px_-8px_rgb(25_22_22/0.25)]" style={iv(i)}>
            <Icon name={n.icon} className="size-[1.1rem]" />
          </div>
          <span className="absolute left-1/2 top-full mt-1.5 hidden -translate-x-1/2 font-mono text-[0.58rem] text-ink-400 sm:block">{n.label}</span>
        </div>
      ))}
    </div>
  );
}

function LiveChart() {
  const line = "M0 70 C 22 66 30 52 52 54 S 86 70 108 50 S 150 30 170 36 S 205 18 230 10";
  return (
    <svg viewBox="0 0 230 80" className="mt-3 h-20 w-full overflow-visible" fill="none">
      <defs>
        <linearGradient id="bento-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-brand-500)" stopOpacity="0.18" />
          <stop offset="1" stopColor="var(--color-brand-500)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 45, 70].map((y) => (
        <line key={y} x1="0" x2="230" y1={y} y2={y} stroke="var(--color-ink-100)" vectorEffect="non-scaling-stroke" />
      ))}
      <g className="amb">
        <path className="b-area" d={`${line} L230 80 L0 80 Z`} fill="url(#bento-area)" />
        <path className="b-draw" pathLength={1} d={line} stroke="var(--color-brand-500)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <circle className="b-dot" cx="230" cy="10" r="3.5" fill="var(--color-brand-500)" />
      </g>
    </svg>
  );
}

function Editor() {
  const k = "text-[#ff7a93]";
  const f = "text-[#8ab4ff]";
  const st = "text-[#7ee2a8]";
  const lines: ReactNode[] = [
    <><span className={k}>const</span> model = <span className={k}>await</span> husan.<span className={f}>train</span>({"{"}</>,
    <>{"  "}data: <span className={st}>&quot;meters-2026&quot;</span>,</>,
    <>{"  "}target: <span className={st}>&quot;usage&quot;</span>,</>,
    <>{"}"});</>,
    <><span className={f}>deploy</span>(model, {"{"} region: <span className={st}>&quot;tabriz&quot;</span> {"}"});</>,
  ];
  return (
    <div dir="ltr" className="flex flex-1 flex-col overflow-hidden rounded-t-xl bg-ink-900 shadow-[0_0_0_1px_rgb(255_255_255/0.08)]" aria-hidden>
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-2.5">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="ms-3 rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[0.64rem] text-white/60">forecast.ts</span>
      </div>
      <pre className="flex-1 px-4 py-3 font-mono text-[0.72rem] leading-6 text-white/75">
        {lines.map((l, i) => (
          <div key={i} className={`relative flex w-max gap-4 ${i === 4 ? "-mx-4 w-auto bg-white/[0.04] px-4" : ""}`}>
            <span className="w-3 text-end text-white/25">{i + 1}</span>
            <span className="relative">
              {l}
              <span className={`b-type amb absolute -inset-x-0.5 inset-y-0 ${i === 4 ? "bg-[#2a2626]" : "bg-ink-900"}`} style={iv(i)} />
            </span>
          </div>
        ))}
        <div className="flex gap-4">
          <span className="w-3 text-end text-white/25">{lines.length + 1}</span>
          <span className="b-caret amb mt-1 h-4 w-[2px] bg-[#ff7a93]" />
        </div>
      </pre>
      <div className="flex items-center gap-3 border-t border-white/[0.06] px-4 py-1.5 font-mono text-[0.6rem] text-white/45">
        <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-ok-500" />main</span>
        <span>TypeScript</span>
        <span className="ms-auto">UTF-8</span>
      </div>
    </div>
  );
}

function Rail({ tags, rev = false }: { tags: string[]; rev?: boolean }) {
  return (
    <div className={`b-rail amb ${rev ? "b-rail--rev" : ""}`}>
      {[...tags, ...tags].map((tag, i) => (
        <span key={i} className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/80" dir="ltr">
          {tag}
        </span>
      ))}
    </div>
  );
}
