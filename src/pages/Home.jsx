import useMeta from '../hooks/useMeta.js';
import Hero from '../sections/Hero.jsx';
import TrustBar from '../sections/TrustBar.jsx';
import WhatIs from '../sections/WhatIs.jsx';
import ThreeSteps from '../sections/ThreeSteps.jsx';
import WhyChoose from '../sections/WhyChoose.jsx';
import MarketsTable from '../sections/MarketsTable.jsx';
import TradingModes from '../sections/TradingModes.jsx';
import SafetyHome from '../sections/SafetyHome.jsx';
import WhoFor from '../sections/WhoFor.jsx';
import FinalCta from '../sections/FinalCta.jsx';
import FaqSection from '../sections/FaqSection.jsx';

export default function Home() {
  useMeta({
    title: 'Dominion Valnex | AI Trading Platform for Australians, Start from AU$250',
    description:
      'Dominion Valnex is an AI trading platform built for Australians. It scans markets 24/7, shows clear trade signals and runs in your browser, with no app needed. Register free today.',
    path: '/',
    keywords: [
      'AI trading platform Australia',
      'automated trading',
      'trade signals',
      'crypto forex stocks Australia',
    ],
  });

  // Everything renders in one pass. The below-the-fold sections carry the
  // cv-auto class (content-visibility: auto), so the browser skips their
  // layout and paint until they approach the viewport - no staggered timers
  // needed, and no cascade of layout work during load.
  return (
    <>
      <Hero />
      <TrustBar />
      <WhatIs />
      <ThreeSteps />
      <WhyChoose />
      <MarketsTable />
      <TradingModes />
      <SafetyHome />
      <WhoFor />
      <FinalCta />
      <FaqSection />
    </>
  );
}
