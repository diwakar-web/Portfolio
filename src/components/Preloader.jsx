import { motion } from 'motion/react';
import { HERO_DATA } from '../data/portfolioData';

export default function Preloader({ onDone }) {
  return (
    <motion.div
      className="home-preloader"
      aria-hidden="true"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.85, delay: 0.72, ease: [0.87, 0, 0.13, 1] }}
      onAnimationComplete={onDone}
    >
      <motion.div
        className="home-preloader__inner"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="home-preloader__mark">
          <img src={HERO_DATA.logoImage} alt="" decoding="async" />
        </div>
        <div className="home-preloader__bar-track">
          <motion.div
            className="home-preloader__bar-fill"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="home-preloader__meta">
          <span>DIWAKAR NAGAR</span>
          <span>PORTFOLIO &copy;2026</span>
        </div>
      </motion.div>
    </motion.div >
  );
}
