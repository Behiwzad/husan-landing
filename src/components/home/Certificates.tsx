import { Container, SectionHeading } from "@/components/ui/primitives";
import { getDict, isRtl, num, type Lang } from "@/i18n";
import { CertificateGallery } from "./CertificateGallery";

export function Certificates({ lang, text, images }: { lang: Lang; text: string; images: string[] }) {
  const t = getDict(lang).certs;
  const items = images.map((src, i) => ({ src, alt: t.alt(num(i + 1, lang)) }));
  return (
    <section className="overflow-hidden py-24 sm:py-32">
      <Container>
        <SectionHeading kicker={t.kicker} title={t.title} accent={t.accent} lead={text} />
        <CertificateGallery items={items} rtl={isRtl(lang)} labels={{ open: t.open, close: t.close, prev: t.prev, next: t.next }} />
      </Container>
    </section>
  );
}
