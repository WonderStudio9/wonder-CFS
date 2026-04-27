'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { isValidVertical, VerticalId, VERTICALS, Vertical } from '@/lib/verticals';
import { track, captureUTM } from '@/lib/analytics';

type Ctx = {
  verticalId: VerticalId;
  vertical: Vertical;
  setVertical: (v: VerticalId) => void;
};

const VerticalCtx = createContext<Ctx | null>(null);

export const VerticalProvider = ({ children }: { children: ReactNode }) => {
  const [verticalId, setVerticalId] = useState<VerticalId>('interior');

  useEffect(() => {
    captureUTM();
    const params = new URLSearchParams(window.location.search);
    const v = params.get('v');
    if (isValidVertical(v)) setVerticalId(v);
    track('PageView');
  }, []);

  const setVertical = (v: VerticalId) => {
    setVerticalId(v);
    track('VerticalSelected', { vertical: v });
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('v', v);
      window.history.replaceState({}, '', url.toString());
    }
  };

  return (
    <VerticalCtx.Provider value={{ verticalId, vertical: VERTICALS[verticalId], setVertical }}>
      {children}
    </VerticalCtx.Provider>
  );
};

export const useVertical = () => {
  const ctx = useContext(VerticalCtx);
  if (!ctx) throw new Error('useVertical must be inside VerticalProvider');
  return ctx;
};
