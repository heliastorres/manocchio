import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const config: NextConfig = {
  basePath,
  ...(process.env.GITHUB_PAGES_BUILD === 'true' && {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};
export default config;
