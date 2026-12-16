import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { BlurText, Reveal } from "@/components/motion/Reveal";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[76rem] px-5 sm:px-8", className)}>{children}</div>;
}

export function Chip({ children, className, dot = true }: { children: ReactNode; className?: string; dot?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-paper/80 px-3.5 py-1 text-[0.8125rem] text-ink-600 shadow-[0_0_0_1px_var(--hair)] backdrop-blur",
        className,
      )}
    >
      {dot && (
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-400 opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-brand-500" />
        </span>
      )}
      {children}
    </span>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "dark" | "brand" | "ghost" | "light";
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

export function Button({ href, children, variant = "dark", className, arrow = false, external }: BtnProps) {
  const styles = {
    dark: "bg-ink-950 text-paper hover:bg-ink-800",
    brand: "bg-brand-500 text-snow hover:bg-brand-600",
    ghost: "bg-paper text-ink-950 shadow-[0_0_0_1px_var(--hair)] hover:bg-ink-50",
    light: "bg-white/10 text-white shadow-[0_0_0_1px_rgb(255_255_255/0.16)] hover:bg-white/15",
  }[variant];
  const cls = cn(
    "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold transition-[background,transform] duration-200 active:scale-[0.97]",
    styles,
    className,
  );
  const inner = (
    <>
      {children}
      {arrow && <ArrowLeft className="size-4 transition-transform duration-300 ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />}
    </>
  );
  if (external) return <a href={href} className={cls} target="_blank" rel="noreferrer">{inner}</a>;
  return <Link href={href} className={cls}>{inner}</Link>;
}

export function SectionHeading({
  kicker,
  title,
  accent = [],
  lead,
  align = "center",
  className,
  dark = false,
  as = "h2",
}: {
  kicker?: string;
  title: string;
  accent?: string[];
  lead?: string;
  align?: "center" | "start";
  className?: string;
  dark?: boolean;
  /** heading level; page heroes use h1 */
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start", className)}>
      {kicker && (
        <Reveal y={10} blur={6}>
          <Chip className={dark ? "bg-white/10 text-white/80 shadow-[0_0_0_1px_rgb(255_255_255/0.12)]" : ""}>{kicker}</Chip>
        </Reveal>
      )}
      <BlurText
        as={as}
        text={title}
        accent={accent}
        className={cn("max-w-3xl text-[clamp(1.75rem,4vw,3rem)] font-extrabold leading-[1.3] tracking-tight", dark ? "text-white" : "text-ink-950")}
      />
      {lead && (
        <Reveal delay={0.15}>
          <p className={cn("max-w-2xl text-base leading-8 sm:text-[1.0625rem]", dark ? "text-white/60" : "text-ink-600", align === "center" && "mx-auto")}>{lead}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Page hero used by inner pages (services / products / contact). */
export function PageHero({
  kicker,
  title,
  accent,
  lead,
  children,
}: {
  kicker: string;
  title: string;
  accent?: string[];
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-x-clip pt-36 pb-20 sm:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(60%_60%_at_50%_0%,var(--color-brand-50),transparent_70%)]" />
      <div aria-hidden className="dots pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] [mask-image:radial-gradient(60%_70%_at_50%_0%,#000,transparent)]" />
      <Container>
        <SectionHeading as="h1" kicker={kicker} title={title} accent={accent} lead={lead} />
        {children}
      </Container>
    </section>
  );
}
