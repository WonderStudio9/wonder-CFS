'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useVertical } from './VerticalContext';
import { SectionWrapper } from './ui/SectionWrapper';
import { SectionLabel } from './ui/Badge';
import { Reveal } from './ui/Reveal';

export const Testimonials = () => {
  const { vertical } = useVertical();
  return (
    <SectionWrapper id="testimonials" className="bg-bg-secondary/40 border-y border-border">
      <Reveal>
        <SectionLabel>From Our Clients</SectionLabel>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-[1.1] tracking-tight mb-12 max-w-3xl">
          Studios that stopped chasing.{' '}
          <span className="text-lime">Started closing.</span>
        </h2>
      </Reveal>
      <AnimatePresence mode="wait">
        <motion.div
          key={vertical.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-3 gap-5"
        >
          {vertical.testimonials.map((t, i) => (
            <motion.div
              key={t.name + i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative rounded-2xl border border-border border-l-2 border-l-lime bg-bg-elevated p-7 flex flex-col"
            >
              <Quote size={20} className="text-lime/40 mb-4" strokeWidth={2} />
              <p className="font-display italic text-base leading-[1.65] text-text-primary mb-6 flex-1">
                "{t.quote}"
              </p>
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-text-muted mt-0.5">{t.role}</div>
                <div className="mt-3 inline-flex px-2.5 py-1 bg-lime/10 border border-lime/20 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] text-lime">
                  {t.result}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  );
};
