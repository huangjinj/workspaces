'use client';

import { useEffect } from 'react';
import './i18n'; // initialize i18n
import i18n from 'i18next';
import { useAppStore, detectBrowserLanguage } from './store';

export default function ClientI18nProvider({ children }: { children: React.ReactNode }) {
  const language = useAppStore((s) => (s as any).language);
  const setLanguage = useAppStore((s) => (s as any).setLanguage);

  useEffect(() => {
    // If store language not set, detect and set it
    if (!language) {
      const matched = detectBrowserLanguage();
      setLanguage?.(matched);
      i18n.changeLanguage(matched);
      return;
    }
    i18n.changeLanguage(language);
  }, [language, setLanguage]);

  return <>{children}</>;
}