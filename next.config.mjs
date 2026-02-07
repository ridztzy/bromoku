import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wonderfulbromo.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      // Basic Legacy Redirects
      {
        source: '/index.php',
        destination: '/',
        permanent: true,
      },
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      // Catch-all for old CI4 destination paths (guessing common patterns)
      // Redirecting specifically to /packages to be safe
      {
        source: '/id/destinasi/:slug*',
        destination: '/id/packages',
        permanent: true,
      },
      {
        source: '/en/destination/:slug*',
        destination: '/en/packages',
        permanent: true,
      },
       {
        source: '/destinasi/:slug*',
        destination: '/packages',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
