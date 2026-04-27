'use client';

import { Building2, HeartPulse, Palette } from 'lucide-react';
import clsx from 'clsx';
import { useVertical } from './VerticalContext';
import { VERTICAL_LIST, VerticalId } from '@/lib/verticals';

const ICONS: Record<VerticalId, typeof Palette> = {
  interior: Palette,
  realestate: Building2,
  healthcare: HeartPulse
};

export const VerticalSwitcher = ({ size = 'md' }: { size?: 'sm' | 'md' }) => {
  const { verticalId, setVertical } = useVertical();

  return (
    <div
      className={clsx(
        'inline-flex items-center gap-1 p-1 rounded-full bg-bg-elevated border border-border',
        size === 'sm' ? 'text-[11px]' : 'text-xs'
      )}
      role="tablist"
      aria-label="Choose your industry"
    >
      {VERTICAL_LIST.map((v) => {
        const Icon = ICONS[v.id];
        const active = v.id === verticalId;
        return (
          <button
            key={v.id}
            role="tab"
            aria-selected={active}
            onClick={() => setVertical(v.id)}
            className={clsx(
              'flex items-center gap-2 font-bold uppercase tracking-[0.12em] rounded-full whitespace-nowrap transition-all',
              size === 'sm' ? 'px-3 py-1.5' : 'px-5 py-2',
              active
                ? 'bg-lime text-text-on-lime shadow-[0_0_24px_rgba(200,255,0,0.3)]'
                : 'text-text-muted hover:text-text-primary'
            )}
          >
            <Icon size={size === 'sm' ? 12 : 14} strokeWidth={2.5} />
            {v.shortLabel}
          </button>
        );
      })}
    </div>
  );
};
