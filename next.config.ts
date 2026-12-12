import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // i18n configuration for Arabic (default) and English
  async redirects() {
    return [
      // Redirect old mirror routes to their Next.js equivalents
      {
        source: '/news',
        destination: '/magazine',
        permanent: true,
      },
      {
        source: '/en/programs-football-training',
        destination: '/en/football-training',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
