// app/ClientI18nProvider.tsx
'use client';

import { useEffect } from 'react';
import './i18n'; // initialize i18n
import i18n from 'i18next';
import { useAppStore, detectBrowserLanguage } from './store';

// 定义支持的语言列表（和其他地方保持一致）
const SUPPORTED_LOCALES = ['en-US', 'zh-CN'];

interface ClientI18nProviderProps {
  children: React.ReactNode;
  initialLocale: string; // 接收路由传递的初始 locale
}

export default function ClientI18nProvider({ children, initialLocale }: ClientI18nProviderProps) {
  const language = useAppStore((s) => (s as any).language);
  const setLanguage = useAppStore((s) => (s as any).setLanguage);

  useEffect(() => {
    // 步骤 1：校验路由传递的 locale 是否合法
    const validInitialLocale = SUPPORTED_LOCALES.includes(initialLocale) 
      ? initialLocale 
      : 'en-US';

    // 步骤 2：优先使用路由的 locale，而非仅检测浏览器语言
    if (!language) {
      // 若 store 无语言，使用路由 locale（兜底用浏览器检测）
      const finalLocale = validInitialLocale || detectBrowserLanguage();
      setLanguage?.(finalLocale);
      i18n.changeLanguage(finalLocale);
    } else if (language !== validInitialLocale) {
      // 若 store 语言和路由 locale 不一致，同步更新
      setLanguage?.(validInitialLocale);
      i18n.changeLanguage(validInitialLocale);
    }
  }, [language, setLanguage, initialLocale]);

  return <>{children}</>;
}