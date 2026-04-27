'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import * as Icons from 'lucide-react';
import clsx from 'clsx';
import { SectionWrapper } from './ui/SectionWrapper';
import { SectionLabel } from './ui/Badge';
import { Reveal } from './ui/Reveal';
import { ADDONS } from '@/lib/constants';

export const AddOns = () => {
  const [selected, setSelected] = useState<Record<string, number>>({});

  const toggle = (id: string, price: number) => {
    setSelected((s) => {
      const copy = { ...s };
      if (copy[id]) delete copy[id];
      else copy[id] = price;
      return copy;
    });
  };

  const total = Object.values(selected).reduce((a, b) => a + b, 0);
  const count = Object.keys(selected).length;

  return (
    <SectionWrapper id="addons" className="border-t border-border">
      <div className="text-center max-w-xl mx-auto mb-10">
        <Reveal>
          <div className="flex justify-center mb-3">
            <SectionLabel>Power-Ups</SectionLabel>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-tight">
            Add more <span className="text-lime">firepower.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-text-secondary mt-4 text-sm md:text-base">
            Stack any add-on onto your package. Pick exactly what you need.
          </p>
        </Reveal>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ADDONS.map((a, i) => {
          const isSelected = !!selected[a.id];
          const Icon =
            (Icons[a.iconName as keyof typeof Icons] as Icons.LucideIcon) || Icons.Sparkles;
          return (
            <motion.button
              key={a.id}
              onClick={() => toggle(a.id, a.price)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className={clsx(
                'text-left rounded-2xl border p-5 transition-all',
                isSelected
                  ? 'border-lime/40 bg-lime/[0.04] shadow-[0_0_30px_rgba(200,255,0,0.06)]'
                  : 'border-border bg-bg-elevated hover:border-lime/20'
              )}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-lime/10 border border-lime/30 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-lime" strokeWidth={1.8} />
                </div>
                <div
                  className={clsx(
                    'w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition',
                    isSelected ? 'bg-lime text-text-on-lime' : 'border border-border text-text-muted'
                  )}
                >
                  {isSelected ? <Check size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={2.5} />}
                </div>
              </div>
              <div className="font-display font-bold text-base mb-1.5">{a.name}</div>
              <p className="text-xs text-text-secondary mb-4 leading-relaxed">{a.description}</p>
              <div className="font-mono font-bold text-sm text-lime">
                ₹{a.price.toLocaleString('en-IN')}
                <span className="text-text-muted font-normal text-xs">/mo</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <Reveal delay={0.3}>
        <p className="text-center text-xs text-text-muted mt-8 max-w-xl mx-auto leading-relaxed">
          Add-ons are discussed and confirmed during your onboarding call. Mention your selections when
          booking.
        </p>
      </Reveal>

      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-md w-[calc(100%-2rem)]"
          >
            <div className="rounded-2xl border border-lime/40 bg-bg-elevated/95 backdrop-blur-xl shadow-2xl p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-text-muted font-bold">
                  Monthly Add-On Total · {count} selected
                </div>
                <div className="font-display font-extrabold text-2xl text-lime">
                  +₹{total.toLocaleString('en-IN')}/mo
                </div>
              </div>
              <a
                href="#pricing"
                className="px-5 py-2.5 bg-lime text-text-on-lime rounded-full font-display font-bold text-xs uppercase tracking-[0.12em]"
              >
                Continue
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
};
