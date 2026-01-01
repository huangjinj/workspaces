'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect } from 'react';
import { useAppStore } from './types';

// 4. 公司介绍模块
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
                <Image src={product.imageUrl} alt={product.name} width={400} height={192} className="w-full h-full object-cover" />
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

// 7. 主客户端组件
export default function HomePage() {
  const isAdminLoggedIn = useAppStore((state) => state.isAdminLoggedIn);
  const loadProductsFromUrl = useAppStore((state) => state.loadProductsFromUrl);
  const productsLoadedFromExternal = useAppStore((state) => state.productsLoadedFromExternal);

  useEffect(() => {
    // Only load from external source if not already loaded and not admin
    if (!productsLoadedFromExternal && !isAdminLoggedIn) {
      // You can configure this URL to point to your hosted products.json file
      const productsUrl = process.env.NEXT_PUBLIC_PRODUCTS_URL || '/products.json';
      
      loadProductsFromUrl(productsUrl).catch((error) => {
        console.log('Failed to load external products, using local data:', error.message);
      });
    }
  }, [loadProductsFromUrl, productsLoadedFromExternal, isAdminLoggedIn]);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">科技产品展示平台</h1>
          <nav>
            {isAdminLoggedIn ? (
              <Link href="/admin" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                管理员面板
              </Link>
            ) : (
              <Link href="/login" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                管理员登录
              </Link>
            )}
          </nav>
        </div>
      </header>
      <main>
        <CompanyIntro />
        <ProductList />
      </main>
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <p>© 2025 产品展示平台. 版权所有.</p>
          <p className="mt-2 text-gray-400">本页面为前端演示，所有数据保存在浏览器本地。</p>
        </div>
      </footer>
    </div>
  );
}
