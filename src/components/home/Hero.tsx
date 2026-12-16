"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { BlurText } from "@/components/motion/Reveal";
import { Button, Chip } from "@/components/ui/primitives";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Dict } from "@/i18n";
import { lp, type Lang } from "@/i18n/path";
import { ProductWheel, type WheelItem } from "./ProductWheel";

const EASE = [0.2, 0.8, 0.2, 1] as const;

type HeroText = Dict["hero"];

export function Hero({ lang, lead, items, t, wheel }: { lang: Lang; lead: string; items: WheelItem[]; t: HeroText; wheel: { view: string; prev: string; next: string; hint: string } }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const skyY = useTransform(p, [0, 1], ["0%", "18%"]);
  const copyY = useTransform(p, [0, 1], [0, -80]);
  const copyBlur = useTransform(p, [0, 0.5], ["blur(0px)", "blur(10px)"]);
  const copyOpacity = useTransform(p, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-32 sm:pt-40">
      {/* sky backdrop */}
      <motion.div style={{ y: reduce ? 0 : skyY }} className="absolute inset-x-0 top-0 -z-10 h-[56rem] [mask-image:linear-gradient(to_bottom,#000_55%,transparent_98%)]" aria-hidden>
        <SmartImage src="/images/home/hero-sky.webp" alt="" className="h-full w-full" decorative priority />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/30 via-paper/10 to-paper" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-paper to-transparent" />
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: copyY, filter: copyBlur, opacity: copyOpacity }}
        className="relative mx-auto flex max-w-4xl flex-col items-center px-5 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
        >
          <Chip>
            <span aria-hidden className="text-xs whitespace-nowrap sm:hidden">{t.chipMobile}</span>
            <span className="sr-only sm:not-sr-only">{t.chip}</span>
          </Chip>
        </motion.div>

        <BlurText
          as="h1"
          immediate
          delay={0.25}
          text={t.title}
          accent={t.accent}
          className="mt-6 text-[clamp(2.6rem,7.4vw,5.6rem)] font-black leading-[1.15] tracking-tight text-ink-950"
        />

        <motion.p
          initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
          className="mt-6 max-w-2xl text-[0.98rem] leading-8 text-ink-600 sm:text-[1.0625rem]"
        >
          {lead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Button href={lp(lang, "/services")} arrow>{t.cta}</Button>
          <Button href={lp(lang, "/products")} variant="ghost">{t.cta2}</Button>
        </motion.div>
      </motion.div>

      <ProductWheel lang={lang} items={items} labels={wheel} />
    </section>
  );
}
