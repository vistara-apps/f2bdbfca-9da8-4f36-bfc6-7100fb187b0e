/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['imagedelivery.net', 'i.imgur.com'],
  },
  // Base Mini App specific configuration
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'ALLOWALL',
        },
        {
          key: 'Content-Security-Policy',
          value: "frame-ancestors *;",
        },
      ],
    },
  ],
}

module.exports = nextConfig

