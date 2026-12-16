import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/motion/Reveal";
import { getTeam } from "@/content/team";
import { getDict, isRtl, type Lang } from "@/i18n";
import { TeamCard } from "./TeamCard";
import { TeamRail } from "./TeamRail";

/** «تیم هوسان» — an always-moving rail of minimal portrait cards. */
export function Team({ lang }: { lang: Lang }) {
  const t = getDict(lang).team;
  const members = getTeam(lang);
  return (
    <section id="team" className="sec">
      <Container>
        <SectionHeading kicker={t.kicker} title={t.title} accent={t.accent} lead={t.lead} />
      </Container>
      <Reveal className="mt-12" y={0} blur={18}>
        <TeamRail rtl={isRtl(lang)} label={t.kicker}>
          {members.map((m) => (
            <TeamCard key={m.id} m={m} sampleLabel={t.illustrativePortrait} />
          ))}
        </TeamRail>
      </Reveal>
    </section>
  );
}
