"use client";

import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Quote } from "@/components/ui/icons";

type C = { name: string; period: string; project: string; text: string };

/** Draggable project/testimonial rail; drag velocity becomes motion blur. */
export function CustomersCarousel({ items, rtl }: { items: C[]; rtl: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);
  const x = useMotionValue(0);
  const v = useVelocity(x);
  const blurPx = useSpring(useTransform(v, [-3000, 0, 3000], [10, 0, 10]), { stiffness: 300, damping: 40 });
  const filter = useTransform(blurPx, (b) => `blur(${b.toFixed(1)}px)`);

  useEffect(() => {
    const measure = () => {
      if (track.current && wrap.current) {
        const l = Math.max(0, track.current.scrollWidth - wrap.current.clientWidth);
        setLimit(l);
        x.set(rtl ? -l : 0); // RTL starts at the right edge
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [x, rtl]);

  return (
    <div ref={wrap} className="overflow-hidden" dir="ltr">
      {/* RTL: first card sits at the right edge; drag right to reveal more */}
      <motion.div
        ref={track}
        drag="x"
        dragConstraints={{ left: -limit, right: 0 }}
        dragElastic={0.08}
        style={{ x, filter }}
        className={`flex w-max cursor-grab gap-4 ${rtl ? "flex-row-reverse" : ""} pe-5 ps-5 active:cursor-grabbing sm:pe-8`}
      >
        {items.map((c, i) => (
          <motion.article
            key={c.name}
            dir={rtl ? "rtl" : "ltr"}
            initial={{ opacity: 0, y: 40, filter: "blur(14px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex w-[19rem] shrink-0 select-none flex-col rounded-[2rem] bg-white/[0.05] p-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] sm:w-[24rem]"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-400">
                <Quote className="size-[1.1rem]" />
              </span>
              {c.period && <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">{c.period}</span>}
            </div>
            <p className="mt-5 flex-1 text-[0.86rem] leading-7 text-white/70">{c.text}</p>
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="font-bold text-white">{c.name}</p>
              <p className="text-xs text-brand-300">{c.project}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
