import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Rendering
  cacheComponents: true,
  partialPrefetching: true,

  // Bundler
  turbopack: {
    rules: {
      // Tailwind runs as a Turbopack loader, so there is no postcss.config.mjs.
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
