// components/ContactOverlay.tsx (终极极简版，无 isMounted 状态)
'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

interface ContactOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactOverlay({ open, onClose }: ContactOverlayProps) {
  // 仅保留核心 Hook 和条件返回，移除所有客户端状态
  const t = useTranslations('common');
  
  // 仅条件返回，无其他状态修改
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded shadow-lg max-w-sm mx-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold">{t('footer.contact.webChatLabel')} & Contacts</h3>
          <button onClick={onClose} className="text-gray-600 hover:text-black">Close</button>
        </div>
        <div className="space-y-3">
          {/* 纯静态链接，无任何函数调用 */}
          <a className="text-indigo-600 hover:underline" href={`mailto:${t('footer.contact.email')}`}>
            <strong>{t('footer.contact.emailLabel')}: </strong>{t('footer.contact.email')}
          </a>
          <a className="text-indigo-600 hover:underline" href={`tel:${t('footer.contact.phone')}`}>
            <strong>{t('footer.contact.phoneLabel')}: </strong>{t('footer.contact.phone')}
          </a>
          <div className="flex items-center gap-3">
            <Image 
              src="./images/weChat_Huang.jpg" 
              alt={t('footer.contact.webChatAlt')} 
              width={100} 
              height={100}
              unoptimized
              className="rounded"
            />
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