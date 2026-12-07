import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { VENTURES } from '../data/pabloData';

export default function VenturesStage() {
  const ref = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      VENTURES.length - 1,
      Math.max(0, Math.floor(latest * VENTURES.length))
    );
    setActiveIdx(idx);
  });

  const current = VENTURES[activeIdx];
  const total = String(VENTURES.length).padStart(2, '0');
  const currentNo = String(activeIdx + 1).padStart(2, '0');

  const jumpToVenture = (idx) => {
    const el = ref.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const target = el.offsetTop + ((idx + 0.5) / VENTURES.length) * scrollable;
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <section id="services" ref={ref} aria-label="Ventures" className="ventures-section">
      <div className="ventures-sticky tex-pebble-dark">
        <div className="ventures-bg-title" aria-hidden="true">
          VENTURES
        </div>

        <div className="ventures-progress" aria-hidden="true">
          <motion.div className="ventures-progress-fill" style={{ scaleX: scrollYProgress }} />
        </div>

        <div className="venture-index" aria-hidden="true">
          <span className="venture-index-current">{currentNo}</span>
          <span className="venture-index-total"> / {total}</span>
        </div>

        <div className="ventures-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              className="polaroid-card venture-polaroid"
              initial={{ opacity: 0, scale: 0.94, rotate: -7, y: 16 }}
              animate={{ opacity: 1, scale: 1, rotate: -3, y: 0 }}
              exit={{ opacity: 0, scale: 1.04, rotate: 0, y: -12, transition: { duration: 0.22 } }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={current.image} alt={current.title} />
              <p className="polaroid-caption">{current.subtitle}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="venture-thumbs" role="tablist" aria-label="Ventures">
          {VENTURES.map((v, i) => (
            <button
              key={v.title}
              type="button"
              role="tab"
              aria-selected={i === activeIdx}
              aria-label={v.title}
              className={`venture-thumb ${i === activeIdx ? 'is-active' : ''}`}
              style={{ rotate: i % 2 === 0 ? '-2deg' : '2deg' }}
              onClick={() => jumpToVenture(i)}
            >
              <img src={v.image} alt="" />
            </button>
          ))}
        </div>

        <div className="ventures-hud">
          <div className="ventures-hud-left">
            <div className="dot-rail" aria-hidden="true">
              {VENTURES.map((v, i) => (
                <span key={v.title} className={`rail-dot ${i === activeIdx ? 'is-active' : ''}`} />
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <p className="venture-info-sub">{current.subtitle}</p>
                <h3 className="venture-info-title">{current.title}</h3>
                <p className="venture-info-desc">{current.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <a href="#cta" className="btn-pill btn-pill-cream">
            View All
          </a>
        </div>
      </div>
    </section>
  );
}
