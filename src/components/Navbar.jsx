import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const MENU_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'Eras', href: '#gallery' },
  { label: 'Story', href: '#about' },
  { label: 'Ventures', href: '#services' },
  { label: 'Shows', href: '#cta' },
  { label: 'Journal', href: '#testimonial' },
  { label: 'Discography', href: '#footer' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLightBg, setIsLightBg] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      // Adapt contrast depending on whether viewport is over Hero/CTA/Marquee (cream) vs dark sections
      const galleryEl = document.getElementById('gallery');
      const ctaEl = document.getElementById('cta');
      const footerEl = document.getElementById('footer');

      const gTop = galleryEl ? galleryEl.offsetTop - 40 : 900;
      const cTop = ctaEl ? ctaEl.offsetTop - 40 : 9000;
      const fTop = footerEl ? footerEl.offsetTop - 80 : 12000;

      if (y < gTop) setIsLightBg(true);
      else if (y >= gTop && y < cTop) setIsLightBg(false);
      else if (y >= cTop && y < fTop) setIsLightBg(true);
      else setIsLightBg(false);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        aria-label="Main"
        className={`top-nav ${open || !isLightBg ? 'is-dark-bg' : 'is-light-bg'}`}
      >
        <a href="#hero" className="nav-brand" aria-label="Marwan Pablo Home">
          <svg width="36" height="40" viewBox="0 0 36 40" fill="none" aria-hidden="true">
            <polygon points="18,2 34,11 34,29 18,38 2,29 2,11" stroke="currentColor" strokeWidth="2" />
            <path d="M10 26V14L18 22L26 14V26" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        </a>

        <span className={`nav-wordmark ${scrolled && !open ? 'is-hidden' : ''}`}>
          MARWAN PABLO
        </span>

        <button
          type="button"
          className={`nav-menu-btn ${open ? 'is-open' : ''}`}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="slant-bar" />
          <span className="slant-bar" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Menu"
            className="menu-modal tex-pebble-dark"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="menu-links-wrap">
              {MENU_ITEMS.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`menu-link ${idx === 0 ? 'is-active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div>
              <div className="menu-socials">
                <a href="https://www.instagram.com/marwanpablo_/" target="_blank" rel="noreferrer">
                  Instagram
                </a>
                <a href="https://www.youtube.com/@marwanpablo" target="_blank" rel="noreferrer">
                  YouTube
                </a>
                <a href="https://open.spotify.com/artist/56chSp36PsMhpQvUn1kdR3" target="_blank" rel="noreferrer">
                  Spotify
                </a>
              </div>
              <div className="menu-bottom-strip">
                <span>© 2026 MARWAN PABLO · QUALITY CLIQUE</span>
                <span>ALEXANDRIA, EGYPT</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
