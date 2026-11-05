import Reveal from '../components/Reveal.jsx';
import RegistrationForm from '../components/RegistrationForm.jsx';
import { CTA_BAND } from '../data/content.js';

// Final CTA with a repeated registration form - the second conversion point.
export default function FinalCta() {
  return (
    <section className="section section--deep final-cta">
      <div className="container">
        <Reveal className="cta-band__inner">
          <h2 className="section-title">{CTA_BAND.title}</h2>
          <p className="section-lead">{CTA_BAND.lead}</p>
          <div className="final-cta__form-card">
            <RegistrationForm
              idPrefix="final"
              notice=""
              buttonLabel={CTA_BAND.cta.label}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
