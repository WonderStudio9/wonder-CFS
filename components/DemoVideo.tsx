'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import { SectionWrapper } from './ui/SectionWrapper';
import { SectionLabel } from './ui/Badge';
import { Reveal } from './ui/Reveal';
import { track } from '@/lib/analytics';

// Replace VIDEO_EMBED_URL with your actual YouTube/Vimeo embed URL
const VIDEO_EMBED_URL = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';

export const DemoVideo = () => {
  const [playing, setPlaying] = useState(false);

  const play = () => {
    track('ViewContent', { content_name: 'CFS Demo Video' });
    setPlaying(true);
  };

  return (
    <SectionWrapper id="video">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <Reveal>
          <div className="flex justify-center mb-3">
            <SectionLabel>Watch The Demo</SectionLabel>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-[1.1] tracking-tight">
            See the system filter in <span className="text-lime">real time.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-text-secondary mt-4">
            4 minutes. From lead-in to calendar booking. No fluff.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.25}>
        <div className="relative max-w-4xl mx-auto rounded-2xl border border-border bg-bg-elevated overflow-hidden aspect-video group">
          {!playing ? (
            <button
              onClick={play}
              aria-label="Play demo video"
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-bg-elevated to-bg-primary hover:border-lime/40 transition"
            >
              <div className="w-20 h-20 rounded-full bg-lime flex items-center justify-center shadow-[0_0_60px_rgba(200,255,0,0.4)] group-hover:scale-110 transition-transform">
                <Play size={28} className="text-text-on-lime ml-1" fill="currentColor" />
              </div>
              <div className="text-sm font-display font-semibold tracking-wide">
                Client Filter System — Full Demo
              </div>
            </button>
          ) : (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={VIDEO_EMBED_URL}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="CFS Demo Video"
            />
          )}
        </div>
      </Reveal>
    </SectionWrapper>
  );
};
