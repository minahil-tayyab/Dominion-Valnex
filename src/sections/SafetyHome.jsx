import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import { SAFETY_HOME } from '../data/content.js';

export default function SafetyHome() {
  return (
    <section className="section section--deep cv-auto">
      <div className="container">
        <SectionHead title={SAFETY_HOME.title} lead={SAFETY_HOME.lead} />
        <div className="safety">
          {SAFETY_HOME.items.map((f, i) => (
            <Reveal className="safety__item" delay={i * 60} key={f.title}>
              <span className="card__icon">
                <Icon name={f.icon} size={20} />
              </span>
              <div>
                <h3 className="card__title">{f.title}</h3>
                <p className="card__text">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="safety__review">
          {/* placeholder: point at /dominion-valnex-review once that page exists */}
          <a href="#">{SAFETY_HOME.reviewNote}</a>
        </Reveal>
      </div>
    </section>
  );
}
