import type { Metadata } from "next";
import { Mail, MapPin, Phone, Smartphone } from "@/components/ui/icons";
import { Container, PageHero } from "@/components/ui/primitives";
import { InstagramIcon, LinkedinIcon } from "@/components/ui/icons";
import { BlurText, Reveal, Stagger } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ContactForm } from "@/components/contact/ContactForm";
import { getDict, getSite, langOf } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact-us">): Promise<Metadata> {
  const lang = await langOf(params);
  const { company } = getSite(lang);
  return { title: getDict(lang).contact.meta, description: `${company.address} — ${company.email} — ${company.phone}` };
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

      <section className="py-16 sm:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="lg:sticky lg:top-28">
            <BlurText text={contactPage.formTitle} accent={t.formAccent} className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-tight" />
            <Reveal delay={0.1}>
              <p className="mt-4 leading-8 text-ink-600">{contactPage.formLead}</p>
            </Reveal>
            <Reveal delay={0.2} y={40} blur={18} className="mt-8">
              <SmartImage src="/images/contact/office.webp" alt={t.imgAlt} className="aspect-[4/3] rounded-[2rem]" />
            </Reveal>
          </div>
          <Reveal y={40} blur={16}>
            <ContactForm email={company.email} t={d.form} lang={lang} />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
