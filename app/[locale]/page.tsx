'use client';

import { useTranslations } from 'next-intl';
import CompanyIntro from '../../components/CompanyIntro';
import ProductList from '../../components/ProductList';

export default function HomePage() {
  // Products are initialized from server-side `messages/{locale}.json` via ClientIntlProvider.
  // No client fetch is required by default.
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
