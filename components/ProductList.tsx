// components/ProductList.tsx (可选优化版，无核心改动)
'use client';

import Image from 'next/image';
import { useAppStore } from '../app/store';
import { useTranslations } from 'next-intl';

interface ProductListProps {
  locale: string;
}

const ProductList = ({ locale }: ProductListProps) => {
  const products = useAppStore((state) => state.products);
  const t = useTranslations('common');

  // 可选优化1：兜底 products 为数组，避免 map 报错
  const safeProducts = products || [];

  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">{t('product.productTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {safeProducts.map((product) => (
            <a 
              key={product.id} 
              href={`/${locale}/${product.id}`} 
              className="block"
              // 可选优化2：添加 rel="noopener noreferrer"，增强链接安全性
              rel="noopener noreferrer"
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 overflow-hidden">
                  <Image 
                    src={product.imageUrl} 
                    alt={product.name || t('product.defaultName')} // 可选：兜底 alt 文本
                    width={400} 
                    height={192} 
                    className="w-full h-full object-cover" 
                    unoptimized
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold text-blue-600">¥{product.price.toLocaleString()}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;