import { CheckCircle2, Calendar, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { SITE, buildWhatsAppUrl } from '@/lib/constants';

export const metadata = {
  title: 'Demo Booked — Wonder Client Filter System',
  robots: { index: false }
};

export default function ThankYou() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-lg w-full text-center">
        <div className="inline-flex w-20 h-20 rounded-full bg-lime/10 border border-lime/30 items-center justify-center mb-8">
          <CheckCircle2 size={40} className="text-lime" strokeWidth={1.8} />
        </div>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4 leading-[1.1]">
          You're <span className="text-lime">booked.</span>
        </h1>
        <p className="text-text-secondary leading-[1.7] mb-10">
          Check your email and WhatsApp for the meeting link. We'll see you on the call to scope the
          right setup for your business — and answer everything you want to ask.
        </p>

        <div className="rounded-2xl border border-border bg-bg-elevated p-6 text-left mb-8">
          <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-lime mb-3 inline-flex items-center gap-2">
            <Calendar size={12} strokeWidth={2.5} /> What Happens Next
          </div>
          <ol className="space-y-2.5 text-sm text-text-secondary list-decimal list-inside">
            <li>20-minute strategy call — we audit your current lead flow</li>
            <li>You see Priya in action with your actual scenarios</li>
            <li>If we're a fit, we send a custom proposal + onboarding link</li>
            <li>Day 1–14 of setup begins. You're live in 2 weeks.</li>
          </ol>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-lime text-text-on-lime rounded-full font-display font-bold text-sm"
          >
            <MessageCircle size={14} strokeWidth={2.5} />
            WhatsApp Us Now
          </a>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-border text-text-primary rounded-full font-display font-bold text-sm hover:border-lime/40 hover:text-lime transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
