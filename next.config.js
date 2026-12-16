/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // ajax.tsx の next/image で Steam のゲーム画像を使えるように、外部画像の取得先を指定する。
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
