import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, goalIcons } from "@/components/ui/icons";
import { Button, Chip, Container, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icons";
import { BlurText, Reveal, Stagger } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ProductCard } from "@/components/products/ProductCard";
import { ContactBand } from "@/components/sections/ContactBand";
import { getProduct, getProducts } from "@/content/products";
import { getDict, getSite, isLang, isRtl, locales, lp, num } from "@/i18n";

export function generateStaticParams() {
  return locales.flatMap((lang) => getProducts(lang).map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const p = getProduct(lang, slug);
  if (!p) return {};
  return { title: p.name, description: p.description.join(" ").slice(0, 170) };
}

const FEATURE_ICONS = ["zap", "chart", "activity", "brain", "data", "layout", "flow", "rocket", "puzzle"];
// brochures are real company documents — served from the current site storage
const BROCHURE: Record<string, string> = { satak: "satak", robov: "robov", yadina: "yadina", sap: "sap", decov: "decov", "yadina-portal": "yadinaPortal", robomed: "robomed" };
const isNumbered = (t: string) => /^[۰-۹0-9]+\.\s/.test(t);

export default async function ProductPage({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const p = getProduct(lang, slug);
  if (!p) notFound();
  const t = getDict(lang);
  const tp = t.product;
  const rtl = isRtl(lang);
  const { productsPage } = getSite(lang);
  const products = getProducts(lang);
  // icons are matched on the English titles (same order in every language)
  const goalIc = goalIcons((getProduct("en", slug) ?? p).goals.items.map((g) => g.title));

  const idx = products.findIndex((x) => x.slug === slug);
  const others = [1, 2, 3].map((k) => products[(idx + k) % products.length]);

  return (
    <>
      {/* ───── hero ───── */}
      <section className="relative isolate overflow-x-clip pt-32 sm:pt-40">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[60rem] [mask-image:linear-gradient(to_bottom,#000_55%,transparent_98%)]">
          <SmartImage src={`/images/products/${p.slug}/hero-bg.webp`} alt="" decorative className="h-full w-full opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-paper/40 via-paper/20 to-paper" />
        </div>
        <Container className="flex flex-col items-center text-center">
          <Reveal y={10} blur={6}>
            <nav aria-label={tp.crumb} className="flex items-center gap-1.5 text-xs text-ink-500">
              <Link href={lp(lang, "/")} className="hover:text-ink-950">{tp.home}</Link>
              <ChevronLeft className="size-3 ltr:-scale-x-100" />
              <Link href={lp(lang, "/products")} className="hover:text-ink-950">{t.products}</Link>
              <ChevronLeft className="size-3 ltr:-scale-x-100" />
              <span className="text-ink-950">{p.short}</span>
            </nav>
          </Reveal>
          <Reveal delay={0.1} y={10} blur={6} className="mt-5">
            <Chip>{p.category}</Chip>
          </Reveal>
          <BlurText as="h1" immediate delay={0.15} text={p.name} accent={[p.short]} className="mt-5 text-[clamp(2.5rem,7vw,5rem)] font-black leading-[1.15] tracking-tight" />
          <Reveal delay={0.35}>
            <p className="mt-3 text-lg font-bold text-ink-700 sm:text-xl">{p.subtitle}</p>
          </Reveal>
          <Reveal delay={0.45} className="mt-5 max-w-3xl space-y-3">
            {p.description.map((d, i) => (
              <p key={i} className="text-[0.98rem] leading-8 text-ink-600">{d}</p>
            ))}
          </Reveal>
          <Reveal delay={0.55} className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={lp(lang, "/contact-us")} variant="brand" arrow>{tp.cta}</Button>
            {p.features.items.length > 0 && <Button href="#features" variant="ghost">{tp.features}</Button>}
          </Reveal>
        </Container>

        {/* the mockup melts into the page instead of ending on a hard edge */}
        <Container className="mt-16">
          <Reveal delay={0.5} y={80} blur={24} className="[mask-image:linear-gradient(to_bottom,#000_58%,transparent_100%)]">
            <div className="mx-auto max-w-5xl rounded-[2rem] bg-paper/70 p-2 shadow-[0_0_0_1px_var(--hair),0_36px_84px_-35px_rgb(25_22_22/0.18)] backdrop-blur">
              <div className="flex items-center gap-1.5 px-4 py-2.5" dir="ltr">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="mx-auto rounded-full bg-ink-100 px-4 py-0.5 text-[0.7rem] text-ink-500">{p.slug}.husan.ir</span>
              </div>
              <SmartImage src={`/images/products/${p.slug}/dashboard.webp`} alt={tp.dash(p.name)} className="aspect-[16/9] rounded-[1.5rem] bg-ink-50" />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ───── intro + about ───── */}
      {[
        { label: tp.introLabel, title: tp.introLabel, paras: p.intro },
        { label: tp.aboutLabel, title: p.about.title || tp.aboutLabel, paras: p.about.paragraphs },
      ]
        .filter((s) => s.paras.length)
        .map((s, si) => (
          <section key={s.label} className="py-20 sm:py-24">
            <Container className="grid gap-8 lg:grid-cols-[18rem_1fr]">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <span className="text-sm font-bold text-brand-500">{num(si + 1, lang, true)} — {s.label}</span>
                <BlurText text={s.title} className="mt-2 text-[clamp(1.75rem,3.2vw,2.4rem)] font-black leading-tight" />
              </div>
              <div className="space-y-5">
                {s.paras.some(isNumbered) ? (
                  <>
                    {s.paras.filter((t) => !isNumbered(t)).map((t, i) => (
                      <Reveal key={i}><p className="text-[1.02rem] leading-9 text-ink-700">{t}</p></Reveal>
                    ))}
                    <Stagger className="grid gap-2 sm:grid-cols-2" gap={0.05}>
                      {s.paras.filter(isNumbered).map((t) => {
                        const [n, ...rest] = t.split(". ");
                        return (
                          <div key={t} className="flex h-full items-center gap-3 rounded-2xl bg-ink-100 p-4">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-sm font-bold text-snow">{n}</span>
                            <span className="font-bold">{rest.join(". ")}</span>
                          </div>
                        );
                      })}
                    </Stagger>
                  </>
                ) : (
                  s.paras.map((t, i) => (
                    <Reveal key={i} delay={i === 0 ? 0 : 0.05}>
                      <p className={i === 0 ? "text-[1.12rem] leading-9 text-ink-900" : "text-[1.02rem] leading-9 text-ink-600"}>{t}</p>
                    </Reveal>
                  ))
                )}
              </div>
            </Container>
          </section>
        ))}

      {/* ───── goals ───── */}
      {(p.goals.lead.length > 0 || p.goals.items.length > 0) && (
        <section className="bg-ink-50 py-24 sm:py-28">
          <Container>
            <SectionHeading kicker={tp.goals} title={p.goals.title || tp.goalsOf(p.short)} accent={[p.short]} lead={p.goals.lead.join(" ")} />
            {p.goals.items.length > 0 && (
              <Stagger className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" gap={0.07}>
                {p.goals.items.map((g, i) => (
                  <div key={g.title} className="group flex h-full flex-col gap-4 rounded-[1.75rem] bg-paper p-6 shadow-[0_0_0_1px_var(--hair)] transition-shadow duration-500 hover:shadow-[0_0_0_1px_var(--hair),0_18px_42px_-21px_rgb(25_22_22/0.12)]">
                    <div className="flex items-center justify-between">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-snow">
                        <Icon name={goalIc[i] ?? "target"} className="size-5" />
                      </span>
                      <span className="text-sm text-ink-300">{num(i + 1, lang)}</span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-7">{g.title}</h3>
                    {g.text && <p className="text-sm leading-7 text-ink-600">{g.text}</p>}
                  </div>
                ))}
              </Stagger>
            )}
          </Container>
        </section>
      )}

      {/* ───── features ───── */}
      <section id="features" className="relative overflow-hidden bg-night py-24 text-white sm:py-28">
        <div aria-hidden className="pointer-events-none absolute top-10 rtl:-right-32 ltr:-left-32 size-[30rem] rounded-full bg-brand-500/20 blur-[120px]" />
        <Container className="relative">
          <SectionHeading dark kicker={tp.featKicker} title={p.features.title} accent={tp.featAccent} lead={p.features.lead.join(" ")} />
          {p.features.items.length > 0 && (
            <Stagger className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
              {p.features.items.map((f, i) => (
                <div key={f.title} className="group flex h-full gap-4 rounded-[1.75rem] bg-white/[0.05] p-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] transition-colors duration-500 hover:bg-white/[0.09]">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white transition-all duration-500 group-hover:-rotate-6 group-hover:bg-brand-500">
                    <Icon name={FEATURE_ICONS[i % FEATURE_ICONS.length]} className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-extrabold leading-7">{f.title}</h3>
                    {f.text && <p className="mt-1.5 text-sm leading-7 text-white/60">{f.text}</p>}
                  </div>
                </div>
              ))}
            </Stagger>
          )}
        </Container>
      </section>

      {/* ───── brochure ───── */}
      {BROCHURE[p.slug] && (
        <section className="py-24 sm:py-28">
          <Container>
            <SectionHeading kicker={tp.brochure} title={tp.brochureOf(p.short)} accent={[p.short]} lead={productsPage.brochureLead} />
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {[1, 2].map((n) => (
                <Reveal key={n} delay={n * 0.1} y={50} blur={18}>
                  <SmartImage
                    src={`https://s3.husan.ir/husan-static/${BROCHURE[p.slug]}${n}.webp`}
                    alt={`${tp.brochure} ${num(n, lang)} — ${p.name}`}
                    imgClassName="object-contain"
                    className="aspect-[3/4] rounded-[2rem] bg-ink-100 shadow-[0_0_0_1px_var(--hair),0_24px_56px_-28px_rgb(25_22_22/0.16)]"
                  />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ───── other products ───── */}
      <section className={BROCHURE[p.slug] ? "pb-4" : "pt-24 pb-4"}>
        <Container>
          <div className="mb-10 flex items-end justify-between gap-4">
            <BlurText text={tp.others} accent={tp.othersAccent} className="text-[clamp(1.6rem,3vw,2.25rem)] font-black" />
            <Link href={lp(lang, "/products")} className="hidden text-sm font-bold text-ink-600 hover:text-brand-500 sm:block">{tp.allProducts} {rtl ? "←" : "→"}</Link>
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" gap={0.08}>
            {others.map((o) => (
              <ProductCard key={o.slug} p={o} lang={lang} system={t.productsPage.system} />
            ))}
          </Stagger>
        </Container>
      </section>

      <ContactBand lang={lang} />
    </>
  );
}
