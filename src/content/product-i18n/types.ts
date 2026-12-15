import type { Product } from "../products";

/** Translated text for one product; everything else (slug, icon, short) comes from the English entry. */
export type ProductText = Pick<Product, "name" | "subtitle" | "description" | "intro" | "about" | "goals" | "features">;
export type ProductTexts = Record<string, ProductText>;
