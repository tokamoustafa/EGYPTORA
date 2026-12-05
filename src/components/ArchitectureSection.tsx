import { ARCHITECTURE_ITEMS } from '../data/egyptoraData';
import { ARCHITECTURE_ITEMS_AR, Language, UI_COPY } from '../data/egyptoraDataAr';
import { MediaImage } from './MediaImage';

interface ArchitectureSectionProps {
  lang: Language;
}

export function ArchitectureSection({ lang }: ArchitectureSectionProps) {
  const copy = UI_COPY[lang].architecture;
  const items = lang === 'ar' ? ARCHITECTURE_ITEMS_AR : ARCHITECTURE_ITEMS;

  return (
    <section
      id="architecture"
      className="section-obsidian"
      aria-labelledby="architecture-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{copy.kicker}</span>
          <h2 id="architecture-heading" className="section-title">
            {copy.heading}
          </h2>
          <p className="section-subtitle">{copy.subtitle}</p>
          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>
        </div>

        <div className="architecture-grid">
          {items.map((item) => (
            <article key={item.id} className="architecture-card">
              <div className="media-frame architecture-media">
                <MediaImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                />
              </div>

              <div className="architecture-body">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span className="architecture-index tabular-nums">
                    {item.index} · {item.eraFocus}
                  </span>
                  <h3 className="architecture-title">{item.title}</h3>
                  <p className="architecture-meta">{item.material}</p>
                  <p className="architecture-desc">{item.description}</p>
                </div>

                <p className="architecture-note">{item.structuralNote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
