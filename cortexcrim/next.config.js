/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['recharts', 'd3-geo', 'lucide-react'],
  },
};

module.exports = nextConfig;