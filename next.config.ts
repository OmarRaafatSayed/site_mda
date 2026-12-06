import type { NextConfig } from "next";

// Route map: source path (decoded) -> mirrored HTML file
const ROUTES: Array<[string, string]> = [
  ["/", "/mirror/index.html"],
  ["/story", "/mirror/story.html"],
  ["/terms-conditions", "/mirror/terms-conditions.html"],
  ["/ar/terms-conditions", "/mirror/terms-conditions.html"],
  ["/privacy-policy", "/mirror/privacy-policy.html"],
  ["/faq", "/mirror/faq.html"],
  ["/contact-us", "/mirror/contact-us.html"],
  ["/news", "/mirror/news.html"],
  ["/football-training", "/mirror/football-training.html"],
  ["/recovery", "/mirror/recovery.html"],
  ["/full-medical-team", "/mirror/full-medical-team.html"],
  ["/personality-building", "/mirror/personality-building.html"],
  ["/rex-fc-pro-program", "/mirror/rex-fc-pro-program.html"],
  ["/equipped-transportation", "/mirror/equipped-transportation.html"],
  ["/%d8%a7%d9%84%d9%85%d8%ac%d9%84%d8%a9", "/mirror/magazine.html"],
  ["/%d8%a7%d9%84%d9%81%d8%b1%d9%8a%d9%82-%d8%a7%d9%84%d8%a3%d9%88%d9%84", "/mirror/first-team.html"],
  ["/breaking-news-rex-academy-players-shine-at-the-regional-championships", "/mirror/post-breaking-news.html"],
  ["/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-2", "/mirror/post-academy-2.html"],
  ["/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-3", "/mirror/post-academy-3.html"],
  ["/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-4", "/mirror/post-academy-4.html"],
  ["/%d9%83%d9%84-%d9%85%d8%a7-%d8%aa%d8%ad%d8%aa%d8%a7%d8%ac-%d9%85%d8%b9%d8%b1%d9%81%d8%aa%d9%87-%d8%b9%d9%86-%d8%a3%d9%83%d8%a7%d8%af%d9%8a%d9%85%d9%8a%d8%a9-%d9%83%d8%b1%d8%a9-%d8%a7%d9%84%d9%82-5", "/mirror/post-academy-5.html"],
  ["/category/%d8%a7%d9%84%d8%a3%d8%ae%d8%a8%d8%a7%d8%b1", "/mirror/category-news.html"],
  ["/category/%d8%a7%d9%84%d9%85%d9%82%d8%a7%d9%84%d8%a7%d8%aa", "/mirror/category-articles.html"],
  ["/en", "/mirror/en-index.html"],
  ["/en/story", "/mirror/en-story.html"],
  ["/en/team", "/mirror/en-team.html"],
  ["/en/magazine", "/mirror/en-magazine.html"],
  ["/en/faq", "/mirror/en-faq.html"],
  ["/en/contact-us", "/mirror/en-contact-us.html"],
  ["/en/terms-conditions", "/mirror/en-terms-conditions.html"],
  ["/en/privacy-policy", "/mirror/en-privacy-policy.html"],
  ["/en/recovery", "/mirror/en-recovery.html"],
  ["/en/football-training", "/mirror/en-football-training.html"],
  ["/en/personality-building", "/mirror/en-personality-building.html"],
  ["/en/full-medical-team", "/mirror/en-full-medical-team.html"],
  ["/en/equipped-transportation", "/mirror/en-equipped-transportation.html"],
  ["/en/rex-fc-pro-program", "/mirror/en-rex-fc-pro-program.html"],
  ["/en/programs-football-training", "/mirror/en-programs-football-training.html"],
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships", "/mirror/en-post-1.html"],
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-2", "/mirror/en-post-2.html"],
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-3", "/mirror/en-post-3.html"],
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-4", "/mirror/en-post-4.html"],
  ["/en/breaking-news-rex-academy-players-shine-at-the-regional-championships-7", "/mirror/en-post-7.html"],
];

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return {
      beforeFiles: ROUTES.map(([source, destination]) => ({ source, destination })),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
