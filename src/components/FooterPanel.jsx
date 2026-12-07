export default function FooterPanel() {
  return (
    <footer id="footer" aria-label="Footer" className="footer-panel tex-pebble-dark">
      {/* Left Floating Card */}
      <div className="footer-left-card" style={{ paddingTop: '72px' }}>
        <ul className="footer-nav-list" style={{ marginTop: 0 }}>
          <li><a href="#hero">Home</a></li>
          <li><a href="#gallery">Eras</a></li>
          <li><a href="#about">Story</a></li>
          <li><a href="#services">Ventures</a></li>
          <li><a href="#cta">Shows</a></li>
          <li><a href="#testimonial">Journal</a></li>
        </ul>

        <div>
          <div className="footer-thumb-row">
            <img src="/assets/pablo/ghaba.jpg" alt="Marwan Pablo portrait" />
            <div>
              <strong style={{ display: 'block', fontSize: '0.88rem' }}>MARWAN PABLO</strong>
              <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>Quality Clique // Alexandria</span>
            </div>
          </div>

          <div className="footer-credits">
            <span>© 2026 MARWAN PABLO ARCHIVE</span>
            <span>BUILT WITH REACT · LENIS · FRAMER MOTION</span>
            <span>UNOFFICIAL FAN TRIBUTE — NOT AFFILIATED WITH MARWAN PABLO</span>
          </div>
        </div>
      </div>

      {/* Center Stage */}
      <div className="footer-center">
        <span className="footer-scribble">Marwan Pablo</span>
        <h2 className="footer-headline">Records Were Made To Be Broken</h2>
        <a href="#gallery" className="btn-pill btn-pill-gold">
          Discography
        </a>
      </div>

      {/* Right Stage Photo Strip */}
      <div className="footer-right-strip">
        <img src="/assets/pablo/symphonic.jpg" alt="Marwan Pablo live at Red Bull Symphonic Cairo" />
      </div>
    </footer>
  );
}
