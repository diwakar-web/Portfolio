import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VALUES_DATA } from '../data/portfolioData';
import { SparkleIcon } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

export default function Values() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.values__heading > *',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.values__heading',
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.value-card',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.values__list',
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="values" id="values" ref={sectionRef}>
      <div className="values__content">
        <div className="values__heading">
          <p className="eyebrow">{VALUES_DATA.eyebrow}</p>
          <h2 className="values__title">{VALUES_DATA.title}</h2>
        </div>

        <div className="values__column">
          <p className="values__intro">{VALUES_DATA.intro}</p>

          <div className="values__list">
            {VALUES_DATA.items.map((item) => (
              <article key={item.title} className="value-card">
                <h3 className="value-card__title">{item.title}</h3>
                <p className="value-card__desc">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="values__note">
            <SparkleIcon />
            <p className="values__note-text">{VALUES_DATA.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
