'use client';

import React, { useEffect } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { useAppStore } from '../../app/store';

// 定义 Props 类型（增强类型安全）
interface ClientIntlProviderProps {
  locale: string;
  messages: Record<string, any>;
  children: React.ReactNode;
}

export default function ClientIntlProvider({
  locale,
  messages,
  children,
}: ClientIntlProviderProps) {
  // 初始化 store 中的产品数据
  const setProducts = useAppStore((s) => (s as any).setProducts);

  useEffect(() => {
    // 增强校验：确保 products 是数组且 setProducts 存在
    if (Array.isArray(messages?.products) && setProducts) {
      setProducts(messages.products);
    }
  }, [messages, setProducts]);

  // 保留 timeZone 配置，避免 ENVIRONMENT_FALLBACK 错误
  return (
    <NextIntlClientProvider 
      locale={locale} 
      messages={messages} 
      timeZone="UTC"
    >
      {children}
    </NextIntlClientProvider>
  );
}