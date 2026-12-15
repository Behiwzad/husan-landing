/** Prefix a /public path with the deploy base path (GitHub Pages serves the site under a sub-path). */
export const asset = (p: string) => (p.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}` : p);
