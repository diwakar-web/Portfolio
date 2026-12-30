import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ALL_PROJECTS, WORK_COLUMNS, WORK_HEADLINE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Work({ onSelectProject }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia(root);

    mm.add('(min-width: 1200px)', () => {
      const cards = gsap.utils.toArray('.work-grid-shell .work-card', root);
      cards.forEach((card, idx) => {
        const img = card.querySelector('.work-card__img');
        gsap.fromTo(
          card,
          { clipPath: 'inset(100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0%)',
            duration: 1.15,
            delay: (idx % 3) * 0.05,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.28 },
            {
              scale: 1,
              duration: 1.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 95%',
                once: true,
              },
            }
          );
        }
      });

      const columns = gsap.utils.toArray('.work-grid__column', root);
      columns.forEach((col) => {
        const speed = Number(col.dataset.parallax || 0);
        if (!speed) return;
        gsap.fromTo(
          col,
          { y: -speed },
          {
            y: speed,
            ease: 'none',
            scrollTrigger: {
              trigger: '.work-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      });
    });

    mm.add('(max-width: 1199px)', () => {
      const cards = gsap.utils.toArray('.work-grid-responsive .work-card', root);
      cards.forEach((card, idx) => {
        const img = card.querySelector('.work-card__img');
        gsap.fromTo(
          card,
          { clipPath: 'inset(100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0%)',
            duration: 1.0,
            delay: (idx % 2) * 0.06,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              once: true,
            },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.22 },
            {
              scale: 1,
              duration: 1.4,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 95%',
                once: true,
              },
            }
          );
        }
      });
    });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.work__title-line',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.work__heading',
            start: 'top 88%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.work__oval',
        { scaleX: 0.72 },
        {
          scaleX: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.work__heading',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, root);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section className="work" id="work" ref={sectionRef}>
      <div className="work__heading">
        <p className="eyebrow">{WORK_HEADLINE.eyebrow}</p>

        <div className="work__title">
          <div className="work__title-line">
            <h2 className="work__display-word">EXPERIENCES</h2>
            <div className={`work__oval ${WORK_HEADLINE.pill1Themed ? 'work__oval--themed' : ''}`}>
              <img src={WORK_HEADLINE.pill1Image} alt="" loading="eager" decoding="async" />
            </div>
            <h2 className="work__display-word">PEOPLE</h2>
          </div>

          <div className="work__title-line">
            <h2 className="work__display-word">LOVE</h2>
            <div className="work__oval">
              <img src={WORK_HEADLINE.pill2Image} alt="" loading="eager" decoding="async" />
            </div>
            <h2 className="work__display-word">TO SCROLL</h2>
          </div>
        </div>
      </div>

      {/* Desktop 5-Column Bleeding Staggered Masonry */}
      <div className="work-grid-shell">
        <div className="work-grid" role="group" aria-label="Selected work">
          {WORK_COLUMNS.map((col, colIdx) => (
            <ul
              key={colIdx}
              className="work-grid__column"
              data-parallax={col.parallaxSpeed}
              style={{ left: `${col.left}px` }}
            >
              {col.items.map((item) => (
                <li
                  key={item.slotId || item.id}
                  className="work-grid__item"
                  style={{ top: `${item.top}px`, height: `${item.height}px` }}
                >
                  <button
                    type="button"
                    className={`work-card ${item.themed ? 'work-card--themed' : ''}`}
                    aria-label={item.title}
                    onClick={() => onSelectProject(item)}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="work-card__img"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="work-card__scrim">
                      <span className="work-card__meta">
                        {item.category} | {item.year}
                      </span>
                      <span className="work-card__title">{item.title}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Responsive Tablet / Mobile Masonry Grid */}
      <div className="work-grid-responsive">
        {ALL_PROJECTS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`work-card ${item.themed ? 'work-card--themed' : ''}`}
            aria-label={item.title}
            onClick={() => onSelectProject(item)}
          >
            <img
              src={item.image}
              alt={item.title}
              className="work-card__img"
              loading="eager"
              decoding="async"
            />
            <div className="work-card__scrim">
              <span className="work-card__meta">{item.year}</span>
              <span className="work-card__title">{item.title}</span>
            </div>
          </button>
        ))}
      </div>
    </section >
  );
}
