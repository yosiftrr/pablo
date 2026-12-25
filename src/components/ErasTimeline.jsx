import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ERAS } from '../data/pabloData';

export default function ErasTimeline() {
  const sectionRef = useRef(null);
  const [playingId, setPlayingId] = useState(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Scroll smoothly across all 8 eras from 2018 through 2024–26
  const trackX = useTransform(scrollYProgress, [0, 1], ['4%', '-74%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(ERAS.length - 1, Math.max(0, Math.round(latest * (ERAS.length - 1))));
    setActiveIdx(idx);
  });

  return (
    <section id="gallery" ref={sectionRef} aria-label="Defining Eras" className="eras-section">
      <div className="eras-sticky tex-pebble-dark">
        <h2 className="eras-header-text">DEFINING ERAS</h2>

        <div className="eras-ghost-year" aria-hidden="true">
          {ERAS[activeIdx].year}
        </div>

        <div className="eras-track-viewport">
          <motion.div className="eras-track" style={{ x: trackX }}>
            {ERAS.map((era, idx) => {
              const isPlaying = playingId === era.videoId;
              return (
                <article
                  key={era.title}
                  className="era-card-wrap"
                  style={{ marginTop: idx % 2 === 0 ? '-8px' : '12px' }}
                >
                  <div className="cobalt-card-bezel">
                    <div className="cobalt-card-inner">
                      {isPlaying ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${era.videoId}?autoplay=1`}
                          title={`${era.title} official video`}
                          allow=`}autoplay; encrypted-media; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <>
                          <img src={era.image} alt={`${era.title} visual`} />
                          <button
                            type="button"
                            className="play-video-btn"
                            onClick={() => setPlayingId(era.videoId)}
                          >
                            Play Video
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="era-meta">
                    <span className="era-sub">
                      {era.year} // {era.subtitle}
                    </span>
                    <h3 className="era-title">{era.title}</h3>
                    <p className="era-desc">{era.description}</p>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </div>

        <div className="eras-ruler" aria-hidden="true">
          {ERAS.map((era, idx) => (
            <span
              key={era.title}
              className={`ruler-year ${idx === activeIdx ? 'is-active' : ''}`}
            >
              {era.year}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
