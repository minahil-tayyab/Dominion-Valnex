import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import { MODES } from '../data/content.js';

export default function TradingModes() {
  return (
    <section className="section section--surface">
      <div className="container">
        <SectionHead title={MODES.title} lead={MODES.lead} />
        <div className="features modes">
          {MODES.cards.map((c, i) => (
            <Reveal
              className={`features__tile modes__card modes__card--${i === 0 ? 'auto' : 'signal'}`}
              delay={i * 80}
              key={c.title}
            >
              <span className="card__icon">
                <Icon name={c.icon} size={22} />
              </span>
              <div>
                <h3 className="card__title">{c.title}</h3>
                <p className="card__text">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="modes__note">{MODES.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
