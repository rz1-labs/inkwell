import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // The browser only talks to this origin, so API cookies stay first-party and CORS stays off.
  // `next build` saves the result, so API_INTERNAL_URL must be set at build time as well.
  async rewrites() {
    const apiUrl = process.env.API_INTERNAL_URL;
    if (!apiUrl) {
      throw new Error("API_INTERNAL_URL is not set. See .env.example.");
    }
    // API_INTERNAL_URL already ends in /api/v1, so match that prefix here to avoid doubling it.
    return [{ source: "/api/v1/:path*", destination: `${apiUrl}/:path*` }];
  },
};

export default nextConfig;
