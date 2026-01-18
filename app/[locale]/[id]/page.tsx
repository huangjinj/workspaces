// app/[locale]/[id]/page.tsx (极简版，无动态导入，无额外状态)
import fs from 'fs';
import path from 'path';
import ProductDetailClient from './ProductDetailClient';

const SUPPORTED_LOCALES = ['en-US', 'zh-CN'];
type SupportedLocale = typeof SUPPORTED_LOCALES[number];

interface ProductPageProps {
  params: {
    locale: string;
    id: string;
  };
}

const getProducts = (locale: string) => {
  const validLocale = SUPPORTED_LOCALES.includes(locale as SupportedLocale) 
    ? (locale as SupportedLocale) 
    : 'en-US';

  try {
    const filePath = path.resolve(process.cwd(), 'messages', `${validLocale}.json`);
    if (!fs.existsSync(filePath)) return [];
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(fileContent);
    return data.products || [];
  } catch (error) {
    return [];
  }
};

export default function ProductDetailPage({ params }: ProductPageProps) {
  const { locale, id } = params;
  const validId = ['1', '2', '3'].includes(id) ? id : '1';
  const products = getProducts(locale);
  const productId = parseInt(validId, 10);
  const product = products.find((p: any) => p.id === productId) || {};
  const finalLocale = SUPPORTED_LOCALES.includes(locale as SupportedLocale) 
    ? (locale as SupportedLocale) 
    : 'en-US';

  // 直接返回组件，无额外逻辑
  return <ProductDetailClient product={product} locale={finalLocale} />;
}

export async function generateStaticParams() {
  const params = [];
  for (const locale of ['en-US', 'zh-CN']) {
    for (const id of ['1', '2', '3']) {
      params.push({ locale, id });
    }
  }
  return params;
}