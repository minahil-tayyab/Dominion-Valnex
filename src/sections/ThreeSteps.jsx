import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import { HOME_STEPS } from '../data/content.js';

// Three numbered steps with a single CTA - mirrors the lead-gen homepage spec.
export default function ThreeSteps() {
  return (
    <section className="section section--deep">
      <div className="container" style={{ maxWidth: 760 }}>
        <SectionHead title={HOME_STEPS.title} lead={HOME_STEPS.lead} />
        <Reveal className="steps">
          {HOME_STEPS.items.map((s, i) => (
            <div className="steps__row" key={s.title}>
              <span className="steps__badge">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="card__title">{s.title}</h3>
                <p className="card__text">{s.text}</p>
              </div>
            </div>
          ))}
        </Reveal>
        <Reveal className="steps__cta">
          <a
            className="btn btn--brand"
            href={HOME_STEPS.cta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {HOME_STEPS.cta.label}
            <Icon name="arrow-right" size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
