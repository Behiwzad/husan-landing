import { MessageCircleQuestion } from "@/components/ui/icons";
import { Hero } from "@/components/home/Hero";
import { ClientsMarquee } from "@/components/home/ClientsMarquee";
import { ServicesBento } from "@/components/home/ServicesBento";
import { ProductsTabs } from "@/components/home/ProductsTabs";
import { CustomersCarousel } from "@/components/home/CustomersCarousel";
import { AboutStats } from "@/components/home/AboutStats";
import { Certificates } from "@/components/home/Certificates";
import { Team } from "@/components/home/Team";
import { ContactBand } from "@/components/sections/ContactBand";
import { FaqList } from "@/components/sections/Faq";
import { Button, Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/Reveal";
import { getProduct, getProducts } from "@/content/products";
import type { Metadata } from "next";
import { dirOf, getDict, getSite, isRtl, langOf, lp, num } from "@/i18n";
import { faqJsonLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const lang = await langOf(params);
  return pageMeta(lang, "/", { description: getDict(lang).meta.description });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const lang = await langOf(params);
  const t = getDict(lang);
  const { company, customers, faq, home } = getSite(lang);
  const products = getProducts(lang);

  // first sentence of the product's blurb (or description) as a short line under the wheel
  const firstSentence = (txt: string) => {
    const m = txt.match(/^.{40,220}?[.!؟?](\s|$)/);
    return (m ? m[0] : txt.length > 200 ? txt.slice(0, txt.lastIndexOf(" ", 200)) + "…" : txt).trim();
  };
  const wheelItems = products.map((p) => ({
    slug: p.slug,
    short: p.short,
    name: p.name,
    subtitle: p.subtitle,
    category: p.category,
    icon: p.icon,
    desc: firstSentence(home.productBlurbs[p.slug as keyof typeof home.productBlurbs] ?? p.description[0] ?? ""),
  }));
  const tabs = home.homeProducts.map((s) => {
    const p = getProduct(lang, s)!;
    return { slug: p.slug, name: p.name, short: p.short, subtitle: p.subtitle, icon: p.icon, category: p.category, blurb: home.productBlurbs[s as keyof typeof home.productBlurbs] };
  });

  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />
      <Hero lang={lang} lead={home.hero} items={wheelItems} t={t.hero} wheel={t.wheel} />

      <ClientsMarquee names={customers.map((c) => c.short)} aria={t.customersAria} trusted={t.trusted} dir={dirOf(lang)} />

      <ServicesBento lang={lang} intro={home.servicesIntro} services={home.services} t={t.services} />

      <section className="sec">
        <Container>
          <SectionHeading kicker={t.productsSec.kicker} title={t.productsSec.title} accent={t.productsSec.accent} lead={home.productsLead} />
          <Reveal className="mt-14">
            <ProductsTabs items={tabs} label={t.products} more={t.productsSec.more} lang={lang} />
          </Reveal>
          <Reveal className="mt-10 flex justify-center">
            <Button href={lp(lang, "/products")} variant="ghost" arrow>
              {t.productsSec.all(num(products.length, lang))}
            </Button>
          </Reveal>
        </Container>
      </section>

      <section className="sec sec--tone relative overflow-hidden bg-night text-white">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-72 w-[50rem] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[120px]" />
        <Container className="relative">
          <SectionHeading dark kicker={t.customers.kicker} title={t.customers.title} accent={t.customers.accent} />
          <p className="mt-4 text-center text-xs text-white/40">
            {t.customers.hint} {isRtl(lang) ? "←" : "→"}
          </p>
        </Container>
        <div className="relative mt-12">
          <CustomersCarousel items={customers} rtl={isRtl(lang)} />
        </div>
      </section>

      <AboutStats lang={lang} text={home.about} productCount={products.length} />

      <Team lang={lang} />

      <section className="sec">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-6">
            <SectionHeading align="start" kicker={t.faqSec.kicker} title={t.faqSec.title} />
            <Reveal delay={0.2} className="rounded-[2rem] bg-ink-100 p-6">
              <MessageCircleQuestion className="size-7 text-brand-500" />
              <p className="mt-4 font-bold">{t.faqSec.more}</p>
              <p className="mt-1 text-sm leading-7 text-ink-600">{company.support}</p>
              <Button href={lp(lang, "/contact-us")} className="mt-5 h-11" arrow>
                {t.faqSec.contact}
              </Button>
            </Reveal>
          </div>
          <Reveal>
            <FaqList items={faq} />
          </Reveal>
        </Container>
      </section>

      <Certificates lang={lang} text={home.certificates} images={home.certificateImages} />

      <ContactBand lang={lang} />
    </>
  );
}
