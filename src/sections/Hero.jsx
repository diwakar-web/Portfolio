import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { HERO_DATA } from '../data/portfolioData';
import { GlobeIcon } from '../components/Icons';
import WordmarkSvg from '../components/WordmarkSvg';

gsap.registerPlugin(ScrollTrigger);

const FRAMER_EASE = [0.22, 1, 0.36, 1];

export default function Hero({ onNavigateHome, entryOffset = 0 }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.hero__bg-wrap', {
        yPercent: 18,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero__intro', {
        y: -70,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero__bg-wrap">
        <motion.img
          src={HERO_DATA.backdropImage}
          alt="Diwakar Nagar portrait backdrop"
          className="hero__bg"
          decoding="async"
          initial={{ scale: 1.14, opacity: 0.001 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, delay: entryOffset * 0.6, ease: FRAMER_EASE }}
        />
      </div>
      <div className="hero__fade" aria-hidden="true" />

      <motion.a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigateHome();
        }}
        className="hero__logo"
        aria-label="Diwakar Nagar Home"
        initial={{ opacity: 0.001, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: entryOffset + 0.12, ease: FRAMER_EASE }}
      >
        <img src={HERO_DATA.logoImage} alt="Diwakar Nagar emblem" decoding="async" />
      </motion.a>

      <div className="hero__intro">
        <div className="hero__info">
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0.001, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: entryOffset + 0.28, ease: FRAMER_EASE }}
          >
            <div className="hero__badge-mark">
              <GlobeIcon />
            </div>
            <div className="hero__badge-text">
              {HERO_DATA.badgeLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </motion.div>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0.001, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: entryOffset + 0.36, ease: FRAMER_EASE }}
          >
            {HERO_DATA.description}
          </motion.p>
        </div>

        <motion.div
          className="hero__wordmark"
          initial={{ opacity: 0.001, y: 90, clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.25, delay: entryOffset + 0.44, ease: FRAMER_EASE }}
        >
          <WordmarkSvg className="hero__wordmark-svg" firstColor="#ffffff" lastColor="#ff1212" />
        </motion.div>
      </div>
    </section>
  );
}
