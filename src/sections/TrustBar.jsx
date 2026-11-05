import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { TRUST_BAR } from '../data/content.js';

// Dark strip under the hero - mirrors the lead-gen homepage spec.
export default function TrustBar() {
  return (
    <section className="section section--trust-bar">
      <div className="container">
        <Reveal className="trust-bar">
          {TRUST_BAR.items.map((t) => (
            <div className="trust-bar__item" key={t.text}>
              <span className="trust-bar__icon">
                <Icon name={t.icon} size={19} />
              </span>
              <span className="trust-bar__text">{t.text}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
