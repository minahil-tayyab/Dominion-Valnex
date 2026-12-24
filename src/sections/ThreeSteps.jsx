import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import { HOME_STEPS } from '../data/content.js';

// Three numbered step cards, same content width as the Features section.
export default function ThreeSteps() {
  return (
    <section className="section section--deep cv-auto">
      <div className="container">
        <SectionHead title={HOME_STEPS.title} lead={HOME_STEPS.lead} />
        <div className="steps">
          {HOME_STEPS.items.map((s, i) => (
            <Reveal className="steps__card" delay={i * 80} key={s.title}>
              <div className="steps__top">
                <span className="card__icon">
                  <Icon name={s.icon} size={22} />
                </span>
                <span className="steps__badge">Step {String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="card__title">{s.title}</h3>
              <p className="card__text">{s.text}</p>
            </Reveal>
          ))}
        </div>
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
