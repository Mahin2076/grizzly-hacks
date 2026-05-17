/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/grizzly-hacks',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig