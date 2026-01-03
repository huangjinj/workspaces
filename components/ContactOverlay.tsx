'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { trackContactClick } from '../lib/analytics';

export default function ContactOverlay({ open, onClose }: { open: boolean; onClose: () => void; }) {
  const t = useTranslations('common');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (open) {
      // trigger entry animation after mount
      requestAnimationFrame(() => setMounted(true));
      return () => setMounted(false);
    }
    // no-op when not open; component will be unmounted
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div
        className={`bg-white p-4 rounded shadow-lg max-w-sm mx-4 transform transition-all duration-200 ease-out ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold">{t('footer.contact.webChatLabel')} & Contacts</h3>
          <button onClick={onClose} className="text-gray-600 hover:text-black">Close</button>
        </div>

        <div className="space-y-3">
          <div>
            <a
              className="text-indigo-600 hover:underline"
              href={`mailto:${t('footer.contact.email')}`}
              onClick={() => trackContactClick('email')}
            >
              <strong>{t('footer.contact.emailLabel')}: </strong>{t('footer.contact.email')}
            </a>
          </div>
          <div>
            <a
              className="text-indigo-600 hover:underline"
              href={`tel:${t('footer.contact.phone')}`}
              onClick={() => trackContactClick('phone')}
            >
              <strong>{t('footer.contact.phoneLabel')}: </strong>{t('footer.contact.phone')}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => trackContactClick('weChat')} className="focus:outline-none">
              <Image src="/images/weChat_Huang.jpg" alt={t('footer.contact.webChatAlt')} width={100} height={100} />
            </button>
            <div>
              <div className="font-semibold">{t('footer.contact.webChatLabel')}</div>
              <div className="text-sm text-gray-600">Scan to contact via WeChat</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}