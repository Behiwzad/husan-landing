import { Container, SectionHeading } from "@/components/ui/primitives";
import { Stagger } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { LinkedinIcon } from "@/components/ui/icons";
import { getTeam } from "@/content/team";
import { getDict, type Lang } from "@/i18n";

/** «تیم هوسان» — portrait grid. Portraits start desaturated and come to life on hover. */
export function Team({ lang }: { lang: Lang }) {
  const t = getDict(lang).team;
  const members = getTeam(lang);
  return (
    <section id="team" className="py-24 sm:py-32">
      <Container>
        <SectionHeading kicker={t.kicker} title={t.title} accent={t.accent} lead={t.lead} />
        <Stagger className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" gap={0.06}>
          {members.map((m) => (
            <figure key={m.id} className="group relative overflow-hidden rounded-[1.75rem] bg-ink-100">
              <SmartImage
                src={`/images/team/${m.id}.webp`}
                alt={m.name}
                className="aspect-[4/5] w-full"
                imgClassName="grayscale transition-[filter,transform] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
              />
              <figcaption className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-[1.25rem] bg-paper/85 px-4 py-3 backdrop-blur-md">
                <span className="min-w-0">
                  <span className="block truncate text-[0.95rem] font-extrabold text-ink-950">{m.name}</span>
                  <span className="block truncate text-xs text-ink-500">{m.role}</span>
                </span>
                {m.linkedin && (
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${m.name} — LinkedIn`}
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-700 transition-colors hover:bg-brand-500 hover:text-snow"
                  >
                    <LinkedinIcon className="size-4" />
                  </a>
                )}
              </figcaption>
            </figure>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
