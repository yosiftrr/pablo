import { useState } from 'react';
import { ACCORDION_STRIPS } from '../data/pabloData';

export default function AccordionGallery() {
  const [activeId, setActiveId] = useState(ACCORDION_STRIPS[0].id);
  const activeItem = ACCORDION_STRIPS.find((s) => s.id === activeId) || ACCORDION_STRIPS[0];

  return (
    <section
      id="cta"
      aria-label="Building something that lasts"
      className="accordion-section tex-pebble-light"
    >
      <h2 className="accordion-heading">Building Something That Lasts</h2>

      <ul className="accordion-strips">
        {ACCORDION_STRIPS.map((strip) => {
          const isActive = strip.id === activeItem.id;
          return (
            <li
              key={strip.id}
              className={`accordion-strip ${isActive ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveId(strip.id)}
              onPointerEnter={() => setActiveId(strip.id)}
              onFocus={() => setActiveId(strip.id)}
              onClick={() => setActiveId(strip.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveId(strip.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-pressed={isActive}
            >
              <img src={strip.image} alt={strip.title} />
              <span className="accordion-strip-label">{strip.title}</span>
            </li>
          );
        })}
      </ul>

      <div className="accordion-bottom-bar">
        <h3 className="accordion-active-title">{activeItem.title}</h3>
        <p className="accordion-active-desc">
          <strong>{activeItem.subtitle}:</strong> {activeItem.description}
        </p>
        <a
          href={activeItem.link}
          target="_blank"
          rel="noreferrer"
          className="btn-pill btn-pill-dark"
        >
          Watch Official
        </a>
      </div>
    </section>
  );
}
