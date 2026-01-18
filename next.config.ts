// next.config.ts（Next.js 16 纯兼容版，无无效配置）
import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

// 仅关联 next-intl 配置，无多余实验性配置
const withNextIntl = createNextIntlPlugin('./next-intl.config.js');

const nextConfig: NextConfig = {
  // 静态导出核心配置（Next.js 16 完全支持）
  output: 'export',
  basePath: '',
  assetPrefix: './',
  reactStrictMode: false,
  trailingSlash: true,
  // 图片静态导出配置（必加）
  images: {
    unoptimized: true,
  },
  // 仅保留 Next.js 16 支持的配置，删除所有 experimental
  reactCompiler: false // React 19 兼容核心配置（Next.js 16 支持）
};

// 核心：用 withNextIntl 包装配置
export default withNextIntl(nextConfig);
