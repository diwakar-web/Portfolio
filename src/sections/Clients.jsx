import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORKED_WITH_DATA } from '../data/portfolioData';
import { ArrowUpRightIcon } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

export default function Clients({ onNavigateContact }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.clients__heading > *',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.clients__heading',
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.clients__grid > *',
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.clients__grid',
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="clients" id="worked-with" ref={sectionRef}>
      <div className="clients__header">
        <div className="clients__heading">
          <p className="eyebrow">{WORKED_WITH_DATA.eyebrow}</p>
          <h2 className="clients__title">{WORKED_WITH_DATA.title}</h2>
          <p className="clients__subtitle">{WORKED_WITH_DATA.subtitle}</p>
        </div>
      </div>

      <div className="clients__grid">
        {WORKED_WITH_DATA.items.map((partner) => {
          const spanClass =
            partner.span === 'hero-tile'
              ? 'client-card--hero-tile'
              : partner.span === 'tall-tile'
                ? 'client-card--tall-tile'
                : '';
          return (
            <div key={partner.id} className={`client-card ${spanClass}`}>
              <div className="client-card__top">
                <span className="client-card__name">{partner.name}</span>
                <span className="client-card__number">{partner.number}</span>
              </div>

              <div
                className="client-card__logo-mask"
                role="img"
                aria-label={partner.name}
                style={{
                  WebkitMaskImage: `url('${partner.logo}')`,
                  maskImage: `url('${partner.logo}')`,
                }}
              />
            </div>
          );
        })}

        <button
          type="button"
          className="client-cta"
          onClick={() => onNavigateContact()}
        >
          <div>
            <p className="client-cta__eyebrow">{WORKED_WITH_DATA.ctaEyebrow}</p>
            <h3 className="client-cta__title">{WORKED_WITH_DATA.ctaTitle}</h3>
          </div>
          <ArrowUpRightIcon className="client-cta__arrow" />
        </button>
      </div>
    </section>
  );
}
