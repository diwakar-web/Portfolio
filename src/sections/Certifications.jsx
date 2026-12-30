import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { ArrowUpRightIcon } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

export default function Certifications() {
  const sectionRef = useRef(null);
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.certifications__heading > *, .certifications__header-meta > *',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.certifications__header',
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.certifications__grid > *',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.certifications__grid',
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activeCert) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const items = CERTIFICATIONS_DATA.items;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveCert(null);
        return;
      }
      if (items.length < 2) return;
      const idx = items.findIndex((c) => c.id === activeCert.id);
      if (idx < 0) return;
      if (e.key === 'ArrowRight') {
        setActiveCert(items[(idx + 1) % items.length]);
      } else if (e.key === 'ArrowLeft') {
        setActiveCert(items[(idx - 1 + items.length) % items.length]);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeCert]);

  const items = CERTIFICATIONS_DATA.items;

  return (
    <section className="certifications" id="certifications" ref={sectionRef}>
      <div className="certifications__header">
        <div className="certifications__heading">
          <p className="eyebrow">{CERTIFICATIONS_DATA.eyebrow}</p>
          <h2 className="certifications__title">{CERTIFICATIONS_DATA.title}</h2>
        </div>

        <div className="certifications__header-meta">
          <p className="certifications__subtitle">{CERTIFICATIONS_DATA.subtitle}</p>
          <span className="certifications__count">[ {CERTIFICATIONS_DATA.countLabel} ]</span>
        </div>
      </div>

      <div className="certifications__grid">
        {items.map((cert) => {
          const spanClass =
            cert.span === 'hero-tile'
              ? 'cert-card--hero-tile'
              : cert.span === 'tall-tile'
                ? 'cert-card--tall-tile'
                : '';

          return (
            <button
              key={cert.id}
              type="button"
              className={`cert-card ${spanClass}`}
              onClick={() => setActiveCert(cert)}
              aria-label={`Inspect certificate: ${cert.title} from ${cert.issuer}`}
            >
              <div className="cert-card__top">
                <span className="cert-card__category">{cert.category}</span>
                <span className="cert-card__number">{cert.number}</span>
              </div>

              <div className="cert-card__media">
                <img
                  src={cert.image}
                  alt={`${cert.title} (${cert.issuer})`}
                  className="cert-card__img"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="cert-card__foot">
                <h3 className="cert-card__title">{cert.title}</h3>
                <div className="cert-card__meta">
                  <span className="cert-card__issuer">
                    {cert.issuer} | {cert.period}
                  </span>
                  <span className="cert-card__badge">{cert.badge}</span>
                </div>
              </div>
            </button>
          );
        })}

        <a
          href="/docs/Diwakar-Resume.pdf"
          download="Diwakar-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="cert-cta"
          aria-label="Download Diwakar Nagar full resume PDF"
        >
          <div>
            <p className="cert-cta__eyebrow">{CERTIFICATIONS_DATA.ctaEyebrow}</p>
            <h3 className="cert-cta__title">{CERTIFICATIONS_DATA.ctaTitle}</h3>
          </div>
          <ArrowUpRightIcon className="cert-cta__arrow" />
        </a>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeCert && (
              <motion.div
                className="lanyard-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setActiveCert(null)}
              >
                <motion.div
                  className="lanyard-modal-panel cert-modal__panel"
                  data-lenis-prevent
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 18, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-label={activeCert.title}
                >
                  <div className="lanyard-modal-head">
                    <div>
                      <p className="eyebrow" style={{ marginBottom: 8 }}>
                        {activeCert.number} | {activeCert.issuer} | {activeCert.period}
                      </p>
                      <h2 className="cert-modal__title">{activeCert.title}</h2>
                    </div>

                    <button
                      type="button"
                      className="lanyard-modal-close"
                      onClick={() => setActiveCert(null)}
                      aria-label="Close certificate preview"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="cert-modal__image">
                    <img src={activeCert.image} alt={`${activeCert.title} (${activeCert.issuer})`} />
                  </div>

                  <div className="cert-modal__meta">
                    <span className="cert-modal__chip">{activeCert.badge}</span>
                    <span className="cert-modal__id">ID: {activeCert.credentialId}</span>
                  </div>

                  <p className="cert-modal__summary">{activeCert.summary}</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
