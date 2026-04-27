'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useVertical } from './VerticalContext';
import { SectionWrapper } from './ui/SectionWrapper';
import { SectionLabel } from './ui/Badge';
import { Reveal } from './ui/Reveal';

export const FAQ = () => {
  const { vertical } = useVertical();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SectionWrapper id="faq">
      <div className="grid md:grid-cols-[1fr_2fr] gap-12">
        <div>
          <Reveal>
            <SectionLabel>FAQ</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-tight">
              Questions, <span className="text-lime">answered.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-text-secondary mt-4 text-sm leading-relaxed">
              Still curious? Ping us on WhatsApp.
            </p>
          </Reveal>
        </div>

        <div className="space-y-2">
          {vertical.faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.04}>
                <div className="rounded-xl border border-border bg-bg-elevated overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-bg-hover transition"
                  >
                    <span className="font-display font-semibold text-base">{item.q}</span>
                    <span className="flex-shrink-0 w-7 h-7 rounded-full border border-border flex items-center justify-center text-text-muted">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-text-secondary leading-[1.7]">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
};
