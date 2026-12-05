import { PHARAOHS_AND_TREASURES } from '../data/egyptoraData';
import { Language, PHARAOHS_AND_TREASURES_AR, UI_COPY } from '../data/egyptoraDataAr';
import { MediaImage } from './MediaImage';

interface PharaohsSectionProps {
  lang: Language;
}

export function PharaohsSection({ lang }: PharaohsSectionProps) {
  const copy = UI_COPY[lang].pharaohs;
  const entries = lang === 'ar' ? PHARAOHS_AND_TREASURES_AR : PHARAOHS_AND_TREASURES;

  return (
    <section
      id="pharaohs"
      className="section-sandstone"
      aria-labelledby="pharaohs-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{copy.kicker}</span>
          <h2 id="pharaohs-heading" className="section-title">
            {copy.heading}
          </h2>
          <p className="section-subtitle">{copy.subtitle}</p>
          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>
        </div>

        <div className="pharaohs-grid">
          {entries.map((entry) => (
            <article key={entry.id} className="pharaoh-card">
              <div className="media-frame pharaoh-media">
                <MediaImage
                  src={entry.image}
                  alt={entry.imageAlt}
                  fallbackTitle={entry.title}
                />
              </div>

              <div className="pharaoh-body">
                <span className="pharaoh-era">{entry.era}</span>
                <h3 className="pharaoh-name">{entry.title}</h3>
                <p className="pharaoh-role tabular-nums">{entry.roleOrCategory}</p>
                <p className="pharaoh-summary">{entry.summary}</p>
                <p className="pharaoh-provenance">{entry.provenanceNote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
