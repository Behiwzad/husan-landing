import { existsSync } from "node:fs";
import path from "node:path";
import { Mark } from "@/components/brand/Logo";
import { Download, FilePdf } from "@/components/ui/icons";
import { Container } from "@/components/ui/primitives";
import { SmartImage } from "@/components/ui/SmartImage";
import { asset } from "@/lib/asset";
import type { Product } from "@/content/products";
import type { Dict } from "@/i18n";
import styles from "./CatalogSection.module.css";

type CatalogProps = {
  product: Pick<Product, "slug" | "name" | "short" | "category">;
  lead: string;
  t: Dict["product"];
};

export function CatalogSection({ product, lead, t }: CatalogProps) {
  const { slug, short, name, category } = product;
  const pdf = `/catalogs/${slug}.pdf`;
  const hasPdf = existsSync(path.join(process.cwd(), "public", pdf));
  const btn =
    "group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-ink-950 ps-6 pe-2 text-[0.9375rem] font-semibold text-paper transition-[background,transform] duration-200 hover:bg-brand-500 active:scale-[0.97]";
  const icon = (
    <span className="flex size-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-y-0.5">
      <Download className="size-4" />
    </span>
  );

  return (
    <section className="sec">
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="max-w-md">
          <span className="duo-brand inline-flex items-center gap-2 text-sm font-semibold text-ink-500">
            <FilePdf className="size-5 text-brand-500" />
            {t.catalog} · PDF
          </span>
          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-tight">
            {t.catalogOf(short)}
          </h2>
          <p className="mt-3 leading-8 text-ink-600">{lead}</p>
          <div className="mt-8">
            {hasPdf ? (
              <a href={asset(pdf)} download={`${slug}-catalog.pdf`} className={btn}>
                {t.catalogDownload}
                {icon}
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex min-h-12 cursor-not-allowed items-center gap-2 rounded-full bg-ink-100 px-5 py-2 text-sm font-semibold text-ink-600"
              >
                <Download className="size-4 shrink-0" aria-hidden />
                {t.catalogDownload} · {t.catalogSoon}
              </button>
            )}
          </div>
        </div>

        <div className={styles.mockup} role="img" aria-label={t.catalogOf(name)}>
          <SmartImage src="/images/products/catalog-mockup.webp" alt="" className="h-full" decorative />
          <div className={styles.cover} aria-hidden>
            <div className={styles.masthead}>
              <span dir="ltr"><Mark small />Husan</span>
              {t.catalog}
            </div>
            <div className={styles.title} data-long={short.length > 9}>{short}</div>
            <div className={styles.category}>{category}</div>
            <SmartImage
              src={`/images/products/${slug}/cover.webp`}
              alt=""
              className={styles.art}
              decorative
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
