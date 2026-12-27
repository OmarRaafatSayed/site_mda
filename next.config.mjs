/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // v6: Copy the Prisma engine into the deployed app
  experimental: {
    outputFileTracingIncludes: {
      "/*": ["./node_modules/.prisma/client/**/*"],
    },
    // Removed @prisma/client from optimizePackageImports (interferes with engine tracing)
    optimizePackageImports: ['next-auth'],
  },

  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // v6: Remove console logs in production, but keep errors and warnings
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
      ? { exclude: ['error', 'warn'] }
      : false,
  },
};

export default nextConfig;
