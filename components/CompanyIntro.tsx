'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

const CompanyIntro: React.FC = () => {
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