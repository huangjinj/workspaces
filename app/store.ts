import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from './types';

interface AppState {
  products: Product[];
  isLoadingProducts: boolean;
  loadProductsFromUrl: (url: string) => Promise<void>;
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
      isLoadingProducts: false,
      language: undefined,
      setLanguage: (lang: string) => set({ language: lang }),
      // Allow direct updates from locale messages
      setProducts: (products: Product[]) => set({ products }),
      loadProductsFromUrl: async (url: string) => {
        set({ isLoadingProducts: true });
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data = await response.json();

          // Support both direct array JSON and object with a `products` array (e.g. locale messages)
          const productArray = Array.isArray(data) ? data : (Array.isArray(data?.products) ? data.products : null);

          if (Array.isArray(productArray) && productArray.every(item => 
            typeof item.id === 'number' && 
            typeof item.name === 'string' && 
            typeof item.price === 'number' && 
            typeof item.imageUrl === 'string'
          )) {
            set({ 
              products: productArray, 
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