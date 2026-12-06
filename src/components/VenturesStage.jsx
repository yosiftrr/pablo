import { useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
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

  return (
    <section id="services" ref={ref} aria-label="Ventures" className="ventures-section">
      <div className="ventures-sticky tex-pebble-dark">
        <div className="ventures-bg-title" aria-hidden="true">
          VENTURES
        </div>

        <div className="ventures-center">
          <div className="polaroid-card venture-polaroid">
            <img src={current.image} alt={current.title} />
            <p className="polaroid-caption">{current.subtitle}</p>
          </div>
        </div>

        <div className="ventures-hud">
          <div className="ventures-hud-left">
            <div className="dot-rail" aria-hidden="true">
              {VENTURES.map((v, i) => (
                <span key={v.title} className={`rail-dot ${i === activeIdx ? 'is-active' : ''}`} />
              ))}
            </div>
            <div>
              <p className="venture-info-sub">{current.subtitle}</p>
              <h3 className="venture-info-title">{current.title}</h3>
              <p className="venture-info-desc">{current.description}</p>
            </div>
          </div>

          <a href="#cta" className="btn-pill btn-pill-cream">
            View All
          </a>
        </div>
      </div>
    </section>
  );
}
