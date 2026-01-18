// app/[locale]/load-messages.tsx (纯服务端组件，处理异步逻辑)
import React from 'react';
import { ReactNode } from 'react';

interface LoadMessagesProps {
  locale: string;
  children: (messages: Record<string, any>) => ReactNode;
}

// 同步组件包裹异步逻辑，返回 JSX 而非 Promise
export default function LoadMessages({ locale, children }: LoadMessagesProps) {
  // 使用动态 import + React 缓存，避免重复加载
  const getMessages = async () => {
    try {
      return (await import(`../../messages/${locale}.json`)).default;
    } catch (error) {
      console.error(`加载 ${locale} 翻译文件失败，使用默认 en-US`, error);
      return (await import(`../../messages/en-US.json`)).default;
    }
  };

  // 关键：使用 React.lazy + Suspense 处理异步 import（替代直接 await）
  const LazyMessages = React.lazy(() => 
    getMessages().then(messages => ({ default: () => children(messages) }))
  );

  return (
    <React.Suspense fallback={<div>Loading translations...</div>}>
      <LazyMessages />
    </React.Suspense>
  );
}