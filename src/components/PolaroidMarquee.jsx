import { MARQUEE_POLAROIDS } from '../data/pabloData';

export default function PolaroidMarquee() {
  const items = [...MARQUEE_POLAROIDS, ...MARQUEE_POLAROIDS];

  return (
    <section id="testimonial" aria-label="Quote section" className="marquee-section">
      <h2 className="marquee-headline">He Walked Out And The Whole Arena Sang</h2>

      <div className="polaroid-marquee-track">
        {items.map((item, idx) => (
          <div
            key={`${item.caption}-${idx}`}
            className="polaroid-card marquee-polaroid-item"
            style={{
              transform: `translateY(${item.offset}) rotate(${item.rotate})`,
            }}
          >
            <img src={item.image} alt={item.caption} />
            <p className="polaroid-caption">{item.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
