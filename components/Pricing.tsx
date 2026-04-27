'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Calendar, MessageCircle } from 'lucide-react';
import clsx from 'clsx';
import { SectionWrapper } from './ui/SectionWrapper';
import { SectionLabel } from './ui/Badge';
import { Reveal } from './ui/Reveal';
import { PACKAGES, PackageId, buildBookingUrl, buildWhatsAppUrl } from '@/lib/constants';
import { useVertical } from './VerticalContext';
import { track, getStoredUTM } from '@/lib/analytics';

type PriceView = 'setup' | 'monthly';

export const Pricing = () => {
  const [view, setView] = useState<PriceView>('setup');
  const { verticalId } = useVertical();

  const onBookClick = (pkg: PackageId) => {
    track('Schedule', { package: pkg, vertical: verticalId, source: 'pricing' });
  };
  const onWhatsAppClick = (pkg: PackageId) => {
    track('Lead', { package: pkg, vertical: verticalId, channel: 'whatsapp' });
  };

  return (
    <SectionWrapper id="pricing">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Reveal>
          <div className="flex justify-center mb-3">
            <SectionLabel>Pricing</SectionLabel>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-[1.1] tracking-tight">
            One system. Three levels of <span className="text-lime">domination.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-text-secondary mt-4">
            14-day setup. You own everything. No lock-in after Month 1.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.25}>
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-bg-elevated border border-border rounded-full p-1">
            {(['setup', 'monthly'] as PriceView[]).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={clsx(
                  'px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition',
                  view === v ? 'bg-lime text-text-on-lime' : 'text-text-muted hover:text-text-primary'
                )}
              >
                {v === 'setup' ? 'One-Time Setup' : 'Monthly Recurring'}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-5">
        {PACKAGES.map((pkg, i) => {
          const isPopular = 'popular' in pkg && pkg.popular;
          const price = view === 'setup' ? pkg.setup : pkg.monthly;
          const altLabel =
            view === 'setup'
              ? `Then ₹${pkg.monthly.toLocaleString('en-IN')}/mo`
              : `Setup ₹${pkg.setup.toLocaleString('en-IN')}`;

          const bookingUrl = buildBookingUrl({
            vertical: verticalId,
            packageId: pkg.id,
            utm: getStoredUTM()
          });
          const whatsAppUrl = buildWhatsAppUrl({ vertical: verticalId, packageId: pkg.id });

          return (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={clsx(
                'relative rounded-3xl border bg-bg-elevated p-7 flex flex-col',
                isPopular
                  ? 'border-lime/40 shadow-[0_0_60px_rgba(200,255,0,0.1)] md:scale-[1.03]'
                  : 'border-border'
              )}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 bg-lime text-text-on-lime rounded-full text-[10px] font-bold uppercase tracking-[0.16em]">
                  <Sparkles size={11} strokeWidth={2.5} /> Most Popular
                </div>
              )}

              <div className="font-display font-extrabold text-2xl mb-2">{pkg.name}</div>
              <p className="text-sm text-text-secondary mb-6 leading-relaxed">{pkg.tagline}</p>

              <div className="mb-6">
                <div className="text-[10px] uppercase tracking-[0.2em] text-text-muted mb-1.5">
                  {view === 'setup' ? 'One-Time Setup' : 'Monthly Recurring'}
                </div>
                <div className="font-display font-extrabold text-5xl text-text-primary leading-none flex items-baseline">
                  <span className="text-2xl mr-1 text-text-secondary">₹</span>
                  {price.toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-text-muted mt-2">{altLabel}</div>
              </div>

              <Timeline pkg={pkg} />

              <ul className="space-y-2.5 mb-7 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <Check size={15} className="text-lime mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-xl bg-lime/[0.03] border border-lime/15 p-4 mb-6">
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-lime mb-2">
                  By Day 30
                </div>
                {pkg.outcomes.map((o) => (
                  <div key={o} className="text-xs text-text-secondary mb-1.5 last:mb-0 leading-relaxed">
                    → {o}
                  </div>
                ))}
              </div>

              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onBookClick(pkg.id)}
                className={clsx(
                  'w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-display font-bold text-sm transition-all',
                  isPopular
                    ? 'bg-lime text-text-on-lime shadow-[0_0_30px_rgba(200,255,0,0.3)] hover:scale-[1.02]'
                    : 'bg-transparent border border-border text-text-primary hover:border-lime/40 hover:text-lime'
                )}
              >
                <Calendar size={15} strokeWidth={2.5} />
                Book Demo to Start
              </a>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onWhatsAppClick(pkg.id)}
                className="mt-2.5 inline-flex items-center justify-center gap-1.5 text-[11px] text-text-muted hover:text-lime transition"
              >
                <MessageCircle size={11} strokeWidth={2.5} />
                Or chat on WhatsApp
              </a>

              <p className="text-[11px] text-text-muted text-center mt-3">{pkg.bestFor}</p>
            </motion.div>
          );
        })}
      </div>

      <Reveal delay={0.4}>
        <p className="text-center text-xs text-text-muted mt-10 max-w-md mx-auto leading-relaxed">
          Prefer to talk first? Every package starts with a free 20-min strategy call so we can scope the
          right setup for your business before you pay anything.
        </p>
      </Reveal>
    </SectionWrapper>
  );
};

const Timeline = ({ pkg }: { pkg: (typeof PACKAGES)[number] }) => {
  const filled = pkg.id === 'starter' ? 6 : pkg.id === 'growth' ? 8 : 10;
  return (
    <div className="rounded-xl border border-border bg-bg-secondary/50 p-4 mb-6">
      <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-lime mb-2.5">
        14-Day Setup Timeline
      </div>
      <div className="flex gap-1 mb-3">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className={clsx(
              'flex-1 h-1.5 rounded-full',
              i < filled ? 'bg-lime' : i < filled + 2 ? 'bg-lime/40' : 'bg-border'
            )}
          />
        ))}
      </div>
      <div className="grid grid-cols-4 gap-1 text-[9px] text-text-muted">
        <div>
          <div className="text-lime font-bold">{pkg.timeline.kickoff}</div>Kickoff
        </div>
        <div>
          <div className="text-lime font-bold">{pkg.timeline.build}</div>AI Build
        </div>
        <div>
          <div className="text-lime font-bold">{pkg.timeline.crm}</div>CRM
        </div>
        <div>
          <div className="text-lime font-bold">{pkg.timeline.live}</div>Go Live
        </div>
      </div>
    </div>
  );
};
