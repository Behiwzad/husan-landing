import type { Metadata } from "next";
import { Mail, MapPin, Phone, Smartphone } from "@/components/ui/icons";
import { Container, PageHero } from "@/components/ui/primitives";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/icons";
import { BlurText, Reveal, Stagger } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ContactForm } from "@/components/contact/ContactForm";
import { getDict, getSite, langOf } from "@/i18n";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact-us">): Promise<Metadata> {
  const lang = await langOf(params);
  const { company } = getSite(lang);
  const t = getDict(lang);
  return pageMeta(lang, "/contact-us", { title: t.contact.meta, description: `${t.contact.meta} ${t.brand} — ${company.address} — ${company.email} — ${company.phone}` });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact-us">) {
  const lang = await langOf(params);
  const d = getDict(lang);
  const t = d.contact;
  const { company, contactPage } = getSite(lang);
  const cards = [
    { icon: <MapPin className="size-5" />, title: t.address, value: company.address, href: undefined, ltr: false },
    { icon: <Mail className="size-5" />, title: t.email, value: company.email, href: `mailto:${company.email}`, ltr: true },
    { icon: <Phone className="size-5" />, title: t.phone, value: company.phone, href: company.phoneHref, ltr: true },
    { icon: <Smartphone className="size-5" />, title: t.mobile, value: company.mobile, href: company.mobileHref, ltr: true },
    { icon: <InstagramIcon className="size-5" />, title: t.instagram, value: company.instagram.handle, href: company.instagram.href, ltr: true },
    { icon: <LinkedinIcon className="size-5" />, title: t.linkedin, value: company.linkedin.handle, href: company.linkedin.href, ltr: true },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, [[d.product.home, "/"], [t.meta, "/contact-us"]])} />
      <PageHero kicker={t.kicker} title={t.title} accent={t.accent} lead={contactPage.intro} />

      <section className="pb-12">
        <Container>
          <p className="mb-6 text-center text-sm text-ink-500">{company.support}</p>
          <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-paper text-brand-500 shadow-[0_0_0_1px_var(--hair)] transition-all duration-500 group-hover:-rotate-6 group-hover:bg-brand-500 group-hover:text-snow">
                    {c.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-ink-500">{c.title}</span>
                    <span dir={c.ltr ? "ltr" : undefined} className="mt-0.5 block font-bold leading-7">{c.value}</span>
                  </span>
                </>
              );
              const cls = "group flex h-full items-center gap-4 rounded-[1.75rem] bg-ink-100 p-5 transition-colors duration-500 hover:bg-paper hover:shadow-[0_0_0_1px_var(--hair),0_14px_35px_-21px_rgb(25_22_22/0.14)]";
              return c.href ? (
                <a key={c.title} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <div key={c.title} className={cls}>{inner}</div>
              );
            })}
          </Stagger>
        </Container>
      </section>

      <section className="sec">
        <Container>
          {/* one panel: form on the start side, office photo filling the end side */}
          <Reveal y={40} blur={16} className="grid overflow-hidden rounded-[2rem] bg-paper shadow-[0_0_0_1px_var(--hair),0_30px_60px_-40px_rgb(25_22_22/0.18)] lg:grid-cols-[1.12fr_1fr]">
            <div className="flex flex-col p-6 sm:p-10">
              <BlurText text={contactPage.formTitle} accent={t.formAccent} className="text-[clamp(1.75rem,3.2vw,2.4rem)] font-black leading-tight" />
              <p className="mt-3 max-w-[46ch] leading-8 text-ink-600">{contactPage.formLead}</p>
              <div className="mt-8 h-px bg-[var(--hair)]" />
              <div className="mt-8 flex-1">
                <ContactForm email={company.email} t={d.form} lang={lang} bare />
              </div>
            </div>
            <div className="relative p-3 lg:ps-0">
              <div className="relative h-full min-h-[18rem] overflow-hidden rounded-[1.5rem]">
                <div className="absolute inset-0"><SmartImage src="/images/contact/office.webp" alt={t.imgAlt} className="h-full" /></div>
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/70 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 text-white">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur"><MapPin className="size-4" /></span>
                    <span className="max-w-[30ch] text-sm leading-6 text-white/90">{company.address}</span>
                  </div>
                  <a href={company.phoneHref} dir="ltr" className="rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-ink-950 transition-colors hover:bg-brand-500 hover:text-white">{company.phone}</a>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
