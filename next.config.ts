import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/vrchat',
        destination: 'https://shino-studio.vercel.app/profile',
        permanent: true,
      },
      {
        source: '/vrchat/:path+',
        destination: 'https://shino-studio.vercel.app/:path+',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'mzlzlvsbrfudpxqfhgtx.supabase.co',
        pathname: '/**',
      },
    ],
  },
};

export default withMDX({
  ...nextConfig,
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
});
