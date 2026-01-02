'use client';

import React, { useEffect } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { useAppStore } from '../../app/store';

export default function ClientIntlProvider({
  locale,
  messages,
  children,
}: {
  locale: string;
  messages: Record<string, any>;
  children: React.ReactNode;
}) {
  // Initialize store products from locale messages if available
  const setProducts = useAppStore((s) => (s as any).setProducts);

  useEffect(() => {
    if (messages?.products && Array.isArray(messages.products) && setProducts) {
      // Basic validation could be added here; assume messages are trusted
      setProducts(messages.products);
    }
  }, [messages, setProducts]);

  // Provide a default timeZone to avoid ENVIRONMENT_FALLBACK errors
  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="UTC">
      {children}
    </NextIntlClientProvider>
  );
} 
