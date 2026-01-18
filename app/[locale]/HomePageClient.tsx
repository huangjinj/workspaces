// app/[locale]/HomePageClient.tsx（v4+ 极简版，无冗余嵌套）
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import CompanyIntro from '../../components/CompanyIntro';
import ProductList from '../../components/ProductList';
import ContactOverlay from '../../components/ContactOverlay';

// 仅接收 locale，无需传递 messages（v4+ 自动从 Provider 获取）
interface HomePageClientProps {
  locale: string;
}

export default function HomePageClient({ locale }: HomePageClientProps) {
  const [showContact, setShowContact] = useState(false);
  // v4+ 标准写法：直接调用，自动从 Provider 获取 locale/messages
  const t = useTranslations('common');

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <h1 className="text-3xl font-bold text-gray-900">{t('header.siteTitle')}</h1>
        </div>
      </header>
      <main>
        {/* 仅传递 locale，messages 由 Provider 自动注入 */}
        <CompanyIntro locale={locale} />
        <ProductList locale={locale} />
      </main>
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <p>{t('footer.copyright')}</p>
          <p className="mt-2 text-gray-400">{t('footer.note')}</p>
          <div className="mt-4 space-y-2">
            <div>
              <a className="text-indigo-300 hover:text-indigo-100" href={`mailto:${t('footer.contact.email')}`}>
                <strong>{t('footer.contact.emailLabel')}: </strong>{t('footer.contact.email')}
              </a>
            </div>
            <div>
              <a className="text-indigo-300 hover:text-indigo-100" href={`tel:${t('footer.contact.phone')}`}>
                <strong>{t('footer.contact.phoneLabel')}: </strong>{t('footer.contact.phone')}
              </a>
            </div>
            <div className="mt-3">
              <button
                onClick={() => setShowContact(true)}
                className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-600 hover:bg-indigo-700 rounded"
              >
                <Image 
                  src="./images/weChat_Huang.jpg" 
                  alt={t('footer.contact.webChatAlt')} 
                  width={28} 
                  height={28} 
                  className="rounded" 
                  unoptimized
                />
                <span>{t('footer.contact.webChatLabel')}</span>
              </button>
            </div>
          </div>
        </div>
        <ContactOverlay open={showContact} onClose={() => setShowContact(false)} />
      </footer>
    </div>
  );
}