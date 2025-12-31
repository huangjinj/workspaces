'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ChangeEvent, FormEvent, useState, useRef } from 'react';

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
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProduct: (id: number, updates: Partial<Product>) => void;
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
    }),
    {
      name: 'app-storage',
    }
  )
);

// 4. 登录表单组件
const LoginForm = () => {
  const login = useAppStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(email, password);
    if (!success) {
      setError('邮箱或密码错误，请重试。');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">管理员登录</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="admin@company.com"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">密码</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="admin123"
            required
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          登录
        </button>
      </form>
    </div>
  );
};

// 5. 公司介绍模块
const CompanyIntro = () => {
  return (
    <section className="py-12 px-4 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">关于我们</h2>
        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
          我们是一家专注于提供高品质科技产品的创新公司。致力于通过前沿技术改善人们的生活，我们的产品以卓越的设计、可靠的性能和优秀的用户体验而闻名。自成立以来，我们始终坚持客户至上，不断创新，力求在每一个细节上都做到最好。
        </p>
      </div>
    </section>
  );
};

// 6. 产品列表模块（只读）
const ProductList = () => {
  const products = useAppStore((state) => state.products);

  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">我们的产品</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-2xl font-bold text-blue-600">¥{product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 7. 管理员编辑面板组件
const AdminPanel = () => {
  const products = useAppStore((state) => state.products);
  const updateProduct = useAppStore((state) => state.updateProduct);
  const logout = useAppStore((state) => state.logout);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleInputChange = (id: number, field: keyof Product, value: string | number) => {
    updateProduct(id, { [field]: value });
  };

  const handleImageUpload = (id: number, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        updateProduct(id, { imageUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = (index: number) => {
    fileInputRefs.current[index]?.click();
  };

  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">产品管理面板</h2>
          <button
            onClick={logout}
            className="bg-red-500 text-white py-2 px-6 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            退出登录
          </button>
        </div>
        <div className="space-y-8">
          {products.map((product, index) => (
            <div key={product.id} className="bg-white p-6 rounded-xl shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                  <div className="h-64 w-full overflow-hidden rounded-lg border border-gray-200">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    ref={(el) => { fileInputRefs.current[index] = el; }}
                    onChange={(e) => handleImageUpload(product.id, e)}
                    className="hidden"
                  />
                  <button
                    onClick={() => triggerFileInput(index)}
                    className="w-full mt-4 bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300"
                  >
                    更换图片
                  </button>
                </div>
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">产品名称</label>
                    <input
                      type="text"
                      value={product.name}
                      onChange={(e) => handleInputChange(product.id, 'name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">价格 (¥)</label>
                    <input
                      type="number"
                      value={product.price}
                      onChange={(e) => handleInputChange(product.id, 'price', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500">产品ID: {product.id}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 8. 主客户端组件
export default function HomePage() {
  const isAdminLoggedIn = useAppStore((state) => state.isAdminLoggedIn);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <h1 className="text-3xl font-bold text-gray-900">科技产品展示平台</h1>
        </div>
      </header>
      <main>
        {!isAdminLoggedIn && <LoginForm />}
        <CompanyIntro />
        <ProductList />
        {isAdminLoggedIn && <AdminPanel />}
      </main>
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <p>© 2023 科技产品展示平台. 版权所有.</p>
          <p className="mt-2 text-gray-400">本页面为前端演示，所有数据保存在浏览器本地。</p>
        </div>
      </footer>
    </div>
  );
}
