'use client';

import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useVertical } from './VerticalContext';
import { SectionWrapper } from './ui/SectionWrapper';
import { SectionLabel } from './ui/Badge';
import { Reveal } from './ui/Reveal';

export const PainSection = () => {
  const { vertical } = useVertical();

  return (
    <SectionWrapper id="pain" className="bg-bg-secondary/40 border-y border-border">
      <Reveal>
        <SectionLabel>The Real Cost</SectionLabel>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-[1.1] tracking-tight mb-14 max-w-3xl">
          You didn't start a business to{' '}
          <span className="text-text-muted line-through decoration-[#FF4444]/50">become a telecaller.</span>
        </h2>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={vertical.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-3 gap-px bg-border rounded-2xl border border-border overflow-hidden"
        >
          {vertical.pains.map((pain, i) => {
            const Icon = (Icons[pain.iconName as keyof typeof Icons] as Icons.LucideIcon) || Icons.AlertCircle;
            return (
              <motion.div
                key={pain.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-bg-elevated p-9 hover:bg-bg-hover transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FF4444]/[0.07] border border-[#FF4444]/15 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-[#FF6B6B]" strokeWidth={2} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2.5 leading-tight">{pain.title}</h3>
                <p className="text-sm text-text-secondary leading-[1.7]">{pain.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  );
};
