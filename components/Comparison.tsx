'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useVertical } from './VerticalContext';
import { SectionWrapper } from './ui/SectionWrapper';
import { SectionLabel } from './ui/Badge';
import { Reveal } from './ui/Reveal';

export const Comparison = () => {
  const { vertical } = useVertical();

  return (
    <SectionWrapper id="compare" className="bg-bg-secondary/40 border-y border-border">
      <Reveal>
        <SectionLabel>Old Way vs CFS</SectionLabel>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-[1.1] tracking-tight mb-12 max-w-3xl">
          Stop renting leads.{' '}
          <span className="text-text-muted line-through decoration-[#FF4444]/40">Build an asset.</span>
        </h2>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={vertical.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-border bg-bg-elevated/40 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr>
                  <th className="px-7 py-5 text-left text-[11px] font-bold uppercase tracking-[0.16em] bg-bg-elevated text-text-muted">
                    What Matters
                  </th>
                  <th className="px-7 py-5 text-center text-[11px] font-bold uppercase tracking-[0.16em] bg-bg-elevated text-text-muted">
                    Old Way
                  </th>
                  <th className="px-7 py-5 text-center text-[11px] font-bold uppercase tracking-[0.16em] bg-lime/[0.08] text-lime border-t-2 border-lime">
                    CFS
                  </th>
                </tr>
              </thead>
              <tbody>
                {vertical.comparison.rows.map((row) => (
                  <tr key={row.label}>
                    <td className="px-7 py-5 text-sm text-text-secondary border-t border-white/[0.04]">
                      {row.label}
                    </td>
                    <td className="px-7 py-5 text-center text-sm text-text-muted border-t border-white/[0.04]">
                      <div className="inline-flex items-center gap-2">
                        <X size={14} className="text-[#666]" strokeWidth={2.5} />
                        <span>{row.old}</span>
                      </div>
                    </td>
                    <td className="px-7 py-5 text-center text-sm font-semibold text-text-primary bg-lime/[0.025] border-l border-r border-lime/15 border-t border-white/[0.04]">
                      <div className="inline-flex items-center gap-2">
                        <Check size={14} className="text-lime" strokeWidth={2.5} />
                        <span>{row.cfs}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </AnimatePresence>
    </SectionWrapper>
  );
};
