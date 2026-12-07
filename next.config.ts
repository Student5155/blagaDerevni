import type { NextConfig } from 'next';

// GitHub Pages project sites live under /<repository-name>.
// The workflow sets NEXT_PUBLIC_BASE_PATH automatically during deployment.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
