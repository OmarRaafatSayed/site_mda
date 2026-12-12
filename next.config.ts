import type { NextConfig } from "next";

// Mirror rewrites — only for routes that have NO Next.js page.
// Routes that have a real page.tsx are intentionally excluded so the
// Next.js router handles them directly.
const MIRROR_ONLY_ROUTES: Array<[string, string]> = [
  // AR posts / categories (no Next.js page built for these)
  ["/breaking-news-rex-academy-players-shine-at-the-regional-championships", "/mirror/post-breaking-news.html"],
  ["/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-2", "/mirror/post-academy-2.html"],
  ["/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-3", "/mirror/post-academy-3.html"],
  ["/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-4", "/mirror/post-academy-4.html"],
  ["/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-5", "/mirror/post-academy-5.html"],
  ["/category/%d8%a7%d9%84%d8%a3%d8%ae%d8%a8%d8%a7%d8%b1", "/mirror/category-news.html"],
  ["/category/%d8%a7%d9%84%d9%85%d9%82%d8%a7%d9%84%d8%a7%d8%aa", "/mirror/category-articles.html"],
  // AR slug routes with no Next.js page
  ["/news", "/mirror/news.html"],
  // EN posts (no Next.js page built for these)
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships", "/mirror/en-post-1.html"],
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-2", "/mirror/en-post-2.html"],
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-3", "/mirror/en-post-3.html"],
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-4", "/mirror/en-post-4.html"],
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-7", "/mirror/en-post-7.html"],
  ["/en/programs-football-training", "/mirror/en-programs-football-training.html"],
  // Legal pages (no Next.js page yet)
  ["/terms-conditions", "/mirror/terms-conditions.html"],
  ["/ar/terms-conditions", "/mirror/terms-conditions.html"],
  ["/privacy-policy", "/mirror/privacy-policy.html"],
  ["/en/terms-conditions", "/mirror/en-terms-conditions.html"],
  ["/en/privacy-policy", "/mirror/en-privacy-policy.html"],
];

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return {
      beforeFiles: MIRROR_ONLY_ROUTES.map(([source, destination]) => ({ source, destination })),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
