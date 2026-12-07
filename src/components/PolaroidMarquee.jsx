import { useEffect, useRef } from 'react';
import { MARQUEE_POLAROIDS } from '../data/pabloData';

const AUTO_SPEED = 0.55; // px per frame — the strip drifts on its own until grabbed

export default function PolaroidMarquee() {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const dragRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    const tick = () => {
      if (!dragRef.current && !reduceMotion) {
        offsetRef.current -= AUTO_SPEED;
      }
      const half = track.scrollWidth / 2;
      if (half > 0) {
        if (offsetRef.current <= -half) offsetRef.current += half;
        if (offsetRef.current > 0) offsetRef.current -= half;
      }
      track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const onPointerDown = (e) => {
    dragRef.current = { startX: e.clientX, startOffset: offsetRef.current };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add('is-dragging');
  };

  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    offsetRef.current = dragRef.current.startOffset + (e.clientX - dragRef.current.startX);
  };

  const endDrag = (e) => {
    dragRef.current = null;
    e.currentTarget.classList.remove('is-dragging');
  };

  const items = [...MARQUEE_POLAROIDS, ...MARQUEE_POLAROIDS];

  return (
    <section id="testimonial" aria-label="Quote section" className="marquee-section">
      <h2 className="marquee-headline">He Walked Out And The Whole Arena Sang</h2>

      <div
        ref={trackRef}
        className="polaroid-marquee-track"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {items.map((item, idx) => (
          <div
            key={`${item.caption}-${idx}`}
            className="polaroid-card marquee-polaroid-item"
            style={{
              transform: `translateY(${item.offset}) rotate(${item.rotate})`,
            }}
          >
            <img src={item.image} alt={item.caption} draggable={false} />
            <p className="polaroid-caption">{item.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
