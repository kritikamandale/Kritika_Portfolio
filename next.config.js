/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep live Webpack chunks intact when a production build runs locally.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  images: {
    // Include the small card slots and the portrait's native width.
    imageSizes: [16, 32, 48, 64, 96, 128, 160, 256, 320, 384, 480],
    deviceSizes: [640, 750, 828, 907, 1080, 1200, 1920, 2048, 3840],
  },
  devIndicators: false
}

export default nextConfig;
