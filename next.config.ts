import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The browser calls /backend/...; Next.js forwards it to the orders API, whose routes live under /api.
  async rewrites() {
    return [{ source: '/backend/:path*', destination: `${process.env.ORDERS_API_URL}/api/:path*` }];
  },
};

export default nextConfig;
