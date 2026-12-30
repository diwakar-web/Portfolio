import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { ALL_PROJECTS } from './data/portfolioData';
import Hero from './sections/Hero';
import Work from './sections/Work';
import About from './sections/About';
import Services from './sections/Services';
import Clients from './sections/Clients';
import Certifications from './sections/Certifications';
import Values from './sections/Values';
import WorkPage from './pages/WorkPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import Footer from './components/Footer';
import MenuDrawer from './components/MenuDrawer';
import WorkModal from './components/WorkModal';
import Preloader from './components/Preloader';

gsap.registerPlugin(ScrollTrigger);

const ALL_WORK_ITEMS = ALL_PROJECTS;
const KNOWN_ROUTES = ['/', '/work', '/about', '/contact'];

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return KNOWN_ROUTES.includes(clean) ? clean : '/';
}

export default function App() {
  const lenisRef = useRef(null);
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactSubject, setContactSubject] = useState('');
  const [showPreloader, setShowPreloader] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !reduced && normalizePath(window.location.pathname) === '/';
  });
  const [heroOffset, setHeroOffset] = useState(() =>
    typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      normalizePath(window.location.pathname) === '/'
      ? 0.55
      : 0.08
  );

  // Lenis + GSAP ScrollTrigger sync across route transitions
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Ensure ScrollTrigger positions recalculate once fonts & layout settle
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [route]);

  // Browser back/forward navigation support
  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
      setSelectedProject(null);
      setIsMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const scrollToTarget = useCallback((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const navigateRoute = useCallback(
    (targetPath, hashSelector = null) => {
      const next = normalizePath(targetPath);
      setSelectedProject(null);

      if (next !== route) {
        setHeroOffset(0.12);
        window.history.pushState({}, '', next);
        setRoute(next);
        window.scrollTo(0, 0);
        if (hashSelector) {
          window.setTimeout(() => scrollToTarget(hashSelector), 420);
        }
        return;
      }

      if (hashSelector) {
        scrollToTarget(hashSelector);
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 0.9 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [route, scrollToTarget]
  );

  const openContact = useCallback(
    (subject = '') => {
      setContactSubject(subject);
      navigateRoute('/contact');
    },
    [navigateRoute]
  );

  const pageTransition = {
    initial: {
      clipPath: 'inset(50% 50% round 48px)',
      opacity: 1,
      rotateX: -14,
      scale: 1.18,
      y: '4%',
    },
    animate: {
      clipPath: 'inset(0% 0% round 0px)',
      opacity: 1,
      rotateX: 0,
      scale: 1,
      y: '0%',
      transition: {
        duration: 1.25,
        ease: [0.87, 0, 0.13, 1],
      },
      transitionEnd: {
        clipPath: 'none',
        transform: 'none',
      },
    },
    exit: {
      opacity: 0.2,
      rotateX: 18,
      scale: 0.8,
      y: '-12%',
      transition: {
        duration: 1.25,
        ease: [0.87, 0, 0.13, 1],
      },
    },
  };

  return (
    <div className="lanyard-app">
      {showPreloader && <Preloader onDone={() => setShowPreloader(false)} />}

      <MenuDrawer
        isOpen={isMenuOpen}
        onToggle={() => setIsMenuOpen((prev) => !prev)}
        onClose={() => setIsMenuOpen(false)}
        onNavigateRoute={(r) => navigateRoute(r)}
      />

      <div className="route-stage">
        <AnimatePresence mode="popLayout" initial={false}>
          {route === '/contact' ? (
            <motion.main key="/contact" className="route-shell" {...pageTransition}>
              <ContactPage onNavigateRoute={(r) => navigateRoute(r)} initialProject={contactSubject} />
              <Footer onNavigateRoute={navigateRoute} />
            </motion.main>
          ) : route === '/work' ? (
            <motion.main key="/work" className="route-shell" {...pageTransition}>
              <WorkPage onNavigateRoute={(r) => navigateRoute(r)} onSelectProject={setSelectedProject} />
              <Footer onNavigateRoute={navigateRoute} />
            </motion.main>
          ) : route === '/about' ? (
            <motion.main key="/about" className="route-shell" {...pageTransition}>
              <AboutPage onNavigateRoute={(r) => navigateRoute(r)} />
              <Footer onNavigateRoute={navigateRoute} />
            </motion.main>
          ) : (
            <motion.main key="/" className="route-shell" {...pageTransition}>
              <Hero onNavigateHome={() => navigateRoute('/', '#hero')} entryOffset={heroOffset} />
              <Work onSelectProject={setSelectedProject} />
              <About onNavigateContact={() => openContact()} />
              <Services />
              <Clients onNavigateContact={() => openContact()} />
              <Certifications />
              <Values />
              <Footer onNavigateRoute={navigateRoute} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>

      <WorkModal
        project={selectedProject}
        projects={ALL_WORK_ITEMS}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(subject) => openContact(subject)}
      />

      <Analytics />
      <SpeedInsights />
    </div>
  );
}
