import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { WHAT_IS } from '../data/content.js';

export default function WhatIs() {
  return (
    <section className="section section--surface cv-auto">
      <div className="container" style={{ maxWidth: 820 }}>
        <SectionHead title={WHAT_IS.title} />
        <Reveal className="what-is">
          <p>{WHAT_IS.p1}</p>
          <p>{WHAT_IS.p2}</p>
        </Reveal>
      </div>
    </section>
  );
}
