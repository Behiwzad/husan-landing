import { Container, SectionHeading } from "@/components/ui/primitives";
import { getDict, isRtl, num, type Lang } from "@/i18n";
import { CertificateGallery } from "./CertificateGallery";

/**
 * «گواهی‌نامه‌ها و افتخارات» — open stage, no box: the certificates lie fanned
 * like papers on a desk in front of a slowly turning seal.
 */
export function Certificates({ lang, text, images }: { lang: Lang; text: string; images: string[] }) {
  const t = getDict(lang).certs;
  const items = images.map((src, i) => ({ src, alt: t.alt(num(i + 1, lang)) }));
  return (
    <section id="certificates" className="sec relative overflow-hidden">
      <Container>
        <SectionHeading title={t.title} accent={t.accent} lead={text} />
        <div className="relative mt-10 sm:mt-14">
          <Seal />
          {/* soft floor under the papers */}
          <div aria-hidden className="absolute inset-x-[18%] bottom-[2%] h-10 rounded-[100%] bg-ink-950/10 blur-2xl" />
          <CertificateGallery items={items} rtl={isRtl(lang)} labels={{ open: t.open, close: t.close, prev: t.prev, next: t.next }} />
        </div>
      </Container>
    </section>
  );
}

function Seal() {
  const label = "HUSAN · KNOWLEDGE-BASED COMPANY · CERTIFIED · ";
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[clamp(18rem,52vw,34rem)] -translate-x-1/2 -translate-y-1/2">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,var(--color-brand-50),transparent)]" />
      <svg viewBox="0 0 200 200" className="cert-seal absolute inset-0 size-full text-ink-300" style={{ direction: "ltr" }}>
        <defs>
          <path id="cert-seal-ring" d="M100 100 m-88 0 a88 88 0 1 1 176 0 a88 88 0 1 1 -176 0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 3" />
        <text fontSize="6.4" fontWeight="700" fill="currentColor">
          <textPath href="#cert-seal-ring" textLength="548" lengthAdjust="spacing">{label + label}</textPath>
        </text>
      </svg>
    </div>
  );
}
