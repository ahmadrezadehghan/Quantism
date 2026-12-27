/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  images: {
    qualities: [75, 88, 92],
    deviceSizes: [360, 480, 640, 768, 960, 1152, 1440, 1920],
  },
};

export default nextConfig;
