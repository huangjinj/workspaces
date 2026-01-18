import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpApi from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(initReactI18next)
  .use(HttpApi)
  .use(LanguageDetector)
  .init({
    supportedLngs: ['en-US', 'zh-CN'],
    fallbackLng: 'en-US',
    debug: false, // 生产环境关闭调试
    ns: ['common', 'product'],
    defaultNS: 'common',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    backend: {
      loadPath: '/{{lng}}.json', // 对应 public/en-US.json、public/zh-CN.json
    },
    interpolation: { escapeValue: false },
  });

export default i18n;