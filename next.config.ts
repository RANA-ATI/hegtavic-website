import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Permanent redirects for common alternative paths, so links and guesses land on the canonical page
  async redirects() {
    const map: [string, string][] = [
      ["/services", "/expertise"],
      ["/services/ai-development", "/expertise/ai-machine-learning"],
      ["/services/generative-ai", "/expertise/generative-ai"],
      ["/services/custom-software-development", "/expertise/software-product-engineering"],
      ["/services/web-development", "/expertise/digital-platforms"],
      ["/services/mobile-app-development", "/expertise/mobile-app-development"],
      ["/services/data-engineering", "/expertise/data-engineering"],
      ["/services/cloud-devops", "/expertise/cloud-modernization"],
      ["/services/ui-ux-design", "/expertise/ui-ux-design"],
      ["/services/digital-marketing-seo", "/expertise/seo-digital-marketing"],
      ["/services/dedicated-teams", "/expertise/dedicated-teams"],
      ["/privacy-policy", "/privacy"],
      ["/process", "/partnership"],
      ["/industries", "/about"],
    ];
    return map.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
