'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Calendar } from 'lucide-react';
import { VerticalSwitcher } from './VerticalSwitcher';
import { useVertical } from './VerticalContext';
import { buildBookingUrl } from '@/lib/constants';
import { track, getStoredUTM } from '@/lib/analytics';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { verticalId } = useVertical();
  const bookingUrl = buildBookingUrl({ vertical: verticalId, utm: getStoredUTM() });

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={clsx(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-bg-primary/80 backdrop-blur-xl border-b border-border'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a href="#hero" className="flex items-baseline gap-2 font-display font-extrabold text-sm uppercase tracking-[0.18em]">
          <span className="text-lime">Wonder</span>
          <span className="hidden sm:inline text-text-muted text-[10px] tracking-[0.24em]">
            — Client Filter System
          </span>
        </a>

        <div className="hidden md:block">
          <VerticalSwitcher size="sm" />
        </div>

        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('Schedule', { vertical: verticalId, source: 'navbar' })}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-lime text-text-on-lime rounded-full text-xs font-bold uppercase tracking-[0.12em] shadow-[0_0_24px_rgba(200,255,0,0.25)] hover:scale-[1.02] transition-transform"
        >
          <Calendar size={13} strokeWidth={2.5} />
          Book Demo
        </a>
      </div>

      <div className="md:hidden border-t border-border bg-bg-primary/90 backdrop-blur-xl px-6 py-3 overflow-x-auto">
        <VerticalSwitcher size="sm" />
      </div>
    </header>
  );
};
