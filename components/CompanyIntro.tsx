// components/CompanyIntro.tsx（v4+ 极简版）
'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

interface CompanyIntroProps {
  locale: string; // 仅接收 locale，无需 messages
}

const CompanyIntro: React.FC<CompanyIntroProps> = ({ locale }) => {
  // v4+ 自动从上层 Provider 获取 messages，无需手动传递
  const t = useTranslations('common');

  return (
    <section className="py-12 px-4 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">{t('companyIntro.title')}</h2>
        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
          {t('companyIntro.description')}
        </p>
      </div>
    </section>
  );
};

export default CompanyIntro;