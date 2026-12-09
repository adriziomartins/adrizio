/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    agentUpgrade: 'security',
  },

  images: {
    qualities: [60, 75],
  },

  allowedDevOrigins: ['192.168.1.4'],
}

export default nextConfig
