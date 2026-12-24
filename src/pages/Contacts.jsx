import { Link } from 'react-router';
import useMeta from '../hooks/useMeta.js';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import RegistrationForm from '../components/RegistrationForm.jsx';
import { CONTACTS, SITE } from '../data/content.js';

const CARDS = [
  { icon: 'mail', title: 'Email Us', text: SITE.email, href: `mailto:${SITE.email}` },
  { icon: 'headset', title: 'Support Hours', text: CONTACTS.support },
  { icon: 'lock', title: 'Security', text: CONTACTS.security },
];

export default function Contacts() {
  useMeta({
    title: 'Contact Us | Dominion Valnex - Talk to a Human',
    description:
      'Questions about Dominion Valnex? Email our Australia-based support team - real humans reply within one business day.',
    path: '/contact-us',
    keywords: ['contact Dominion Valnex', 'Dominion Valnex support', 'crypto platform help Australia'],
  });

  return (
    <div className="section section--deep">
      <div className="container">
        <Reveal>
          <span className="section-label">Contact us</span>
          <h1 className="section-title" style={{ marginBottom: 16 }}>
            {CONTACTS.title}
          </h1>
          <p className="section-lead" style={{ marginBottom: 48 }}>
            {CONTACTS.lead}
          </p>
        </Reveal>

        <div className="contact">
          <div className="contact__info">
            {CARDS.map((c, i) => (
              <Reveal className="card card--link contact__card" delay={i * 80} key={c.title}>
                <span className="card__icon">
                  <Icon name={c.icon} size={22} />
                </span>
                <div>
                  <h3 className="card__title">{c.title}</h3>
                  {c.href ? (
                    <a className="card__text card__mail" href={c.href}>
                      {c.text}
                    </a>
                  ) : (
                    <p className="card__text">{c.text}</p>
                  )}
                </div>
              </Reveal>
            ))}

            <Reveal delay={240}>
              <p className="section-lead" style={{ marginBottom: 20 }}>
                Most questions are already answered in our FAQ.
              </p>
              <Link className="btn btn--ghost" to="/faq">
                Read the FAQ
              </Link>
            </Reveal>
          </div>

          <Reveal delay={120} className="contact__form">
            <div className="terminal">
              <div className="terminal__bar">
                <span className="terminal__dots">
                  <span className="t--r" />
                  <span className="t--a" />
                  <span className="t--g" />
                </span>
                dominionvalnex - contact
              </div>
              <div className="terminal__body">
                <RegistrationForm
                  idPrefix="contact"
                  title="Send Us A Message"
                  buttonLabel="Send Message"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
