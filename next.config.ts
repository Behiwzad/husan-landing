import type { NextConfig } from "next";

/**
 * Two modes:
 * - default (`next dev` / `next build`): server build with Cache Components and redirects.
 * - GitHub Pages (`PAGES_BASE_PATH=/husan-landing next build`): fully static export under a
 *   sub-path. Static export doesn't support Cache Components, Partial Prefetching or redirects,
 *   so those are switched off; `public/index.html` sends "/" to "/fa/" instead.
 */
const pagesBase = process.env.PAGES_BASE_PATH;
const isPages = pagesBase !== undefined;
const lanDevHost = process.env.HUSAN_LAN_DEV_HOST;

const nextConfig: NextConfig = isPages
  ? {
      output: "export",
      distDir: ".next-pages", // keeps a running `next dev` (.next) untouched
      basePath: pagesBase || undefined,
      trailingSlash: true,
      images: { unoptimized: true },
      env: { NEXT_PUBLIC_BASE_PATH: pagesBase },
    }
  : {
      allowedDevOrigins: lanDevHost ? [lanDevHost] : undefined,
      cacheComponents: true,
      partialPrefetching: true,
      // routes live under /fa, /en, /ar, /tr (same URLs as husan.ir); Persian is the default
      async redirects() {
        return [
          { source: "/", destination: "/fa", permanent: false },
          { source: "/:page(products|services|contact-us)/:rest*", destination: "/fa/:page/:rest*", permanent: false },
        ];
      },
    };

nextConfig.turbopack = {
  rules: {
    "*.css": {
      loaders: ["@tailwindcss/turbopack"],
      as: "*.css",
    },
  },
};

export default nextConfig;
