import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ArrowRightIcon } from './Icons';

export default function WorkModal({ project, projects, onSelectProject, onClose, onInquire }) {
  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (!projects || projects.length < 2) return;
      const idx = projects.findIndex((p) => p.id === project.id);
      if (e.key === 'ArrowRight') {
        onSelectProject(projects[(idx + 1) % projects.length]);
      } else if (e.key === 'ArrowLeft') {
        onSelectProject(projects[(idx - 1 + projects.length) % projects.length]);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, projects, onSelectProject, onClose]);

  const currentIdx = project && projects ? projects.findIndex((p) => p.id === project.id) : -1;

  const stepProject = (delta) => {
    if (!projects || projects.length === 0 || currentIdx < 0) return;
    const next = projects[(currentIdx + delta + projects.length) % projects.length];
    onSelectProject(next);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="lanyard-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="lanyard-modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
          >
            <div className="lanyard-modal-head">
              <div>
                <p className="eyebrow" style={{ marginBottom: 8 }}>
                  {project.category} | {project.year}
                </p>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(44px, 6vw, 68px)',
                    lineHeight: '0.88em',
                    textTransform: 'uppercase',
                  }}
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                className="lanyard-modal-close"
                onClick={onClose}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`lanyard-modal-image lanyard-modal-image--link ${project.themed ? 'lanyard-modal-image--themed' : ''}`}
                aria-label={`Open ${project.title}`}
              >
                <img src={project.image} alt={project.title} />
              </a>
            ) : (
              <div className={`lanyard-modal-image ${project.themed ? 'lanyard-modal-image--themed' : ''}`}>
                <img src={project.image} alt={project.title} />
              </div>
            )}

            <p
              style={{
                fontSize: 18,
                lineHeight: 1.45,
                color: 'var(--ink-60)',
                fontWeight: 300,
                marginBottom: 24,
              }}
            >
              {project.summary}
            </p>

            <div className="work-modal__footer">
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  className="lanyard-modal-close"
                  onClick={() => stepProject(-1)}
                  aria-label="Previous project"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="lanyard-modal-close"
                  onClick={() => stepProject(1)}
                  aria-label="Next project"
                >
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="work-modal__actions">
                <button
                  type="button"
                  className="about__cta"
                  style={{ paddingBottom: 10, gap: 28 }}
                  onClick={() => onInquire(`Project Inquiry: Similar to ${project.title}`)}
                >
                  <span className="about__cta-label">START A PROJECT LIKE THIS</span>
                  <ArrowRightIcon className="about__cta-icon" />
                </button>
              </div>
            </div>
          </motion.div >
        </motion.div >
      )
      }
    </AnimatePresence >
  );
}
