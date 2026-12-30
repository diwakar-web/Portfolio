import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import { CONTACT_PAGE_DATA } from '../data/portfolioData';
import { ArrowUpRightIcon } from '../components/Icons';

export default function ContactPage({ onNavigateRoute, initialProject = '' }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [project, setProject] = useState(initialProject);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = `Project Inquiry from ${name}`;
    const body = `${project}\n\nFrom: ${name} (${email})`;
    setTimeout(() => {
      window.location.href = `mailto:${CONTACT_PAGE_DATA.emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }, 350);
  };

  const handleWhatsApp = () => {
    const sender = name.trim() || 'A visitor';
    const msg = project.trim() || 'Hi Diwakar! I visited your portfolio and would love to discuss a project.';
    const text = `${msg}\n\nFrom: ${sender}${email ? ` (${email})` : ''}`;
    window.open(
      `https://wa.me/${CONTACT_PAGE_DATA.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="contact-page">
      <div className="contact-page__backdrop" aria-hidden="true">
        <img src={CONTACT_PAGE_DATA.backdropImage} alt="" decoding="async" />
        <div className="contact-page__backdrop-vignette" />
      </div>

      <motion.a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigateRoute('/');
        }}
        className="hero__logo"
        aria-label="Diwakar Nagar Home"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src={CONTACT_PAGE_DATA.logoImage} alt="Diwakar Nagar" decoding="async" />
      </motion.a>

      <section className="contact-section">
        <motion.p
          className="eyebrow"
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          {CONTACT_PAGE_DATA.eyebrow}
        </motion.p>

        <motion.h1
          className="contact-section__title"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          {CONTACT_PAGE_DATA.title}
        </motion.h1>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-form__row">
            <label className="contact-field">
              <span className="contact-field__label">{CONTACT_PAGE_DATA.nameLabel}</span>
              <input
                type="text"
                name="Name"
                required
                placeholder={CONTACT_PAGE_DATA.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="contact-field__input"
              />
            </label>

            <label className="contact-field">
              <span className="contact-field__label">{CONTACT_PAGE_DATA.emailLabel}</span>
              <input
                type="email"
                name="Email"
                required
                placeholder={CONTACT_PAGE_DATA.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="contact-field__input"
              />
            </label>
          </div>

          <label className="contact-field">
            <span className="contact-field__label">{CONTACT_PAGE_DATA.projectLabel}</span>
            <textarea
              name="Project"
              required
              rows={2}
              placeholder={CONTACT_PAGE_DATA.projectPlaceholder}
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="contact-field__input contact-field__textarea"
            />
          </label>

          <div className="contact-form__submit-wrap">
            <button type="submit" className="contact-submit-pill">
              <span>{submitted ? 'OPENING MAIL CLIENT' : CONTACT_PAGE_DATA.submitLabel}</span>
              {submitted ? (
                <Check size={18} strokeWidth={2} />
              ) : (
                <ArrowUpRightIcon className="contact-submit-pill__icon" />
              )}
            </button>

            <button
              type="button"
              className="contact-whatsapp-pill"
              onClick={handleWhatsApp}
            >
              <MessageCircle size={17} strokeWidth={1.9} />
              <span>WHATSAPP DIRECT</span>
            </button>
          </div>
        </motion.form>

        <motion.div
          className="contact-details-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {CONTACT_PAGE_DATA.details.map((item) => (
            <div key={item.label} className="contact-details-item">
              <p className="eyebrow" style={{ textAlign: 'center', marginBottom: 10 }}>
                {item.label}
              </p>
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="contact-details-item__value"
              >
                {item.value}
              </a>
            </div>
          ))
          }
        </motion.div >
      </section >
    </div >
  );
}
