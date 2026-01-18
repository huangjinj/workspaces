import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My products",
  description: "My products",
};

// 关键修复 1：移除 async，根布局改为同步函数（静态导出要求）
// 关键修复 2：移除 params 解析（根布局无需处理 locale，由子页面传递）
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
  // 移除 params：根布局不接收动态路由参数
}>) {
  // 关键修复 3：lang 设为固定值（locale 由子页面处理，避免根布局路由依赖）
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true} // 关键：禁用水合警告，避免静态/客户端渲染冲突
      >
        {children}
      </body>
    </html>
  );
}