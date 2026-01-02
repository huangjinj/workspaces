import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from './types';

interface AppState {
  products: Product[];
  // Allow setting products directly from messages
  setProducts: (products: Product[]) => void;
  language?: string;
  setLanguage: (lang: string) => void;
} 

// 创建持久化Store
const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isAdminLoggedIn: false,
      products: [],
      language: undefined,
      setLanguage: (lang: string) => set({ language: lang }),
      // Allow direct updates from locale messages
      setProducts: (products: Product[]) => set({ products }),
    }),
    {
      name: 'app-storage',
      // Persist only language
      partialize: (state) => ({
        language: state.language,
      }),
    }
  )
);

// 检测浏览器语言
const detectBrowserLanguage = (): string => {
  const browserLang = navigator.language;
  const shortLang = browserLang.split('-')[0];
  
  // 支持的语言列表
  const supportedLanguages = ['en-US', 'zh-CN'];
  
  // 精确匹配
  if (supportedLanguages.includes(browserLang)) {
    return browserLang;
  }
  
  // 语言代码匹配
  const matchedLang = supportedLanguages.find(lang => lang.startsWith(shortLang));
  return matchedLang || 'en-US';
};

export { useAppStore, detectBrowserLanguage };