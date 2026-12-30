import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.services__heading > *',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services__heading',
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.service-row',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services__list',
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="services" id="services" ref={sectionRef}>
      <div className="services__content">
        <div className="services__heading">
          <p className="eyebrow">{SERVICES_DATA.eyebrow}</p>
          <h2 className="services__title">{SERVICES_DATA.title}</h2>
          <p className="services__subtitle">{SERVICES_DATA.subtitle}</p>
        </div>

        <div className="services__list">
          {SERVICES_DATA.items.map((service, idx) => (
            <div
              key={service.title}
              className={`service-row ${activeIndex === idx ? 'is-active' : ''}`}
              tabIndex={0}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(idx)}
              onBlur={() => setActiveIndex(null)}
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(activeIndex === idx ? null : idx);
                }
              }}
              role="button"
              aria-label={`${service.title}: ${service.summary}`}
            >
              <div className="service-row__title-wrap">
                <p className="service-row__title">{service.title}</p>
                <span className="service-row__corner service-row__corner--tl" aria-hidden="true" />
                <span className="service-row__corner service-row__corner--tr" aria-hidden="true" />
                <span className="service-row__corner service-row__corner--bl" aria-hidden="true" />
                <span className="service-row__corner service-row__corner--br" aria-hidden="true" />
              </div>

              <div className={`service-row__image ${service.themed ? 'service-row__image--themed' : ''}`} aria-hidden="true">
                <img src={service.image} alt="" loading="lazy" decoding="async" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
