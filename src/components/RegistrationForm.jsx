import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import PhoneField from './PhoneField.jsx';
import { formatNational, getPhoneFormat } from '../lib/phoneFormat.js';
import { parsePhoneInput, validatePhone } from '../lib/phoneRules.js';
import { usePhoneField } from '../lib/usePhoneField.js';
import { SITE } from '../data/content.js';

// Lead form with the same phone field as the other Zeetech sites: a flag and
// dial code prefix, country pre-selected from the browser timezone (no IP
// lookup), leading-zero rejection, and an E.164 number on submit.

export default function RegistrationForm({
  idPrefix = 'hero',
  title = 'Create your account',
  notice = '',
  buttonLabel = 'Sign Up now',
  showConsent = true,
}) {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [phone, setPhone] = useState('');

  const { country, onCountryChange, markSettled, toE164 } = usePhoneField('AU');
  const countryRef = useRef(country);
  countryRef.current = country;

  const fid = (name) => `${idPrefix}-${name}`;

  const handlePhoneChange = (event) => {
    markSettled();
    // A pasted full international number is reduced to national digits and,
    // when it carries another country's dial code, the flag moves to match.
    // That is what stops the code being applied twice on submit. A leading
    // zero is kept so validatePhone can reject it with a message saying why.
    const parsed = parsePhoneInput(event.target.value, countryRef.current);
    if (parsed.iso !== countryRef.current) onCountryChange(parsed.iso);
    const { mask } = getPhoneFormat(parsed.iso);
    const next = formatNational(parsed.national, mask);
    setPhone(next);
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: validatePhone(next) }));
    }
  };

  const handlePhoneBlur = () => {
    setErrors((prev) => ({ ...prev, phone: validatePhone(phone) }));
  };

  const handleCountryChange = (iso) => {
    onCountryChange(iso);
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: validatePhone(phone) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccess('');

    const data = Object.fromEntries(new FormData(e.target).entries());
    const errs = {};

    if (!data.firstName.trim()) errs.firstName = 'First name is required';
    if (!data.lastName.trim()) errs.lastName = 'Last name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
      errs.email = 'Enter a valid email address';
    }

    // Honeypot - bots fill it, humans never see it.
    if (data.website) return;

    // Phone: national number only; the dial code is in the prefix beside it.
    const phoneError = validatePhone(phone);
    if (phoneError) errs.phone = phoneError;

    if (showConsent && !agreed) {
      errs.consent = 'Please accept to continue';
    }

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});

    setSubmitting(true);
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email.trim(),
          firstName: data.firstName.trim(),
          lastName: data.lastName.trim(),
          phone: toE164(phone),
          offerName: SITE.offerName,
          custom1: SITE.url,
          custom2: window.location.href,
          custom3: 'a',
        }),
      });
      if (!res.ok) {
        // The endpoint rate-limits 3 attempts per 5 minutes per IP.
        const msg = await res.text().catch(() => '');
        throw new Error(
          res.status === 429 || /limit|many|attempt/i.test(msg)
            ? 'Too many attempts - please wait a few minutes and try again.'
            : 'Something went wrong on our side. Please try again in a moment.'
        );
      }
      setSuccess('Account request received - redirecting…');
      setTimeout(() => navigate('/thank-you'), 600);
    } catch (err) {
      setFormError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form form-wrap" onSubmit={handleSubmit} noValidate>
      <h2 className="form__title">{title}</h2>
      {notice && <p className="form__notice">{notice}</p>}

      {formError && (
        <div className="form__error" role="alert">
          {formError}
        </div>
      )}
      {success && (
        <div className="form__success" role="status">
          {success}
        </div>
      )}

      {/* Honeypot field - hidden from humans and assistive tech */}
      <input className="form__honey" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="form__row">
        <div className="field">
          <label htmlFor={fid('firstName')}>First name</label>
          <input
            id={fid('firstName')}
            name="firstName"
            type="text"
            placeholder="Oliver"
            autoComplete="given-name"
            className={errors.firstName ? 'input-error' : ''}
          />
          {errors.firstName && <span className="error-text">{errors.firstName}</span>}
        </div>
        <div className="field">
          <label htmlFor={fid('lastName')}>Last name</label>
          <input
            id={fid('lastName')}
            name="lastName"
            type="text"
            placeholder="Whitfield"
            autoComplete="family-name"
            className={errors.lastName ? 'input-error' : ''}
          />
          {errors.lastName && <span className="error-text">{errors.lastName}</span>}
        </div>
      </div>

      <div className="field">
        <label htmlFor={fid('email')}>Email</label>
        <input
          id={fid('email')}
          name="email"
          type="email"
          placeholder="oliver@example.com.au"
          autoComplete="email"
          className={errors.email ? 'input-error' : ''}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor={fid('phone')}>Phone number</label>
        <PhoneField
          id={fid('phone')}
          name="phone"
          iso={country}
          onIsoChange={handleCountryChange}
          value={phone}
          onChange={handlePhoneChange}
          onBlur={handlePhoneBlur}
          invalid={Boolean(errors.phone)}
          describedBy={errors.phone ? fid('phone-error') : undefined}
          placeholder={getPhoneFormat(country).example}
        />
        {errors.phone && (
          <span className="error-text" id={fid('phone-error')}>
            {errors.phone}
          </span>
        )}
      </div>

      {showConsent && (
        <div>
          <label className="form__consent">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span>
              I have read and agree to the{' '}
              <Link to="/privacy-policy" style={{ color: '#1e3a8a', textDecoration: 'underline' }}>
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link to="/terms-of-use" style={{ color: '#1e3a8a', textDecoration: 'underline' }}>
                Terms &amp; Conditions
              </Link>
              .
            </span>
          </label>
          {errors.consent && <span className="error-text">{errors.consent}</span>}
        </div>
      )}

      <button className="btn btn--brand" type="submit" disabled={submitting}>
        {submitting ? 'Submitting…' : buttonLabel}
      </button>

      <p className="form__note">Free to register. A dedicated account manager will call you to help set things up.</p>
    </form>
  );
}
