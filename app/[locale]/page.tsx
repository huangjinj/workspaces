'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { useAppStore } from '../store';
import { useTranslations } from 'next-intl';
import CompanyIntro from '../../components/CompanyIntro';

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

export default function HomePage() {
  const loadProductsFromUrl = useAppStore((state) => state.loadProductsFromUrl);
  const productsLoadedFromExternal = useAppStore((state) => state.productsLoadedFromExternal);

  useEffect(() => {
    if (!productsLoadedFromExternal) {
      const productsUrl = process.env.NEXT_PUBLIC_PRODUCTS_URL || '/products.json';
      loadProductsFromUrl(productsUrl).catch((error) => {
        console.log('Failed to load external products, using local data:', (error as Error).message);
      });
    }
  }, [loadProductsFromUrl, productsLoadedFromExternal]);

  const t = useTranslations('common');

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <h1 className="text-3xl font-bold text-gray-900">{t('header.siteTitle')}</h1>
        </div>
      </header>
      <main>
        <CompanyIntro />
        <ProductList />
      </main>
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <p>{t('footer.copyright')}</p>
          <p className="mt-2 text-gray-400">{t('footer.note')}</p>
        </div>
      </footer>
    </div>
  );
}
