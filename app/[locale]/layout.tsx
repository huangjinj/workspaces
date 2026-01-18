// app/[locale]/layout.tsx（Next.js 16 官方兼容版）
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

// 核心修复：适配 Next.js 16 的 LayoutProps 类型（params 为 Promise）
interface LocaleLayoutProps {
  children: ReactNode;
  // 关键：params 是 Promise 类型（Next.js 16 强制）
  params: Promise<{
    locale: string;
  }>;
}

// 修复：异步解析 params，返回 ReactNode（非 Promise<Element>）
export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  // 核心：await 解析 Promise 类型的 params
  const { locale } = await params;
  // 加载文案（next-intl v4+ 标准写法）
  const messages = await getMessages({ locale });
  
  // 返回纯 ReactNode，符合 Next.js 16 类型要求
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

// 基础元数据
export const metadata: Metadata = {
  title: 'My Products',
  description: 'My Products'
};

// 禁用 React Compiler（React 19 兼容）
export const reactCompiler = false;