import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These two options were enabled by create-next-app for newer Next.js versions.
  // They help pages load instantly. Our landing page is fully static, so this is safe.
  cacheComponents: true,
  partialPrefetching: true,

  // Next.js optimizes images for us. We must list the websites we are allowed
  // to load images from. Here we allow Unsplash fashion photography.
  // We will add Supabase Storage here later (Phase 4).
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
