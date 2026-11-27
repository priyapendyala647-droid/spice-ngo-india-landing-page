import React, { useState } from 'react';
import styles from './RegistrationForm.module.css';

const initialValues = { full_name: '', email: '', phone: '', consent: false };

function validate(values) {
  const errors = {};
  const name = values.full_name.trim();
  if (name.length < 2 || name.length > 80) errors.full_name = 'Enter your name (2–80 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (values.phone && !/^\+?[0-9]{10,15}$/.test(values.phone.trim())) errors.phone = 'Enter 10–15 digits, with an optional + prefix.';
  if (!values.consent) errors.consent = 'Please agree before sending your registration.';
  return errors;
}

export default function RegistrationForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  function updateField(event) {
    const { name, value, checked, type } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    if (status !== 'idle') {
      setStatus('idle');
      setMessage('');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('invalid');
      setMessage('Please check the highlighted fields.');
      return;
    }
    setStatus('submitting');
    setMessage('');
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: values.full_name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          consent: values.consent,
        }),
      });
      const result = await response.json();
      if (response.status === 201 && result.ok) {
        setStatus('success');
        setMessage("Thank you — your interest has been received. We'll contact you about next steps.");
        setValues(initialValues);
        setErrors({});
      } else if (response.status === 409) {
        setStatus('error');
        setMessage('This email address has already been submitted. Please use another email address.');
      } else if (response.status === 422) {
        setStatus('error');
        setMessage('Some details could not be accepted. Please review the form and try again.');
      } else {
        setStatus('error');
        setMessage('We could not submit your request. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('We could not connect to the registration service. Please try again.');
    }
  }

  return (
    <section className={styles.section} id="register" aria-labelledby="register-title">
      <div className={styles.inner}>
        <p className="eyebrow">Get involved</p>
        <h2 id="register-title">Register your interest.</h2>
        <p className={styles.intro}>Share your details and we’ll be in touch about ways to take part.</p>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor="full_name">Full name <span aria-hidden="true">*</span></label>
              <input id="full_name" name="full_name" type="text" autoComplete="name" minLength="2" maxLength="80" value={values.full_name} onChange={updateField} aria-invalid={Boolean(errors.full_name)} aria-describedby={errors.full_name ? 'name-error' : undefined} required />
              {errors.full_name && <span className={styles.error} id="name-error">{errors.full_name}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength="254" value={values.email} onChange={updateField} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} required />
              {errors.email && <span className={styles.error} id="email-error">{errors.email}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="phone">Phone (optional)</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 9876543210" value={values.phone} onChange={updateField} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
              {errors.phone && <span className={styles.error} id="phone-error">{errors.phone}</span>}
            </div>
          </div>
          <div className={styles.consentRow}>
            <input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={updateField} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} required />
            <label htmlFor="consent">I agree to be contacted about volunteer opportunities.</label>
          </div>
          {errors.consent && <span className={styles.error} id="consent-error">{errors.consent}</span>}
          <button className={styles.submit} type="submit" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending…' : 'Send registration'}
          </button>
          <p className={`${styles.message} ${status === 'success' ? styles.success : ''}`} role="status" aria-live="polite">
            {message}
          </p>
          <p className={styles.privacy}>Your details are shared only for follow-up about community opportunities.</p>
        </form>
      </div>
    </section>
  );
}
