import Link from "next/link";
import { ArrowUpLeft } from "@/components/ui/icons";
import { Icon } from "@/components/ui/icons";
import { SmartImage } from "@/components/ui/SmartImage";
import { lp, type Lang } from "@/i18n/path";

export type CardProduct = { slug: string; name: string; short: string; subtitle: string; icon: string; category: string };

export function ProductCard({ p, lang, system }: { p: CardProduct; lang: Lang; system: string }) {
  return (
    <Link
      href={lp(lang, `/products/${p.slug}`)}
      className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink-100 p-2 transition-all duration-500 hover:bg-paper hover:shadow-[0_0_0_1px_var(--hair),0_24px_49px_-24px_rgb(25_22_22/0.16)]"
    >
      <div className="relative overflow-hidden rounded-[1.6rem]">
        <SmartImage
          src={`/images/products/${p.slug}/cover.webp`}
          alt={p.name}
          className="aspect-[4/3] bg-paper"
          imgClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]"
        />
        <span className="absolute start-3 top-3 rounded-full bg-paper/85 px-3 py-1 text-xs text-ink-700 backdrop-blur">{p.category}</span>
      </div>
      <div className="flex flex-1 items-end justify-between gap-4 px-4 pb-4 pt-5">
        <div className="min-w-0">
          <span className="flex items-center gap-2 text-ink-500">
            <Icon name={p.icon} className="size-4 text-brand-500" />
            <span className="text-xs">{system}</span>
          </span>
          <h3 className="mt-1 text-xl font-extrabold">{p.short}</h3>
          <p className="mt-1 text-sm leading-6 text-ink-600">{p.subtitle}</p>
        </div>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink-950 text-paper transition-all duration-500 group-hover:bg-brand-500 group-hover:text-snow rtl:group-hover:rotate-[-45deg] ltr:group-hover:rotate-45">
          <ArrowUpLeft className="size-5 rtl:rotate-45 ltr:-rotate-45 ltr:-scale-x-100" />
        </span>
      </div>
    </Link>
  );
}
