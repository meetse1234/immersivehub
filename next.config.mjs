/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // 👇 This is the new block you needed to add
  experimental: {
    allowedDevOrigins: ["http://192.168.31.100:3000"],
  },
};

export default nextConfig;