import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { CONTACT_PAGE_DATA, FOOTER_DATA } from '../data/portfolioData';
import { SparkleIcon } from './Icons';

const DRAWER_LINKS = [
  { label: 'Work', route: '/work' },
  { label: 'About', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

export default function MenuDrawer({ isOpen, onToggle, onClose, onNavigateRoute }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleNav = (route) => {
    onClose();
    onNavigateRoute(route);
  };

  return (
    <>
      <motion.button
        type="button"
        className="menu-pill"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label="Open navigation menu"
        initial={{ opacity: 0.001, y: -16 }}
        animate={{ opacity: isOpen ? 0 : 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: isOpen ? 'none' : 'auto' }}
      >
        <span className="menu-pill__label">MENU</span>
        <span className="menu-pill__icon" aria-hidden="true">
          <span className="menu-pill__line" />
          <span className="menu-pill__line" />
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={onClose}
            />

            <motion.aside
              className="menu-drawer"
              aria-label="Site navigation"
              initial={{ x: '104%', opacity: 0.7 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '104%', opacity: 0.7 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="menu-drawer__header-row">
                <button
                  type="button"
                  className="menu-drawer__home-hint"
                  onClick={() => handleNav('/')}
                >
                  HOME
                </button>
                <button
                  type="button"
                  className="menu-pill menu-pill--close"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                >
                  <span className="menu-pill__label">CLOSE</span>
                  <X size={16} strokeWidth={2} color="#ff1212" />
                </button>
              </div>

              <div className="menu-drawer__center">
                <nav className="menu-drawer__nav">
                  {DRAWER_LINKS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      className="menu-drawer__link"
                      onClick={() => handleNav(item.route)}
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>

                <button
                  type="button"
                  className="menu-drawer__status-pill"
                  onClick={() => handleNav('/contact')}
                >
                  <SparkleIcon className="menu-drawer__status-icon" />
                  <span>OPEN FOR PROJECTS</span>
                </button>
              </div>

              <div className="menu-drawer__bottom">
                <div className="menu-drawer__block">
                  <p className="menu-drawer__col-title">BUSINESS ENQUIRY</p>
                  <a
                    href={`mailto:${CONTACT_PAGE_DATA.emailAddress}`}
                    className="menu-drawer__meta-link"
                  >
                    <span className="menu-drawer__meta-prefix">E.</span> {CONTACT_PAGE_DATA.emailAddress}
                  </a>
                  <a href="tel:+919906251573" className="menu-drawer__meta-link">
                    <span className="menu-drawer__meta-prefix">P.</span> +91 99062 51573
                  </a>
                  <a
                    href="/docs/Diwakar-Resume.pdf"
                    download="Diwakar-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="menu-drawer__meta-link"
                  >
                    <span className="menu-drawer__meta-prefix">CV</span> Download Resume
                  </a>
                </div>

                <div className="menu-drawer__block">
                  <p className="menu-drawer__col-title">SOCIAL</p>
                  <div className="menu-drawer__social-grid">
                    {FOOTER_DATA.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-drawer__meta-link"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )
        }
      </AnimatePresence >
    </>
  );
}
