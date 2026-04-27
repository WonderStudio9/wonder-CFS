'use client';

import { ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Reveal } from './ui/Reveal';
import { useVertical } from './VerticalContext';
import { buildBookingUrl, buildWhatsAppUrl } from '@/lib/constants';
import { track, getStoredUTM } from '@/lib/analytics';

export const Urgency = () => {
  const { verticalId } = useVertical();
  const bookingUrl = buildBookingUrl({ vertical: verticalId, utm: getStoredUTM() });
  const whatsAppUrl = buildWhatsAppUrl({ vertical: verticalId });
  return (
  <SectionWrapper id="urgency" className="bg-bg-secondary/40 border-y border-border">
    <Reveal>
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-lime/10 border border-lime/30 mb-8">
          <span className="w-2 h-2 rounded-full bg-lime animate-pulse-dot" />
          <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-text-secondary">
            Onboarding Spots This Month:
          </span>
          <span className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <span key={`t-${i}`} className="w-2 h-2 rounded-full bg-text-muted/40" />
            ))}
            {[4, 5].map((i) => (
              <span key={`o-${i}`} className="w-2 h-2 rounded-full bg-lime" />
            ))}
          </span>
          <span className="font-display font-extrabold text-lime text-sm">2 Remaining</span>
        </div>

        <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-[1.05] tracking-tight mb-5">
          Your next great client is{' '}
          <span className="text-lime">already</span> out there.
        </h2>
        <p className="text-base md:text-lg text-text-secondary max-w-xl mx-auto leading-[1.7] mb-9">
          They just can't find you through the noise — or when they do, they're getting lost in your inbox.
          Install the system that finds, filters, and delivers them. Ready to buy.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('Schedule', { vertical: verticalId, source: 'urgency' })}
            className="inline-flex items-center gap-2 px-8 py-4 bg-lime text-text-on-lime rounded-full font-display font-extrabold text-sm uppercase tracking-[0.12em] shadow-[0_0_40px_rgba(200,255,0,0.3)] hover:scale-[1.02] transition"
          >
            <Calendar size={16} strokeWidth={2.5} />
            Book Free Strategy Call <ArrowRight size={16} strokeWidth={2.5} />
          </a>
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('Lead', { vertical: verticalId, channel: 'whatsapp', source: 'urgency' })}
            className="inline-flex items-center gap-2 px-7 py-4 bg-transparent border border-border text-text-primary rounded-full font-display font-bold text-sm hover:border-lime/40 hover:text-lime transition"
          >
            <MessageCircle size={15} strokeWidth={2.5} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </Reveal>
  </SectionWrapper>
  );
};
