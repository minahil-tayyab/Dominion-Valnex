import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import { MARKETS } from '../data/content.js';

export default function MarketsTable() {
  return (
    <section className="section section--deep cv-auto">
      <div className="container" style={{ maxWidth: 860 }}>
        <SectionHead title={MARKETS.title} lead={MARKETS.lead} />
        <Reveal className="markets">
          {MARKETS.rows.map((r) => (
            <div className="markets__row" key={r.market}>
              <span className="markets__market">
                <span className="markets__icon">
                  <Icon name={r.icon} size={19} />
                </span>
                {r.market}
              </span>
              <span className="markets__examples">{r.examples}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
