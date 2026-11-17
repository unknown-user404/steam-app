/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.steamstatic.com',
        pathname: '/**'
      }
    ]
  }
}

module.exports = nextConfig
