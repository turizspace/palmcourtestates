/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  // Disable Next.js image optimization for static export so images are
  // referenced directly (e.g., /photos/...) and work on static hosts.
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
