import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import { WHY_AUSTRALIANS } from '../data/content.js';

// Icon-first tiles, same grid as the Features section.
export default function WhyChoose() {
  return (
    <section className="section section--surface cv-auto">
      <div className="container">
        <SectionHead title={WHY_AUSTRALIANS.title} lead={WHY_AUSTRALIANS.lead} />
        <div className="features">
          {WHY_AUSTRALIANS.items.map((f, i) => (
            <Reveal className="features__tile" delay={i * 60} key={f.title}>
              <span className="card__icon">
                <Icon name={f.icon} size={22} />
              </span>
              <div>
                <h3 className="card__title">{f.title}</h3>
                <p className="card__text">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
