import RegistrationForm from '../components/RegistrationForm.jsx';
import { HERO } from '../data/content.js';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow hero__glow--one" />
      <div className="hero__glow hero__glow--two" />

      <div className="container">
        <div className="hero__inner">
          <div className="hero__copy">
            <h1 className="hero__title">
              {HERO.titleLines[0]}
              <br />
              <span className="hero__title-brand">{HERO.titleLines[1]}</span>
            </h1>

            <p className="hero__sub">{HERO.sub}</p>

            <div className="hero__chips">
              {HERO.chips.map((c) => (
                <span className="chip" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero-form-card">
              <RegistrationForm
                idPrefix="hero"
                notice={HERO.formNotice}
                buttonLabel={HERO.formButton}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
