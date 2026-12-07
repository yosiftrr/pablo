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

const CURTAIN_EASE = [0.76, 0, 0.24, 1];

const linksWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.22 } },
  exit: { transition: { staggerChildren: 0.02 } },
};

const linkItem = {
  hidden: { y: 56, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
  exit: { y: -24, opacity: 0, transition: { duration: 0.18 } },
};

const fadeLate = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

function jumpToHash(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  const lenis = window.__lenis;
  if (lenis) {
    // Instant jump (no visible scrolling), forced through the menu's scroll freeze —
    // the curtain is still covering the screen while this happens
    lenis.scrollTo(el, { immediate: true, force: true });
  } else {
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
  }
}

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

  // Freeze the page behind the curtain while the menu is open
  useEffect(() => {
    const lenis = window.__lenis;
    if (open) {
      if (lenis) lenis.stop();
      document.body.style.overflow = 'hidden';
    } else {
      if (lenis) lenis.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open ]);

  const handleMenuLink = (e, href) => {
    e.preventDefault();
    // Jump to the section instantly while the curtain still covers the screen,
    // then the curtain lifts and you are already there — no scrolling at all
    jumpToHash(href);
    setOpen(false);
  };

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
            initial={{ y: '-100%' }}
            animate={{ y: '0%', transition: { duration: 0.65, ease: CURTAIN_EASE } }}
            exit={{ y: '-100%', transition: { duration: 0.55, ease: CURTAIN_EASE } }}
          >
            <motion.div
              className="menu-links-wrap"
              variants={linksWrap}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              {MENU_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  variants={linkItem}
                  className={`menu-link ${idx === 0 ? 'is-active' : ''}`}
                  onClick={(e) => handleMenuLink(e, item.href)}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>

            <motion.div variants={fadeLate} initial="hidden" animate="show" exit="exit">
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
