import Link from "next/link";
import { Mail, MapPin, Phone } from "@/components/ui/icons";
import { InstagramIcon as Instagram, LinkedinIcon as Linkedin } from "@/components/ui/icons";
import { Logo, Mark } from "@/components/brand/Logo";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/Reveal";
import { getProducts } from "@/content/products";
import { getDict, getSite, isRtl, lp, type Lang } from "@/i18n";
import { NeuralField } from "./NeuralField";

export function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const { company, nav } = getSite(lang);
  const products = getProducts(lang);
  const half = Math.ceil(products.length / 2);
  const cols = [products.slice(0, half), products.slice(half)];
  return (
    <footer className="relative overflow-hidden bg-night text-white">
      {/* animated AI network — kept faint and masked away from the text columns */}
      <NeuralField className="pointer-events-none absolute inset-0 h-full w-full opacity-90 [mask-image:radial-gradient(130%_100%_at_50%_100%,#000_45%,transparent_95%)]" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[120px]" />
      <Container className="relative pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Logo dark name={t.brand} />
            <p className="max-w-xs text-sm leading-7 text-white/55">
              {company.tagline} — {t.footer.about(company.since)}
            </p>
            <div className="flex gap-2">
              <a href={company.instagram.href} target="_blank" rel="noreferrer" aria-label={t.footer.ig} className="flex size-10 items-center justify-center rounded-full bg-white/[0.07] text-white/80 transition-colors hover:bg-brand-500 hover:text-white">
                <Instagram className="size-[1.1rem]" />
              </a>
              <a href={company.linkedin.href} target="_blank" rel="noreferrer" aria-label={t.footer.li} className="flex size-10 items-center justify-center rounded-full bg-white/[0.07] text-white/80 transition-colors hover:bg-brand-500 hover:text-white">
                <Linkedin className="size-[1.1rem]" />
              </a>
            </div>
          </div>

          <FooterCol title={t.footer.quick}>
            {nav.map((n) => (
              <FooterLink key={n.href} href={lp(lang, n.href)}>{n.label}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title={t.products}>
            {cols[0].map((p) => (
              <FooterLink key={p.slug} href={lp(lang, `/products/${p.slug}`)}>{p.short}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="">
            {cols[1].map((p) => (
              <FooterLink key={p.slug} href={lp(lang, `/products/${p.slug}`)}>{p.short}</FooterLink>
            ))}
          </FooterCol>
        </div>

        <div className="grid gap-4 border-b border-white/10 py-8 text-sm text-white/70 md:grid-cols-3">
          <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-white"><Mail className="size-4 text-brand-400" /> <span dir="ltr">{company.email}</span></a>
          <p className="flex items-center gap-3"><Phone className="size-4 text-brand-400" /> <a dir="ltr" href={company.phoneHref} className="hover:text-white">{company.phone}</a> · <a dir="ltr" href={company.mobileHref} className="hover:text-white">{company.mobile}</a></p>
          <p className="flex items-center gap-3"><MapPin className="size-4 shrink-0 text-brand-400" /> {company.address}</p>
        </div>

        <p className="py-6 text-xs leading-6 text-white/40">{company.copyright}</p>
      </Container>

      {/* giant wordmark */}
      <Reveal y={60} blur={24} className="pointer-events-none relative -mb-[6vw] flex select-none items-end justify-center gap-[2vw] px-4" aria-hidden>
        <span className={`bg-gradient-to-b from-white/[0.14] to-white/0 font-display bg-clip-text font-black leading-none text-transparent ${isRtl(lang) ? "text-[26vw]" : "text-[22vw] tracking-tight"}`}>{t.brand}</span>
        <Mark className="mb-[4vw] size-[14vw] text-white/[0.07]" />
      </Reveal>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 min-h-[1.25rem] text-xs text-white/40">{title}</p>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-white/75 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
