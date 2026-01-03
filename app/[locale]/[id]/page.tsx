'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import ContactOverlay from '../../../components/ContactOverlay';
import { useAppStore } from '../../store';
import { useTranslations } from 'next-intl';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const t = useTranslations('common');
  const products = useAppStore((state) => state.products);
  const [showContact, setShowContact] = useState(false);

  const productId = parseInt(params.id as string, 10);
  const product = products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h1>
          <Link href="/" className="text-blue-600 hover:underline">Back to Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <button
          onClick={() => router.back()}
          className="mb-6 text-blue-600 hover:underline"
        >
          ← Back
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={600}
              height={600}
              className="object-contain w-full h-auto"
            />
          </div>
          <div className="md:w-1/2">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
            <p className="text-2xl font-bold text-blue-600 mb-6">¥{product.price.toLocaleString()}</p>

            {product.manufacturer && (
              <p className="text-sm text-gray-600 mb-2"><strong>Manufacturer:</strong> {product.manufacturer}</p>
            )}
            {product.material && (
              <p className="text-sm text-gray-600 mb-2"><strong>Material:</strong> {product.material}</p>
            )}
            {product.functionality && (
              <p className="text-sm text-gray-600 mb-2"><strong>Functionality:</strong> {product.functionality}</p>
            )}
            {product.style && (
              <p className="text-sm text-gray-600 mb-2"><strong>Style:</strong> {product.style}</p>
            )}

            {product.specs && Object.keys(product.specs).length > 0 && (
              <div className="mt-6">
                <h2 className="text-xl font-semibold mb-3">Specifications</h2>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                  {Object.entries(product.specs).map(([k, v]) => (
                    <li key={k}><strong className="capitalize">{k.replace(/([A-Z])/g, ' $1')}: </strong>{String(v)}</li>
                  ))}
                </ul>
              </div>
            )}

            {product.colors && product.colors.length > 0 && (
              <div className="mt-6">
                <h2 className="text-xl font-semibold mb-3">Available Colors</h2>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((c: string) => (
                    <span key={c} className="px-3 py-1 rounded border text-sm bg-gray-100">{c}</span>
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-6">
                <h2 className="text-xl font-semibold mb-3">Sizes</h2>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((s: string) => (
                    <span key={s} className="px-3 py-1 rounded border text-sm bg-gray-100">{s}</span>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => setShowContact(true)}
              className="mt-8 w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors"
            >
              {t('footer.contact.emailLabel')} / {t('footer.contact.phoneLabel')} - Contact Us
            </button>

            <ContactOverlay open={showContact} onClose={() => setShowContact(false)} />
          </div>
        </div>
      </div>
    </div>
  );
}