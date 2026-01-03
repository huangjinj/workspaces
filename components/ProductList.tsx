import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAppStore } from '../app/store';
import { useTranslations } from 'next-intl';

const ProductList = () => {
  const products = useAppStore((state) => state.products);
  const t = useTranslations('common');
  const params = useParams();
  const locale = params.locale as string;

  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">{t('product.productTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link key={product.id} href={`/${locale}/${product.id}`} className="block">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 overflow-hidden">
                  <Image src={product.imageUrl} alt={product.name} width={400} height={192} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold text-blue-600">¥{product.price.toLocaleString()}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductList;