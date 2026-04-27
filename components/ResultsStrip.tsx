'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useVertical } from './VerticalContext';
import { SectionWrapper } from './ui/SectionWrapper';
import { Reveal } from './ui/Reveal';

export const ResultsStrip = () => {
  const { vertical } = useVertical();
  return (
    <SectionWrapper id="results" className="!py-16">
      <AnimatePresence mode="wait">
        <motion.div
          key={vertical.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-3 gap-5"
        >
          {vertical.metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08}>
              <div className="rounded-2xl border border-border bg-bg-elevated p-9 text-center hover:border-lime/20 transition">
                <div className="font-mono font-extrabold text-5xl md:text-6xl text-lime leading-none">
                  {m.value}
                </div>
                <div className="text-xs uppercase tracking-[0.16em] text-text-secondary mt-4">{m.label}</div>
              </div>
            </Reveal>
          ))}
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  );
};
