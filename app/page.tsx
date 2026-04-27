import { Suspense } from 'react';
import { VerticalProvider } from '@/components/VerticalContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { PainSection } from '@/components/PainSection';
import { PriyaPlayground } from '@/components/PriyaPlayground';
import { HowItWorks } from '@/components/HowItWorks';
import { Comparison } from '@/components/Comparison';
import { DemoVideo } from '@/components/DemoVideo';
import { ResultsStrip } from '@/components/ResultsStrip';
import { Testimonials } from '@/components/Testimonials';
import { Pricing } from '@/components/Pricing';
import { AddOns } from '@/components/AddOns';
import { Guarantee } from '@/components/Guarantee';
import { FAQ } from '@/components/FAQ';
import { Urgency } from '@/components/Urgency';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

export default function Page() {
  return (
    <Suspense>
      <VerticalProvider>
        <Navbar />
        <main id="main">
          <Hero />
          <PainSection />
          <PriyaPlayground />
          <HowItWorks />
          <Comparison />
          <DemoVideo />
          <ResultsStrip />
          <Testimonials />
          <Pricing />
          <AddOns />
          <Guarantee />
          <FAQ />
          <Urgency />
        </main>
        <Footer />
        <WhatsAppFloat />
      </VerticalProvider>
    </Suspense>
  );
}
