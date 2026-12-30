import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ABOUT_PAGE_DATA, HERO_DATA } from '../data/portfolioData';
import { ArrowUpRightIcon } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1];
const STRIP_INDEXES = [0, 1, 2, 3, 4];

export default function AboutPage({ onNavigateRoute }) {
  const rootRef = useRef(null);
  const tickerTrackRef = useRef(null);
  const tickerStateRef = useRef({
    offset: 0,
    isDragging: false,
    isHovered: false,
    startX: 0,
    startOffset: 0,
    halfWidth: 0,
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-letter__aside, .about-letter__p, .about-letter__signoff',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-letter',
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-off__backdrop-title',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-off',
            start: 'top 88%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-kind__heading > *',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-kind',
            start: 'top 88%',
            once: true,
          },
        }
      );

      // Subtle depth scale down on stacked Milestone cards while remaining 100% opaque
      const cards = gsap.utils.toArray('.quote-card', root);
      cards.forEach((card, idx) => {
        if (idx === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.97,
          ease: 'none',
          scrollTrigger: {
            trigger: cards[idx + 1],
            start: 'top 65%',
            end: 'top 18%',
            scrub: true,
          },
        });
      });

      gsap.fromTo(
        '.about-next__title, .about-next__actions, .about-next__top > *',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-next',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  // Continuous seamless right-to-left ticker with manual drag-to-browse support
  useEffect(() => {
    const track = tickerTrackRef.current;
    if (!track) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const measure = () => {
      tickerStateRef.current.halfWidth = track.scrollWidth / 2;
    };
    measure();
    window.addEventListener('resize', measure);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const st = tickerStateRef.current;
      if (st.halfWidth <= 0) {
        st.halfWidth = track.scrollWidth / 2;
      }

      if (!st.isDragging && st.halfWidth > 0) {
        const speed = st.isHovered ? 24 : 72; // px per second moving right -> left
        st.offset += speed * dt;
      }

      if (st.halfWidth > 0) {
        while (st.offset >= st.halfWidth) st.offset -= st.halfWidth;
        while (st.offset < 0) st.offset += st.halfWidth;
      }

      track.style.transform = `translate3d(-${st.offset}px, 0, 0)`;
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const onTrackPointerDown = (e) => {
    const st = tickerStateRef.current;
    st.isDragging = true;
    st.startX = e.clientX;
    st.startOffset = st.offset;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onTrackPointerMove = (e) => {
    const st = tickerStateRef.current;
    if (!st.isDragging) return;
    const dx = e.clientX - st.startX;
    st.offset = st.startOffset - dx;
  };

  const onTrackPointerUp = (e) => {
    tickerStateRef.current.isDragging = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const scrollToLetter = () => {
    const el = rootRef.current?.querySelector('.about-letter');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const doubledFrames = [...ABOUT_PAGE_DATA.offClock.frames, ...ABOUT_PAGE_DATA.offClock.frames];

  return (
    <div className="about-page" ref={rootRef}>
      <motion.a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigateRoute('/');
        }}
        className="hero__logo"
        aria-label="Diwakar Nagar Home"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EASE }}
      >
        <img src={HERO_DATA.logoImage} alt="Diwakar Nagar" decoding="async" />
      </motion.a>

      {/* (01) ABOUT HERO */}
      <section className="about-hero">
        <div className="about-hero__left">
          <motion.div
            className="about-hero__intro"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
          >
            <p className="eyebrow">{ABOUT_PAGE_DATA.eyebrow}</p>
            <p className="about-hero__bio">
              <span>{ABOUT_PAGE_DATA.bioPrefix}</span>
              <strong>{ABOUT_PAGE_DATA.bioHighlight}</strong>
              <span>{ABOUT_PAGE_DATA.bioSuffix}</span>
            </p>
          </motion.div>

          <motion.h1
            className="about-hero__title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.22, ease: EASE }}
          >
            <span>{ABOUT_PAGE_DATA.headlineTop}</span>
            <span className="is-red">{ABOUT_PAGE_DATA.headlineBottom}</span>
          </motion.h1>
        </div>

        <div className="about-hero__right">
          <div className="about-hero__strips" aria-label="Portrait of Diwakar Nagar">
            {STRIP_INDEXES.map((i) => (
              <motion.div
                key={i}
                className="about-strip"
                style={{ '--strip-index': i }}
                initial={{ opacity: 0, y: 46 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.16 + i * 0.07, ease: EASE }}
              >
                <img
                  src={ABOUT_PAGE_DATA.portraitImage}
                  alt="Portrait of Diwakar Nagar"
                  className="about-strip__img"
                  decoding="async"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            className="about-hero__meta"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          >
            <span>{ABOUT_PAGE_DATA.city}</span>
            <span>{ABOUT_PAGE_DATA.since}</span>
            <button type="button" className="about-hero__scroll-btn" onClick={scrollToLetter}>
              {ABOUT_PAGE_DATA.scrollHint}
            </button>
          </motion.div>
        </div>
      </section>

      {/* (02) A NOTE FROM DIWAKAR */}
      <section className="about-letter">
        <div className="about-letter__aside">
          <p className="eyebrow">{ABOUT_PAGE_DATA.letter.eyebrow}</p>
          <div className="about-letter__photo">
            <img
              src={ABOUT_PAGE_DATA.letter.deskImage}
              alt={ABOUT_PAGE_DATA.letter.deskAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="about-letter__caption">{ABOUT_PAGE_DATA.letter.deskCaption}</p>
        </div>

        <div className="about-letter__body">
          <p className="about-letter__p is-muted">{ABOUT_PAGE_DATA.letter.opening}</p>
          {ABOUT_PAGE_DATA.letter.paragraphs.map((p, idx) => (
            <p key={idx} className="about-letter__p">
              {p}
            </p>
          ))}
          <p className="about-letter__p">
            {ABOUT_PAGE_DATA.letter.closingPrefix}
            <span className="is-red">{ABOUT_PAGE_DATA.letter.closingHighlight}</span>
            {ABOUT_PAGE_DATA.letter.closingSuffix}
          </p>

          <div className="about-letter__signoff">
            <p className="about-letter__talk">{ABOUT_PAGE_DATA.letter.signOff}</p>
            <p className="about-letter__signature">{ABOUT_PAGE_DATA.letter.signature}</p>
            <p className="about-letter__role">{ABOUT_PAGE_DATA.letter.role}</p>
          </div>
        </div>
      </section>

      {/* (05) OFF THE CLOCK + CONTINUOUS DRAGGABLE FILMSTRIP */}
      <section className="about-off">
        <div className="about-off__top">
          <p className="eyebrow">{ABOUT_PAGE_DATA.offClock.eyebrow}</p>
        </div>

        <div className="about-off__stage">
          <h2 className="about-off__backdrop-title" aria-hidden="true">
            {ABOUT_PAGE_DATA.offClock.stageTitle}
          </h2>

          <div
            className="about-filmstrip-viewport"
            onPointerDown={onTrackPointerDown}
            onPointerMove={onTrackPointerMove}
            onPointerUp={onTrackPointerUp}
            onPointerCancel={onTrackPointerUp}
            onMouseEnter={() => {
              tickerStateRef.current.isHovered = true;
            }}
            onMouseLeave={() => {
              tickerStateRef.current.isHovered = false;
            }}
          >
            <div ref={tickerTrackRef} className="about-filmstrip-track">
              {doubledFrames.map((frame, i) => (
                <figure key={`${frame.index}-${i}`} className="about-film-card" data-frame={frame.index}>
                  <div className="about-film-card__photo">
                    <img
                      src={frame.image}
                      alt={frame.alt}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </div>
                  <figcaption className="about-film-card__caption">
                    <span className="about-film-card__index">{frame.index}</span>
                    <span className="about-film-card__text">{frame.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        <div className="about-off__footnote">
          <p className="about-off__desc">{ABOUT_PAGE_DATA.offClock.description}</p>
          <span className="about-off__hint">{ABOUT_PAGE_DATA.offClock.hint}</span>
        </div>
      </section>

      {/* (06) MILESTONES STACK */}
      <section className="about-kind">
        <div className="about-kind__heading">
          <p className="eyebrow">{ABOUT_PAGE_DATA.kindWords.eyebrow}</p>
          <h2 className="about-kind__title">{ABOUT_PAGE_DATA.kindWords.title}</h2>
          <p className="about-kind__desc">{ABOUT_PAGE_DATA.kindWords.description}</p>
        </div>

        <div className="about-kind__stack">
          {ABOUT_PAGE_DATA.kindWords.items.map((item, idx) => (
            <article
              key={item.name}
              className="quote-card"
              style={{ '--stack-index': idx }}
            >
              <div className="quote-card__top-row">
                <span className="quote-card__mark" aria-hidden="true">
                  &ldquo;
                </span>
                <span className="quote-card__tag">MILESTONE</span>
              </div>

              <div className="quote-card__bottom-row">
                <p className="quote-card__quote">{item.quote}</p>

                <div className="quote-card__person">
                  <h3 className="quote-card__name">{item.name}</h3>
                  <p className="quote-card__role">{item.role}</p>
                  <p className="quote-card__company">{item.company}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* (07) WHAT'S NEXT */}
      <section className="about-next">
        <img
          src={ABOUT_PAGE_DATA.nextStep.bgImage}
          alt={ABOUT_PAGE_DATA.nextStep.bgAlt}
          className="about-next__bg"
          loading="lazy"
          decoding="async"
        />
        <div className="about-next__fade" aria-hidden="true" />

        <div className="about-next__inner">
          <div className="about-next__top">
            <span className="eyebrow" style={{ color: '#ffffff' }}>
              {ABOUT_PAGE_DATA.nextStep.eyebrow}
            </span>
            <span className="eyebrow" style={{ color: 'rgba(255,255,255,0.8)' }}>
              {ABOUT_PAGE_DATA.nextStep.availability}
            </span>
          </div>

          <div className="about-next__bottom">
            <h2 className="about-next__title">
              <span>{ABOUT_PAGE_DATA.nextStep.titleTop}</span>
              <span>{ABOUT_PAGE_DATA.nextStep.titleBottom}</span>
            </h2>

            <div className="about-next__actions">
              <p className="about-next__note">{ABOUT_PAGE_DATA.nextStep.note}</p>
              <button
                type="button"
                className="contact-submit-pill"
                onClick={() => onNavigateRoute('/contact')}
              >
                <span>{ABOUT_PAGE_DATA.nextStep.ctaLabel}</span>
                <ArrowUpRightIcon className="contact-submit-pill__icon" />
              </button>
              <a
                href={`mailto:${ABOUT_PAGE_DATA.nextStep.email}`}
                className="about-next__email"
              >
                {ABOUT_PAGE_DATA.nextStep.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
