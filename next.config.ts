import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  async redirects() {
    return [{ source: '/work', destination: '/portfolio', permanent: true }];
  },
};

export default nextConfig;
