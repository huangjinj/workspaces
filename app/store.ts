import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from './types';

interface AppState {
  products: Product[];
  isLoadingProducts: boolean;
  productsLoadedFromExternal: boolean;
  loadProductsFromUrl: (url: string) => Promise<void>;
  language?: string;
  setLanguage: (lang: string) => void;
}

// 创建持久化Store
const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isAdminLoggedIn: false,
      products: [
        { id: 1, name: '高性能笔记本电脑', price: 8999, imageUrl: '/images/1.jpg' },
        { id: 2, name: '无线蓝牙耳机', price: 699, imageUrl: '/images/2.jpg' },
        { id: 3, name: '智能手表', price: 2499, imageUrl: '/images/3.jpg' },
      ],
      isLoadingProducts: false,
      productsLoadedFromExternal: false,
      language: undefined,
      setLanguage: (lang: string) => set({ language: lang }),
      loadProductsFromUrl: async (url: string) => {
        set({ isLoadingProducts: true });
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data = await response.json();
          if (Array.isArray(data) && data.every(item => 
            typeof item.id === 'number' && 
            typeof item.name === 'string' && 
            typeof item.price === 'number' && 
            typeof item.imageUrl === 'string'
          )) {
            set({ 
              products: data, 
              productsLoadedFromExternal: true,
              isLoadingProducts: false 
            });
          } else {
            throw new Error('Invalid product data format');
          }
        } catch (error) {
          console.error('Failed to load products:', error);
          set({ isLoadingProducts: false });
          throw error;
        }
      },
    }),
    {
      name: 'app-storage',
      // Persist language and external loading state
      partialize: (state) => ({
        productsLoadedFromExternal: state.productsLoadedFromExternal,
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