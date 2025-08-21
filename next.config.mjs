/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'brighthub.casethemes.net', 
      'www.madebydesignesia.com',
      'themelooks.org', 
      'resos.com', 
      'images.unsplash.com'
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
    unoptimized: true,
  },
};

export default nextConfig;
