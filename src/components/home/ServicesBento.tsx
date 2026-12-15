import Link from "next/link";
import { ArrowLeft } from "@/components/ui/icons";
import { Mark } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/icons";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { lp, num, type Lang } from "@/i18n/path";

type Service = { icon: string; title: string; text: string };

type T = { kicker: string; title: string; accent: string[]; all: string };

export function ServicesBento({ lang, intro, services, t }: { lang: Lang; intro: string; services: Service[]; t: T }) {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading kicker={t.kicker} title={t.title} accent={t.accent} />

        <div className="mt-14 grid gap-3 lg:grid-cols-3">
          {/* intro card with orbit animation */}
          <Reveal className="relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-night p-7 text-white lg:row-span-2">
            <div aria-hidden className="pointer-events-none absolute -top-20 rtl:-right-20 ltr:-left-20 size-72 rounded-full bg-brand-500/25 blur-[90px]" />
            <Orbit icons={services.map((s) => s.icon)} />
            <div className="relative">
              <p className="text-[0.95rem] leading-8 text-white/70">{intro}</p>
              <Link href={lp(lang, "/services")} className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-white">
                {t.all}
                <ArrowLeft className="size-4 transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Stagger className="grid gap-3 sm:grid-cols-2 lg:col-span-2" gap={0.1}>
            {services.map((s, i) => (
              <article
                key={s.title}
                className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-[2rem] bg-ink-100 p-7 transition-colors duration-500 hover:bg-paper hover:shadow-[0_0_0_1px_var(--hair),0_18px_42px_-21px_rgb(25_22_22/0.12)]"
              >
                <div className="dots pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [mask-image:radial-gradient(70%_60%_at_100%_0%,#000,transparent)] group-hover:opacity-100" />
                <div className="relative flex items-center justify-between">
                  <span className="duo-brand flex size-12 items-center justify-center rounded-2xl bg-paper text-ink-900 shadow-[0_0_0_1px_var(--hair)] transition-all duration-500 group-hover:-rotate-6 group-hover:bg-brand-500 group-hover:text-snow">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className="text-sm tabular-nums text-ink-300">{num(i + 1, lang, true)}</span>
                </div>
                <div className="relative">
                  <h3 className="text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-7 text-ink-600">{s.text}</p>
                </div>
              </article>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

function Orbit({ icons }: { icons: string[] }) {
  return (
    <div className="relative mx-auto my-4 flex size-56 items-center justify-center" aria-hidden>
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-8 rounded-full border border-dashed border-white/10" />
      <Mark className="size-20 drop-shadow-[0_0_24px_rgb(245_0_49/0.3)]" />
      <div className="absolute inset-0 animate-[spin_28s_linear_infinite]">
        {icons.map((ic, i) => {
          const a = (i / icons.length) * Math.PI * 2;
          return (
            <span
              key={ic}
              className="absolute flex size-10 items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur"
              style={{ left: `calc(50% + ${Math.cos(a) * 112}px - 20px)`, top: `calc(50% + ${Math.sin(a) * 112}px - 20px)` }}
            >
              <span className="animate-[spin_28s_linear_infinite_reverse]">
                <Icon name={ic} className="size-[1.1rem]" />
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
