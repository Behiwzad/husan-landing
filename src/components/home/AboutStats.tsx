import { Award, CalendarDays, Lightbulb, Users } from "@/components/ui/icons";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { NumberTicker } from "@/components/motion/NumberTicker";
import { SmartImage } from "@/components/ui/SmartImage";
import { getDict, intlLocale, isRtl, type Lang } from "@/i18n";

export function AboutStats({ lang, text, productCount }: { lang: Lang; text: string; productCount: number }) {
  const t = getDict(lang).about;
  const loc = intlLocale[lang];
  return (
    <section className="bg-ink-50 py-24 sm:py-32">
      <Container>
        <SectionHeading kicker={t.kicker} title={t.title} accent={t.accent} />

        <div className="mt-14 grid gap-3 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="flex flex-col gap-6 rounded-[2rem] bg-paper p-7 shadow-[0_0_0_1px_var(--hair)] sm:p-9">
            <SmartImage src="/images/home/about-team.webp" alt={t.imgAlt} className="aspect-[16/9] rounded-[1.5rem]" />
            <p className="text-[0.97rem] leading-8 text-ink-700">{text}</p>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-3" gap={0.08}>
            <Stat icon={<Users className="size-5" />} big={<span dir="ltr"><NumberTicker locale={loc} value={176} {...(isRtl(lang) ? { prefix: "+" } : { suffix: "+" })} /></span>} label={t.clients} highlight />
            <Stat icon={<Award className="size-5" />} big={t.kb} label={t.kbLabel} />
            <Stat icon={<CalendarDays className="size-5" />} big={<NumberTicker locale={loc} value={t.since} />} label={t.sinceLabel} />
            <Stat icon={<Lightbulb className="size-5" />} big={<NumberTicker locale={loc} value={productCount} />} label={t.productsLabel} />
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

function Stat({ icon, big, label, highlight }: { icon: React.ReactNode; big: React.ReactNode; label: string; highlight?: boolean }) {
  return (
    <div
      className={`dots relative flex h-full min-h-[12rem] flex-col justify-between overflow-hidden rounded-[2rem] p-6 ${
        highlight ? "bg-brand-500 text-snow [background-image:none]" : "bg-paper shadow-[0_0_0_1px_var(--hair)]"
      }`}
    >
      <span className={`flex size-11 items-center justify-center rounded-2xl ${highlight ? "bg-white/15" : "bg-ink-100 text-brand-500"}`}>{icon}</span>
      <div>
        <p className="text-[clamp(2rem,4vw,3rem)] font-black leading-none tracking-tight">{big}</p>
        <p className={`mt-2 text-sm ${highlight ? "text-white/80" : "text-ink-500"}`}>{label}</p>
      </div>
    </div>
  );
}
