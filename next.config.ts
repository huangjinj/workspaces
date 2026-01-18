import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 关键1：必须准确写 `output: 'export'`（拼写错误是最常见原因）
  output: 'export',
  // 适配 GitHub Pages 的路径（必填，和仓库名一致）
  basePath: '/workspaces',
  // 禁用冲突配置（旧版 target 会覆盖 output）
  // target: 'server', // 若有这行，必须删掉！
  reactStrictMode: true,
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
