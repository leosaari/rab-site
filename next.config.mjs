/** @type {import('next').NextConfig} */

// When building on GitHub Actions for Pages, the site lives at
// https://<user>.github.io/<repo>/ — so it needs a base path.
// Locally (npm run dev / local export) the base path is empty.
const basePath = process.env.PAGES_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
