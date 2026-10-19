import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Kept lean to limit Vercel image transformations and cache storage:
    // one output format, fewer width buckets, long-lived cache.
    formats: ["image/webp"],
    deviceSizes: [640, 1080, 1600, 1920],
    imageSizes: [64, 128, 256, 384],
    qualities: [70, 75, 85],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async redirects() {
    // Keep every legacy .php URL working (SEO + existing links).
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/:slug.php", destination: "/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
