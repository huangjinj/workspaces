import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 1. 定义产品类型
interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
}

// 2. 定义Store状态类型
interface AppState {
  isAdminLoggedIn: boolean;
  products: Product[];
  isLoadingProducts: boolean;
  productsLoadedFromExternal: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProduct: (id: number, updates: Partial<Product>) => void;
  loadProductsFromUrl: (url: string) => Promise<void>;
  exportProducts: () => string;
}

// 3. 创建持久化Store
const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAdminLoggedIn: false,
      products: [
        { id: 1, name: '高性能笔记本电脑', price: 8999, imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400' },
        { id: 2, name: '无线蓝牙耳机', price: 699, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
        { id: 3, name: '智能手表', price: 2499, imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
      ],
      isLoadingProducts: false,
      productsLoadedFromExternal: false,
      login: (email: string, password: string) => {
        const isValid = email === 'admin@company.com' && password === 'admin123';
        if (isValid) {
          set({ isAdminLoggedIn: true });
        }
        return isValid;
      },
      logout: () => set({ isAdminLoggedIn: false }),
      updateProduct: (id: number, updates: Partial<Product>) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, ...updates } : product
          ),
        }));
      },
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
      exportProducts: () => {
        const products = get().products;
        return JSON.stringify(products, null, 2);
      },
    }),
    {
      name: 'app-storage',
      // Only persist certain state, not the external loading flags
      partialize: (state) => ({
        isAdminLoggedIn: state.isAdminLoggedIn,
        products: state.productsLoadedFromExternal ? [] : state.products, // Don't persist external products
        productsLoadedFromExternal: state.productsLoadedFromExternal,
      }),
    }
  )
);

export { useAppStore };
export type { Product };
