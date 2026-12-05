import { Globe, Mail, MapPin } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Language, UI_COPY } from '../data/egyptoraDataAr';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSummary, setValidatedSummary] = useState<FormValues | null>(null);

  const copy = UI_COPY[lang].contact;

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = copy.errors.name;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = copy.errors.email;
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = copy.errors.subject;
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = copy.errors.message;
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setValidatedSummary({ ...values });
      setValues({ name: '', email: '', subject: '', message: '' });
    } else {
      setValidatedSummary(null);
    }
  };

  return (
    <section
      id="contact"
      className="section-obsidian"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{copy.kicker}</span>
          <h2 id="contact-heading" className="section-title">
            {copy.heading}
          </h2>
          <p className="section-subtitle">{copy.subtitle}</p>
          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>
        </div>

        <div className="contact-split">
          <aside
            className="contact-info-col"
            aria-label={lang === 'ar' ? 'معلومات التواصل' : 'Project Contact Information'}
          >
            <div className="contact-info-list">
              <div className="contact-info-block">
                <span className="contact-info-label">{copy.exhibitionFocusLabel}</span>
                <p className="contact-info-value">{copy.exhibitionFocusValue}</p>
              </div>

              <div className="contact-info-block">
                <span className="contact-info-label">{copy.geoLabel}</span>
                <p
                  className="contact-info-value"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <MapPin size={16} color="#C6A15B" aria-hidden="true" />
                  <span>{copy.geoValue}</span>
                </p>
              </div>

              <div className="contact-info-block">
                <span className="contact-info-label">{copy.emailInfoLabel}</span>
                <p
                  className="contact-info-value"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <Mail size={16} color="#C6A15B" aria-hidden="true" />
                  <span>{copy.emailInfoValue}</span>
                </p>
              </div>

              <div>
                <span className="contact-info-label">{copy.techNoteLabel}</span>
                <p
                  style={{
                    fontSize: '0.875rem',
                    lineHeight: 1.65,
                    color: 'var(--color-muted-text)',
                    marginTop: '6px',
                  }}
                >
                  {copy.techNoteBody}
                </p>
              </div>
            </div>

            <div>
              <span
                className="contact-info-label"
                style={{ display: 'block', marginBottom: '12px' }}
              >
                {copy.channelsLabel}
              </span>
              <div className="social-row">
                <a href="#home" className="social-link">
                  <Globe size={15} aria-hidden="true" />
                  <span>{copy.channelArchive}</span>
                </a>
                <a href="#sites" className="social-link">
                  <span>{copy.channelIndex}</span>
                </a>
                <a href="#photoshop" className="social-link">
                  <span>{copy.channelLab}</span>
                </a>
              </div>
            </div>
          </aside>

          <form
            className="contact-form-col"
            onSubmit={handleSubmit}
            noValidate
            aria-label={lang === 'ar' ? 'نموذج التواصل' : 'Visitor Contact Form'}
          >
            <div className="form-row-split">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  {copy.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder={copy.namePlaceholder}
                  value={values.name}
                  onChange={(e) => setValues({ ...values, name: e.target.value })}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  {copy.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder={copy.emailPlaceholder}
                  value={values.email}
                  onChange={(e) => setValues({ ...values, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                {copy.subjectLabel}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className="form-input"
                placeholder={copy.subjectPlaceholder}
                value={values.subject}
                onChange={(e) => setValues({ ...values, subject: e.target.value })}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                {copy.messageLabel}
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                placeholder={copy.messagePlaceholder}
                value={values.message}
                onChange={(e) => setValues({ ...values, message: e.target.value })}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <div>
              <button type="submit" className="btn btn-gold">
                {copy.submitBtn}
              </button>
            </div>

            {validatedSummary && (
              <div className="form-notice" role="status">
                <strong>{copy.successTitle}</strong> {copy.successBodyPrefix}{' '}
                <strong>{validatedSummary.name}</strong> ({validatedSummary.email}){' '}
                {copy.successBodyMid} <em>&ldquo;{validatedSummary.subject}&rdquo;</em>{' '}
                {copy.successBodySuffix}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
