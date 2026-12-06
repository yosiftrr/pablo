import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function StoryStatement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const leftRotate = useTransform(scrollYProgress, [0.2, 0.7], [-12, -6]);
  const rightRotate = useTransform(scrollYProgress, [0.2, 0.7], [12, 6]);
  const fanY = useTransform(scrollYProgress, [0.15, 0.65], [60, 0]);

  return (
    <section
      id="about"
      ref={ref}
      aria-label="From Alexandria to every arena, the sound stays unfiltered"
      className="story-section tex-pebble-dark"
    >
      <div className="story-inner">
        <svg viewBox="0 0 48 36" className="quote-mark" fill="currentColor" aria-hidden="true">
          <path d="M18 0C8 4 2 13 2 24c0 7 4 12 10 12 5 0 9-4 9-9s-4-9-9-9c-1 0-2 0-3 1 1-6 5-11 11-14L18 0zm26 0C34 4 28 13 28 24c0 7 4 12 10 12 5 0 9-4 9-9s-4-9-9-9c-1 0-2 0-3 1 1-6 5-11 11-14L44 0z" />
        </svg>

        <h2 className="story-statement">
          From Alexandria to every arena, the sound stays unfiltered.
        </h2>

        <p className="story-sub">
          An independent voice born on the Mediterranean coast—turning silence, hiatus, and
          personal reinvention into the blueprint of modern Egyptian hip-hop.
        </p>

        <motion.div className="story-polaroids" style={{ y: fanY }}>
          <motion.div className="polaroid-card story-polaroid-item" style={{ rotate: leftRotate }}>
            <img src="/assets/pablo/el-gemeza.jpg" alt="El Gemeza era" />
            <p className="polaroid-caption">EL GEMEZA // 2019</p>
          </motion.div>
          <div className="polaroid-card story-polaroid-item" style={{ zIndex: 2 }}>
            <img src="/assets/pablo/symphonic.jpg" alt="Red Bull Symphonic Cairo" />
            <p className="polaroid-caption">SYMPHONIC // CAIRO</p>
          </div>
          <motion.div className="polaroid-card story-polaroid-item" style={{ rotate: rightRotate }}>
            <img src="/assets/pablo/barbary.jpg" alt="Barbary era" />
            <p className="polaroid-caption">BARBARY // 2022</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
