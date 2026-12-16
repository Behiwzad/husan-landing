import type { Metadata } from "next";
import { Server } from "@/components/ui/icons";
import { Container, PageHero } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icons";
import { BlurText, Reveal, Stagger } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ContactBand } from "@/components/sections/ContactBand";
import { getDict, getSite, langOf, num } from "@/i18n";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/services", { title: getDict(lang).servicesPage.meta, description: getSite(lang).servicesPage.intro, image: "/images/services/services-hero.webp" });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const lang = await langOf(params);
  const t = getDict(lang).servicesPage;
  const { servicesPage } = getSite(lang);
  const home = getDict(lang).product.home;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, [[home, "/"], [t.meta, "/services"]])} />
      <PageHero kicker={t.kicker} title={t.title} accent={t.accent} lead={servicesPage.intro}>
        {/* anchor chips */}
        <Reveal delay={0.3} className="mt-10 flex flex-wrap justify-center gap-2">
          {servicesPage.groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full bg-paper px-4 py-2 text-sm text-ink-700 shadow-[0_0_0_1px_var(--hair)] transition-colors hover:bg-ink-950 hover:text-paper">
              {g.kicker} {g.title}
            </a>
          ))}
          <a href="#other" className="rounded-full bg-paper px-4 py-2 text-sm text-ink-700 shadow-[0_0_0_1px_var(--hair)] transition-colors hover:bg-ink-950 hover:text-paper">
            {servicesPage.other.title}
          </a>
        </Reveal>
        <Reveal delay={0.4} y={50} blur={20} className="mx-auto mt-14 max-w-5xl">
          <SmartImage src="/images/services/services-hero.webp" alt={t.imgAlt} className="aspect-[21/9] rounded-[2rem] shadow-[0_24px_56px_-28px_rgb(25_22_22/0.18)]" />
        </Reveal>
      </PageHero>

      {servicesPage.groups.map((g, gi) => (
        <section key={g.id} id={g.id} className={gi % 2 === 1 ? "sec sec--tone bg-ink-50" : "sec"}>
          <Container>
            <div className="grid gap-10 lg:grid-cols-[20rem_1fr]">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Reveal y={10} blur={6}>
                  <span className="text-sm font-bold text-brand-500">{num(gi + 1, lang, true)} — {g.kicker}</span>
                </Reveal>
                <BlurText text={`${g.kicker} ${g.title}`} accent={[g.title]} className="mt-2 text-[clamp(2rem,4vw,3rem)] font-black leading-tight" />
                {g.lead && (
                  <Reveal delay={0.15}>
                    <p className="mt-4 text-[0.95rem] leading-8 text-ink-600">{g.lead}</p>
                  </Reveal>
                )}
              </div>
              <Stagger className="grid gap-3 md:grid-cols-2" gap={0.1}>
                {g.items.map((it, i) => (
                  <article
                    key={it.title}
                    className={`group flex h-full flex-col gap-5 rounded-[2rem] p-7 transition-shadow duration-500 hover:shadow-[0_0_0_1px_var(--hair),0_18px_42px_-21px_rgb(25_22_22/0.12)] ${
                      gi % 2 === 1 ? "bg-paper" : "bg-ink-100"
                    } ${i === 0 ? "md:col-span-2" : ""}`}
                  >
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-ink-950 text-paper transition-all duration-500 group-hover:-rotate-6 group-hover:bg-brand-500 group-hover:text-snow">
                      <Icon name={it.icon} className="size-5" />
                    </span>
                    <h3 className="text-xl font-extrabold">{it.title}</h3>
                    <p className="text-[0.93rem] leading-8 text-ink-600">{it.text}</p>
                  </article>
                ))}
              </Stagger>
            </div>
          </Container>
        </section>
      ))}

      <section id="other" className="sec">
        <Container>
          <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-brand-500 p-8 text-snow sm:p-12">
            <div aria-hidden className="dots pointer-events-none absolute inset-0 opacity-30 invert" />
            <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr]">
              <span className="flex size-20 items-center justify-center rounded-[1.75rem] bg-white/15">
                <Server className="size-9" strokeWidth={1.6} />
              </span>
              <div>
                <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-black">{servicesPage.other.title}</h2>
                <p className="mt-3 max-w-3xl leading-8 text-white/85">{servicesPage.other.text}</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <ContactBand lang={lang} />
    </>
  );
}
