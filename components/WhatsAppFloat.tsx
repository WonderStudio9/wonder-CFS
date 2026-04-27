'use client';

import { MessageCircle } from 'lucide-react';
import { useVertical } from './VerticalContext';
import { buildWhatsAppUrl } from '@/lib/constants';
import { track } from '@/lib/analytics';

export const WhatsAppFloat = () => {
  const { verticalId } = useVertical();
  const url = buildWhatsAppUrl({ vertical: verticalId });
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('Lead', { vertical: verticalId, channel: 'whatsapp', source: 'float' })}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_32px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform"
    >
      <MessageCircle size={26} strokeWidth={2} fill="white" />
    </a>
  );
};
