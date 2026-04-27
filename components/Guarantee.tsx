'use client';

import { ShieldCheck } from 'lucide-react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Reveal } from './ui/Reveal';

export const Guarantee = () => (
  <SectionWrapper id="guarantee" className="bg-bg-secondary/40 border-y border-border">
    <Reveal>
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex w-16 h-16 rounded-2xl bg-lime/10 border border-lime/30 items-center justify-center mb-6">
          <ShieldCheck size={28} className="text-lime" strokeWidth={1.8} />
        </div>
        <div className="text-[10px] uppercase tracking-[0.32em] font-bold text-lime mb-3">
          Our Guarantee
        </div>
        <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-[1.15] tracking-tight mb-5">
          The <span className="text-lime">Performance Penalty</span> Guarantee.
        </h2>
        <p className="text-base md:text-lg text-text-secondary leading-[1.7] max-w-2xl mx-auto">
          We're partners — not vendors. If we don't generate at least{' '}
          <strong className="text-text-primary">5 qualified leads within 30 days</strong> of going
          live, we waive <strong className="text-text-primary">100% of your next month's fee.</strong>{' '}
          No questions. No negotiation. That's how confident we are.
        </p>
      </div>
    </Reveal>
  </SectionWrapper>
);
