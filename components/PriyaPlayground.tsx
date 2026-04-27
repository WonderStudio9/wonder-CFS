'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCw, Sparkles, X } from 'lucide-react';
import { useVertical } from './VerticalContext';
import { SectionWrapper } from './ui/SectionWrapper';
import { SectionLabel } from './ui/Badge';
import { Reveal } from './ui/Reveal';
import { ChatMessage } from '@/lib/verticals';
import { track } from '@/lib/analytics';

type Mode = 'qualified' | 'disqualified';

export const PriyaPlayground = () => {
  const { vertical } = useVertical();
  const [mode, setMode] = useState<Mode>('qualified');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const script = vertical.playground[mode];

  useEffect(() => {
    setMessages([]);
    setTyping(false);
    let cancelled = false;
    let idx = 0;

    const next = () => {
      if (cancelled || idx >= script.length) {
        setTyping(false);
        return;
      }
      const msg = script[idx];
      const delay = msg.delay ?? 1100;
      const showTyping = msg.role === 'bot';

      if (showTyping) {
        setTyping(true);
        setTimeout(() => {
          if (cancelled) return;
          setTyping(false);
          setMessages((m) => [...m, msg]);
          idx++;
          setTimeout(next, 350);
        }, delay);
      } else {
        setTimeout(() => {
          if (cancelled) return;
          setMessages((m) => [...m, msg]);
          idx++;
          next();
        }, delay);
      }
    };

    const start = setTimeout(next, 600);
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
  }, [vertical.id, mode, playKey, script]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const replay = () => {
    track('PlaygroundReplay', { vertical: vertical.id, mode });
    setPlayKey((k) => k + 1);
  };

  const switchMode = (m: Mode) => {
    track('PlaygroundModeChange', { vertical: vertical.id, mode: m });
    setMode(m);
    setPlayKey((k) => k + 1);
  };

  return (
    <SectionWrapper id="playground">
      <Reveal>
        <SectionLabel>Live Demo</SectionLabel>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-[1.1] tracking-tight mb-3 max-w-3xl">
          Watch Priya filter a{' '}
          <span className="text-lime">real {vertical.shortLabel.toLowerCase()} lead.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-text-secondary max-w-2xl mb-10">{vertical.playground.scenario}</p>
      </Reveal>

      <Reveal delay={0.25}>
        <div className="flex items-center gap-2 mb-8 flex-wrap">
          <button
            onClick={() => switchMode('qualified')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition ${
              mode === 'qualified'
                ? 'bg-lime text-text-on-lime'
                : 'bg-bg-elevated text-text-muted border border-border hover:border-lime/40 hover:text-text-primary'
            }`}
          >
            Qualified Lead
          </button>
          <button
            onClick={() => switchMode('disqualified')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition ${
              mode === 'disqualified'
                ? 'bg-[#FF4444] text-white'
                : 'bg-bg-elevated text-text-muted border border-border hover:border-[#FF4444]/40 hover:text-text-primary'
            }`}
          >
            Watch It Disqualify
          </button>
          <button
            onClick={replay}
            className="ml-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold uppercase tracking-[0.12em] text-text-muted hover:text-lime transition"
          >
            <RotateCw size={12} strokeWidth={2.5} /> Replay
          </button>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-start">
        <Reveal delay={0.3}>
          <div className="relative max-w-md mx-auto lg:mx-0 w-full">
            <div className="rounded-[28px] overflow-hidden border border-[#1E1E1E] bg-[#080808] shadow-[0_40px_80px_rgba(0,0,0,0.7),0_0_80px_rgba(200,255,0,0.06)]">
              <div className="bg-[#0F0F0F] border-b border-[#1A1A1A] px-4 py-3.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-lime to-[#80CC00] flex items-center justify-center text-base">
                  🤖
                </div>
                <div>
                  <div className="text-xs font-semibold">Priya — AI Assistant</div>
                  <div className="text-[10px] text-lime mt-0.5">{vertical.playground.leadName}</div>
                </div>
              </div>
              <div ref={containerRef} className="px-3.5 py-4 flex flex-col gap-2.5 h-[480px] overflow-y-auto">
                <AnimatePresence>
                  {messages.map((msg, i) => {
                    if (msg.role === 'score') {
                      const colour =
                        msg.status === 'DISQUALIFIED'
                          ? { bg: 'from-[#FF4444]/10 to-[#FF4444]/[0.04]', border: '#FF4444', text: '#FF6B6B' }
                          : { bg: 'from-lime/10 to-lime/[0.04]', border: '#C8FF00', text: '#C8FF00' };
                      return (
                        <motion.div
                          key={`s-${i}`}
                          initial={{ opacity: 0, scale: 0.85, y: 12 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className={`self-center w-[90%] mt-2 px-5 py-4 rounded-2xl text-center bg-gradient-to-br ${colour.bg}`}
                          style={{ borderColor: `${colour.border}40`, borderWidth: 1 }}
                        >
                          <div
                            className="font-display font-extrabold text-5xl leading-none"
                            style={{ color: colour.text }}
                          >
                            {msg.score}
                          </div>
                          <div
                            className="text-[10px] tracking-[0.22em] uppercase mt-1.5 font-bold"
                            style={{ color: colour.text }}
                          >
                            {msg.status === 'DISQUALIFIED' ? (
                              <span className="inline-flex items-center gap-1.5">
                                <X size={10} strokeWidth={3} /> {msg.status}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5">
                                <Sparkles size={10} strokeWidth={3} /> {msg.status} LEAD
                              </span>
                            )}
                          </div>
                          <div className="text-[11.5px] text-text-secondary mt-2 leading-relaxed">
                            {msg.action}
                          </div>
                        </motion.div>
                      );
                    }
                    const isUser = msg.role === 'user';
                    return (
                      <motion.div
                        key={`m-${i}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`max-w-[85%] px-3.5 py-2.5 text-[12px] leading-[1.55] ${
                          isUser
                            ? 'self-end bg-lime/10 border border-lime/20 text-lime rounded-[14px_4px_14px_14px]'
                            : 'self-start bg-[#1A1A1A] text-[#DDDDDD] rounded-[4px_14px_14px_14px]'
                        }`}
                      >
                        {msg.text}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
                {typing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="self-start bg-[#1A1A1A] rounded-[4px_14px_14px_14px] px-4 py-3"
                  >
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-text-muted animate-pulse" />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-text-muted animate-pulse"
                        style={{ animationDelay: '0.2s' }}
                      />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-text-muted animate-pulse"
                        style={{ animationDelay: '0.4s' }}
                      />
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="max-w-sm space-y-6">
            <div>
              <div className="text-[10px] uppercase tracking-[0.32em] text-lime font-bold mb-3">
                What just happened
              </div>
              <h3 className="font-display font-bold text-2xl leading-tight mb-3">
                Every lead. Automatically. 24/7.
              </h3>
              <p className="text-text-secondary text-sm leading-[1.7]">
                {mode === 'qualified'
                  ? 'A qualified lead asks. Priya scores them in real time, books the calendar, and sends your team a complete brief — before you even open WhatsApp.'
                  : 'A budget mismatch. Priya redirects them politely with helpful alternatives. You spent zero time. Your reputation stays intact.'}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-bg-elevated p-5 space-y-3.5">
              {[
                'Replies in under 10 seconds, every time',
                'Asks the questions YOU would ask',
                'Scores leads on budget × urgency × intent',
                'Auto-books qualified leads to your calendar',
                'Sends you a brief before each meeting'
              ].map((line) => (
                <div key={line} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-lime/15 border border-lime/30 flex items-center justify-center flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                  </span>
                  {line}
                </div>
              ))}
            </div>

            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-6 py-3 bg-lime text-text-on-lime rounded-full font-display font-bold text-sm shadow-[0_0_24px_rgba(200,255,0,0.25)] hover:scale-[1.02] transition"
            >
              <Play size={14} strokeWidth={2.5} fill="currentColor" /> See Pricing & Book a Call
            </a>
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
};
