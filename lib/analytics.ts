'use client';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    Razorpay?: new (options: unknown) => { open: () => void };
  }
}

export const track = (
  event: string,
  params: Record<string, string | number | boolean | undefined> = {}
) => {
  if (typeof window === 'undefined') return;
  try {
    if (window.fbq) {
      const standardEvents = ['PageView', 'ViewContent', 'InitiateCheckout', 'Purchase', 'Schedule', 'Lead'];
      if (standardEvents.includes(event)) {
        window.fbq('track', event, params);
      } else {
        window.fbq('trackCustom', event, params);
      }
    }
    if (window.gtag) {
      window.gtag('event', event.toLowerCase().replace(/\s+/g, '_'), params);
    }
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') console.warn('analytics error', err);
  }
};

export const captureUTM = () => {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
  const utm: Record<string, string> = {};
  keys.forEach((k) => {
    const v = params.get(k);
    if (v) utm[k] = v;
  });
  if (Object.keys(utm).length > 0) {
    sessionStorage.setItem('utm', JSON.stringify(utm));
  }
  return utm;
};

export const getStoredUTM = (): Record<string, string> => {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(sessionStorage.getItem('utm') || '{}');
  } catch {
    return {};
  }
};
