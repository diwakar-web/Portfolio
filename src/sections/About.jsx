import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { ArrowRightIcon, ArrowUpRightIcon, GlobeIcon, PlusBoxIcon } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

export default function About({ onNavigateContact }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about__statement',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about__statement',
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about__divider-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: 'left center',
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about__divider',
            start: 'top 92%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about__badge-col, .about__paragraph, .about__cta-wrap',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about__details',
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="about__content">
        <div className="about__intro">
          <p className="eyebrow">{ABOUT_DATA.eyebrow}</p>
          <h2 className="about__statement">{ABOUT_DATA.statement}</h2>
        </div>

        <div className="about__divider" aria-hidden="true">
          <div className="about__divider-line" />
          <PlusBoxIcon className="about__divider-plus" />
          <div className="about__divider-line" />
        </div>

        <div className="about__details">
          <div className="about__badge-col">
            <div className="about__est-badge">
              <div className="about__est-mark">
                <GlobeIcon />
                <span className="about__est-year">{ABOUT_DATA.year}</span>
              </div>
              <div className="about__est-text">{ABOUT_DATA.yearsCopy}</div>
            </div>

            <a
              href="/docs/Diwakar-Resume.pdf"
              download="Diwakar-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="about__est-badge about__resume-badge"
              aria-label="Download Diwakar Nagar Resume PDF"
            >
              <div className="about__est-mark">
                <Download size={24} strokeWidth={1.6} />
                <span className="about__est-year">RESUME</span>
              </div>
              <div className="about__est-text about__resume-text">
                <span>{'DOWNLOAD RESUME\nCURRICULUM VITAE'}</span>
                <ArrowUpRightIcon className="about__resume-arrow" />
              </div>
            </a>
          </div>

          <div className="about__story">
            {ABOUT_DATA.paragraphs.map((text, idx) => (
              <p key={idx} className="about__paragraph">
                {text}
              </p>
            ))}

            <div className="about__cta-wrap">
              <button
                type="button"
                className="about__cta"
                onClick={() => onNavigateContact()}
              >
                <span className="about__cta-label">{ABOUT_DATA.ctaLabel}</span>
                <ArrowRightIcon className="about__cta-icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
