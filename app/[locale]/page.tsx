// app/[locale]/page.tsx（解决 readonly 数组类型报错）
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import HomePageClient from './HomePageClient';

// 显式类型声明
interface HomePageProps {
  params: {
    locale: string;
  };
}

// 核心修复：移除 as const，返回可变数组（Next.js 16 要求）
export async function generateStaticParams() {
  // 移除 as const → 从 readonly 数组变为普通可变数组
  return [{ locale: 'en-US' }, { locale: 'zh-CN' }];
}

// 元数据生成
export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'common' });
  return {
    title: t('header.siteTitle'),
    description: t('footer.note')
  };
}

// 页面组件
export default async function Home({ params }: HomePageProps) {
  return <HomePageClient locale={params.locale} />;
}