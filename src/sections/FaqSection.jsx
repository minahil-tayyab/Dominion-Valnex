import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import FaqList from '../components/FaqList.jsx';
import FaqSchema from '../components/FaqSchema.jsx';
import { HOME_FAQS } from '../data/content.js';

// Homepage FAQ - the seven questions from the lead-gen homepage spec.
export default function FaqSection() {
  return (
    <section className="section section--surface cv-auto">
      <div className="container" style={{ maxWidth: 860 }}>
        <SectionHead title="Frequently Asked Questions" />
        <Reveal>
          <FaqList items={HOME_FAQS} />
        </Reveal>
        <FaqSchema items={HOME_FAQS} />
      </div>
    </section>
  );
}
