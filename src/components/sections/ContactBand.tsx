import Link from "next/link";
import { ArrowUpLeft, Mail, Phone, PhoneCall } from "@/components/ui/icons";
import { Mark } from "@/components/brand/Logo";
import { Container } from "@/components/ui/primitives";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { getDict, getSite, lp, type Lang } from "@/i18n";

/**
 * «الو هوسان» — the support strip that closes every page.
 * Flat and typographic: a big greeting, the contact lines as rows, one clear action.
 */
export function ContactBand({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const { company } = getSite(lang);
  const rows = [
    { icon: Phone, label: t.contact.mobile, value: company.mobile, href: company.mobileHref },
    { icon: PhoneCall, label: t.contact.phone, value: company.phone, href: company.phoneHref },
    { icon: Mail, label: t.contact.email, value: company.email, href: `mailto:${company.email}` },
  ];
  return (
    <section className="py-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-ink-50 px-6 py-12 ring-1 ring-[var(--hair)] sm:px-12 sm:py-14">
          {/* quiet dot texture, fading toward the content */}
          <div aria-hidden className="dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(55%_75%_at_100%_100%,#000,transparent)] ltr:[mask-image:radial-gradient(55%_75%_at_0%_100%,#000,transparent)]" />
          <Mark className="pointer-events-none absolute -bottom-20 size-64 text-ink-950/[0.035] ltr:-left-12 rtl:-right-12" />

          <div className="relative grid items-end gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-sm text-ink-500">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok-500 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-ok-500" />
                </span>
                {t.band.support}
              </span>
              <h2 className="mt-4 text-[clamp(2.75rem,7vw,5rem)] font-black leading-[1.05] tracking-tight text-ink-950">
                {t.band.hello} <span className="text-brand-500">{t.brand}</span>
              </h2>
              <p className="mt-5 max-w-md leading-8 text-ink-600">{company.support}</p>
              <Link
                href={lp(lang, "/contact-us")}
                className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-ink-950 pe-1.5 ps-6 text-[0.95rem] font-semibold text-paper transition-colors duration-300 hover:bg-brand-500"
              >
                {t.contact.kicker}
                <span className="flex size-9 items-center justify-center rounded-full bg-paper/15 transition-transform duration-300 rtl:group-hover:-rotate-45 ltr:group-hover:rotate-45">
                  <ArrowUpLeft className="size-4 ltr:-scale-x-100" />
                </span>
              </Link>
            </div>

            <Stagger className="border-y border-[var(--hair)] [&>*+*]:border-t [&>*+*]:border-[var(--hair)]" gap={0.08}>
              {rows.map(({ icon: I, label, value, href }) => (
                <a key={value} href={href} className="group flex items-center gap-5 py-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-paper text-ink-800 ring-1 ring-[var(--hair)] transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-snow group-hover:ring-brand-500">
                    <I className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-ink-500">{label}</span>
                    <span dir="ltr" className="mt-0.5 block truncate text-[clamp(1.1rem,2vw,1.4rem)] font-bold tracking-tight text-ink-950 rtl:text-right">
                      {value}
                    </span>
                  </span>
                  <ArrowUpLeft className="size-5 text-ink-300 transition-all duration-300 group-hover:text-brand-500 ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
                </a>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
