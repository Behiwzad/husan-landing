import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui/primitives";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ContactBand } from "@/components/sections/ContactBand";
import { getProducts } from "@/content/products";
import { getDict, getSite, langOf } from "@/i18n";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">): Promise<Metadata> {
  const lang = await langOf(params);
  const t = getDict(lang);
  return pageMeta(lang, "/products", { title: t.productsPage.meta, description: t.meta.products });
}

export default async function ProductsPage({ params }: PageProps<"/[lang]/products">) {
  const lang = await langOf(params);
  const t = getDict(lang).productsPage;
  const { productsPage } = getSite(lang);
  const items = getProducts(lang).map(({ slug, name, short, subtitle, icon, category }) => ({ slug, name, short, subtitle, icon, category }));
  const d = getDict(lang);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(lang, [[d.product.home, "/"], [t.meta, "/products"]])} />
      <PageHero kicker={t.kicker} title={t.title} accent={t.accent} lead={productsPage.intro} />
      <section className="pb-8">
        <Container>
          <ProductGrid items={items} lang={lang} all={t.all} system={t.system} />
        </Container>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
