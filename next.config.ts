import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'ronitluz.co.il' }],
        destination: 'https://www.ronitluz.co.il/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
