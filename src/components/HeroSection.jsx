import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroSection() {
  const heroRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  const handlePointerMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = -(e.clientY / window.innerHeight - 0.5) * 8;
    setTilt({ rx: y, ry: x });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label="Hero section"
      className="hero-stage tex-pebble-light"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <div className="hero-marquee-bg" aria-hidden="true">
        <div className="marquee-row">
          <div className="marquee-track-fwd">
            <span>MARWAN PABLO</span>
            <span>MARWAN PABLO</span>
            <span>MARWAN PABLO</span>
            <span>MARWAN PABLO</span>
          </div>
        </div>
        <div className="marquee-row">
          <div className="marquee-track-rev">
            <span>MARWAN PABLO</span>
            <span>MARWAN PABLO</span>
            <span>MARWAN PABLO</span>
            <span>MARWAN PABLO</span>
          </div>
        </div>
      </div>

      <div className="hero-light-leak" aria-hidden="true" />

      {/* Centered Transparent Cutout Portrait (Clean, no video overlay in lenses) */}
      <motion.div style={{ scale: portraitScale }} className="hero-cutout-stage">
        <div
          className="hero-cutout-wrapper"
          style={{
            transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/pablo/pablo-hero-cutout.png`}
            alt="Marwan Pablo in profile wearing wrap sunglasses and a patterned denim jacket"
            className="hero-cutout-img"
          />
        </div>
      </motion.div>

      <div className="hero-corners">
        <div className="hero-corner-row">
          <div className="hero-corner-left">
            <a href="#gallery" className="cobalt-mini-card" aria-label="Jump to Defining Eras">
              <img src={`${import.meta.env.BASE_URL}assets/pablo/el-gemeza.jpg`} alt="Marwan Pablo El Gemeza artwork" />
            </a>
            <p className="hero-blurb">
              Alexandria, 2015 — Started out as Dama before re-emerging as Marwan Pablo in late
              2017 and rewriting Arabic trap with El Gemeza and Ghaba.
            </p>
          </div>

          <div className="hero-corner-right">
            <span className="unofficial-badge">Unofficial Tribute Archive</span>
            <span className="hero-signature">Marwan Pablo</span>
            <p className="hero-blurb">
              Born in Alexandria, Egypt. Widely recognized as the Egyptian Godfather of Trap,
              uniting raw coastal street lyricism with stadium-scale production.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
