"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { Children, type ReactNode } from "react";

const EASE = [0.2, 0.8, 0.2, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  blur?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "article" | "span";
};

/** Fade + rise + motion-blur in when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, blur = 14, once = true, as = "div", ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={reduce ? { opacity: 0 } : { opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      viewport={{ once, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Staggers its direct children with the same blur-in. */
export function Stagger({
  children,
  className,
  gap = 0.08,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {Children.map(children, (child) => (
        <motion.div
          className="h-full"
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 32, filter: "blur(12px)", scale: 0.98 },
            show: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1, transition: { duration: 0.85, ease: EASE }, transitionEnd: { filter: "none" } },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

/** Word-by-word motion-blur headline. Pass `accent` words to colour them brand red. */
export function BlurText({
  text,
  className,
  delay = 0,
  accent = [],
  as = "h2",
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  accent?: string[];
  as?: "h1" | "h2" | "h3" | "p";
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = motion[as] as typeof motion.h2;
  const anim = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <Tag
      className={className}
      initial="hidden"
      {...anim}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={`inline-block whitespace-pre ${accent.includes(w) ? "text-brand-500" : ""}`}
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, y: "0.45em", filter: "blur(10px)" },
            show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE }, transitionEnd: { filter: "none" } },
          }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
