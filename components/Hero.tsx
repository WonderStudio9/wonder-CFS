'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowDown, CheckCircle2, Calendar } from 'lucide-react';
import { useVertical } from './VerticalContext';
import { Badge } from './ui/Badge';
import { VerticalSwitcher } from './VerticalSwitcher';
import { buildBookingUrl } from '@/lib/constants';
import { track, getStoredUTM } from '@/lib/analytics';

export const Hero = () => {
  const { vertical, verticalId } = useVertical();
  const { hero } = vertical;
  const bookingUrl = buildBookingUrl({ vertical: verticalId, utm: getStoredUTM() });

  return (
    <section id="hero" className="relative pt-12 pb-24 overflow-hidden min-h-[90vh] flex items-center">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-pattern bg-[length:60px_60px] opacity-60"
        style={{ maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)' }}
      />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(200,255,0,0.08) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={vertical.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-6">
                  <Badge withDot>{hero.eyebrow}</Badge>
                </div>

                <h1 className="font-display font-extrabold leading-[1.02] tracking-tight text-[44px] sm:text-[56px] lg:text-[72px] mb-5">
                  {hero.headline}{' '}
                  <span
                    className="text-lime"
                    style={{ filter: 'drop-shadow(0 0 24px rgba(200,255,0,0.35))' }}
                  >
                    {hero.headlineHighlight}
                  </span>
                </h1>

                <p className="text-base md:text-lg text-text-secondary leading-[1.7] max-w-xl mb-8">
                  {hero.subheadline}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap gap-3 mb-12">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('Schedule', { vertical: verticalId, source: 'hero' })}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-lime text-text-on-lime rounded-full font-display font-bold text-sm shadow-[0_0_30px_rgba(200,255,0,0.3)] hover:shadow-[0_0_50px_rgba(200,255,0,0.5)] hover:scale-[1.02] transition-all"
              >
                <Calendar size={15} strokeWidth={2.5} />
                Book Free Demo
                <ArrowRight size={16} strokeWidth={2.5} />
              </a>
              <a
                href="#playground"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent text-text-primary border border-border rounded-full font-display font-semibold text-sm hover:border-lime/40 hover:text-lime transition-all"
              >
                Watch It Work
                <ArrowDown size={16} strokeWidth={2.5} />
              </a>
            </div>

            <div className="md:hidden mb-10">
              <VerticalSwitcher size="sm" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`stats-${vertical.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex flex-wrap gap-x-10 gap-y-5"
              >
                {hero.stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-display font-extrabold text-3xl md:text-4xl text-lime leading-none">
                      {s.value}
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.16em] text-text-muted mt-1.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <HeroChatMockup />
        </div>
      </div>
    </section>
  );
};

const HeroChatMockup = () => {
  const { vertical } = useVertical();
  const preview = vertical.playground.qualified.slice(0, 4);
  const scoreMsg = vertical.playground.qualified.find((m) => m.role === 'score');
  const score = scoreMsg && scoreMsg.role === 'score' ? scoreMsg.score : 91;

  return (
    <div className="relative flex justify-center md:justify-end">
      <motion.div
        initial={{ rotateY: -8, rotateX: 2 }}
        whileHover={{ rotateY: 0, rotateX: 0 }}
        transition={{ duration: 0.6 }}
        style={{ perspective: 900, transformStyle: 'preserve-3d' }}
        className="relative w-[300px] rounded-[28px] overflow-hidden bg-[#0A0A0A] border border-[#1E1E1E] shadow-[0_40px_80px_rgba(0,0,0,0.6),0_0_80px_rgba(200,255,0,0.08)]"
      >
        <div className="bg-[#0F0F0F] border-b border-[#1A1A1A] px-4 py-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-lime to-[#80CC00] flex items-center justify-center text-base">
            🤖
          </div>
          <div>
            <div className="text-xs font-semibold">Priya — AI Assistant</div>
            <div className="text-[10px] text-lime mt-0.5">● online</div>
          </div>
        </div>
        <div className="bg-[#080808] px-3.5 py-4 flex flex-col gap-2.5 min-h-[400px]">
          {preview.map((msg, i) => {
            if (msg.role === 'score') return null;
            const isUser = msg.role === 'user';
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.2, duration: 0.4 }}
                className={`max-w-[85%] px-3.5 py-2.5 text-[11.5px] leading-snug ${
                  isUser
                    ? 'self-end bg-lime/10 border border-lime/20 text-lime rounded-[14px_4px_14px_14px]'
                    : 'self-start bg-[#1A1A1A] text-[#DDD] rounded-[4px_14px_14px_14px]'
                }`}
              >
                {msg.text}
              </motion.div>
            );
          })}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="self-center w-[90%] mt-2 px-5 py-3.5 rounded-2xl text-center bg-gradient-to-br from-lime/10 to-lime/[0.04] border border-lime/30"
          >
            <div className="font-display font-extrabold text-4xl text-lime leading-none">{score}</div>
            <div className="text-[10px] text-lime tracking-[0.18em] uppercase mt-1">Hot Lead</div>
            <div className="text-[11px] text-text-muted mt-1.5">Auto-booked</div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute -top-2 -right-4 hidden sm:flex items-center gap-1.5 px-3.5 py-2 bg-bg-elevated border border-lime/30 rounded-full text-[10px] font-bold text-lime font-display shadow-2xl"
      >
        <CheckCircle2 size={12} strokeWidth={2.5} /> Budget Verified
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
        className="absolute bottom-16 -left-6 hidden sm:flex items-center gap-1.5 px-3.5 py-2 bg-bg-elevated border border-lime/30 rounded-full text-[10px] font-bold text-lime font-display shadow-2xl"
      >
        <Calendar size={12} strokeWidth={2.5} /> Auto-Booked
      </motion.div>
    </div>
  );
};
