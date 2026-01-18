import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 关键2：禁用 Image 组件的服务端优化（GitHub Pages 不支持，必加）
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'huangjinj.github.io',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
