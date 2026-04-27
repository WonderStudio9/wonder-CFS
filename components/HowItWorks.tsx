'use client';

import { motion } from 'framer-motion';
import { Smartphone, Bot, CalendarCheck } from 'lucide-react';
import { SectionWrapper } from './ui/SectionWrapper';
import { SectionLabel } from './ui/Badge';
import { Reveal } from './ui/Reveal';

const STEPS = [
  {
    n: '01',
    tag: 'Lead Enters',
    title: 'A lead reaches out — anywhere',
    desc: 'Instagram, your website, Google Ads, a referral, or direct WhatsApp. Priya greets them instantly. No ringing phones. No missed enquiries.',
    Icon: Smartphone
  },
  {
    n: '02',
    tag: 'AI Qualifies',
    title: 'Priya asks the right questions',
    desc: 'Budget, timeline, scope, intent. Every answer is scored in real time. Low scores get a polite decline. High scores move forward.',
    Icon: Bot
  },
  {
    n: '03',
    tag: 'Calendar Booked',
    title: 'Qualified leads land on your calendar',
    desc: 'With a complete brief — budget, scope, timeline, concerns. You walk in prepared. They walk in feeling heard.',
    Icon: CalendarCheck
  }
];

export const HowItWorks = () => (
  <SectionWrapper id="how">
    <Reveal>
      <SectionLabel>How It Works</SectionLabel>
    </Reveal>
    <Reveal delay={0.1}>
      <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-[1.1] tracking-tight mb-14 max-w-3xl">
        Your 24/7 AI gatekeeper.{' '}
        <span className="text-lime">End-to-end automated.</span>
      </h2>
    </Reveal>

    <div className="grid md:grid-cols-3 gap-5">
      {STEPS.map((step, i) => (
        <motion.div
          key={step.n}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: i * 0.12 }}
          className="relative rounded-2xl border border-border bg-bg-elevated p-8 overflow-hidden"
        >
          <div className="absolute -top-3 right-5 font-display font-extrabold text-7xl text-lime/[0.05] pointer-events-none leading-none">
            {step.n}
          </div>
          <div className="relative">
            <div className="w-11 h-11 rounded-xl bg-lime/10 border border-lime/30 flex items-center justify-center mb-5">
              <step.Icon size={20} className="text-lime" strokeWidth={2} />
            </div>
            <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-lime mb-2">{step.tag}</div>
            <h3 className="font-display font-bold text-lg mb-2.5 leading-snug">{step.title}</h3>
            <p className="text-sm text-text-secondary leading-[1.7]">{step.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);
