import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui/primitives";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ContactBand } from "@/components/sections/ContactBand";
import { getProducts } from "@/content/products";
import { getDict, getSite, langOf } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">): Promise<Metadata> {
  const lang = await langOf(params);
  const t = getDict(lang);
  return { title: t.productsPage.meta, description: t.meta.products };
}

export default async function ProductsPage({ params }: PageProps<"/[lang]/products">) {
  const lang = await langOf(params);
  const t = getDict(lang).productsPage;
  const { productsPage } = getSite(lang);
  const items = getProducts(lang).map(({ slug, name, short, subtitle, icon, category }) => ({ slug, name, short, subtitle, icon, category }));
  return (
    <>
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
