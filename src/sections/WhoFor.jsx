import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import { WHO_FOR } from '../data/content.js';

export default function WhoFor() {
  return (
    <section className="section section--surface">
      <div className="container" style={{ maxWidth: 760 }}>
        <SectionHead title={WHO_FOR.title} lead={WHO_FOR.lead} />
        <Reveal>
          <ul className="who-for">
            {WHO_FOR.items.map((t) => (
              <li key={t}>
                <Icon name="check" size={16} />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
