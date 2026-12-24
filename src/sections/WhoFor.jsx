import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import { WHO_FOR } from '../data/content.js';

export default function WhoFor() {
  return (
    <section className="section section--surface cv-auto">
      <div className="container">
        <SectionHead title={WHO_FOR.title} lead={WHO_FOR.lead} />
        <ul className="who-for">
          {WHO_FOR.items.map((item, i) => (
            <Reveal as="li" className="who-for__card" delay={i * 70} key={item.title}>
              <span className="card__icon">
                <Icon name={item.icon} size={22} />
              </span>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
