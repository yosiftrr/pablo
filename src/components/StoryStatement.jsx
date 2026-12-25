import { motion } from 'framer-motion';

const fanContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const fanCard = (rotate) => ({
  hidden: { opacity: 0, y: 90, rotate: 0, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    rotate,
    scale: 1,
    transition: { type: 'spring', stiffness: 90, damping: 16, mass: 0.9 },
  },
});

export default function StoryStatement() {
  return (
    <section
      id="about"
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

        <motion.div
          className="story-polaroids"
          variants={fanContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.45 }}
        >
          <motion.div
            className="polaroid-card story-polaroid-item"
            variants={fanCard(-7)}
          >
            <img src={`${import.meta.env.BASE_URL}assets/pablo/el-gemeza.jpg`} alt="El Gemeza era" />
            <p className="polaroid-caption">EL GEMEZA // 2019</p>
          </motion.div>
          <motion.div
            className="polaroid-card story-polaroid-item"
            style={{ zIndex: 2 }}
            variants={fanCard(0)}
          >
            <img src={`${import.meta.env.BASE_URL}assets/pablo/symphonic.jpg`} alt="Red Bull Symphonic Cairo" />
            <p className="polaroid-caption">SYMPHONIC // CAIRO</p>
          </motion.div>
          <motion.div
            className="polaroid-card story-polaroid-item"
            variants={fanCard(7)}
          >
            <img src={`${import.meta.env.BASE_URL}assets/pablo/barbary.jpg`} alt="Barbary era" />
            <p className="polaroid-caption">BARBARY // 2022</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
