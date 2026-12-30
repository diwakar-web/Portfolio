import { motion } from 'motion/react';
import { ALL_PROJECTS, HERO_DATA } from '../data/portfolioData';
import { ArrowUpRightIcon } from '../components/Icons';

export default function WorkPage({ onNavigateRoute, onSelectProject }) {
  return (
    <div className="subpage">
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
        <img src={HERO_DATA.logoImage} alt="Diwakar Nagar" decoding="async" />
      </motion.a>

      <header className="subpage__header">
        <p className="eyebrow">(01) SELECTED WORK</p>
        <h1 className="subpage__title">WORK ARCHIVE</h1>
        <p className="subpage__lead">
          12 shipped web applications, production e-commerce ecosystems, interactive dashboards, and design experiments by Diwakar Nagar.
        </p>
      </header>

      <div className="work-archive-grid">
        {ALL_PROJECTS.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            className={`work-archive-card ${item.themed ? 'work-archive-card--themed' : ''}`}
            onClick={() => onSelectProject(item)}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: Math.min(idx * 0.04, 0.4), ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="work-archive-card__media">
              <img src={item.image} alt={item.title} decoding="async" />
            </div>
            <div className="work-archive-card__body">
              <span className="work-card__meta">
                {item.category} | {item.year}
              </span>
              <div className="work-archive-card__row">
                <h2 className="work-archive-card__title">{item.title}</h2>
                <ArrowUpRightIcon className="work-archive-card__arrow" />
              </div>
            </div>
          </motion.button>
        ))
        }
      </div >
    </div >
  );
}
