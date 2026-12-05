import { useState } from 'react';
import { Language, UI_COPY } from '../data/egyptoraDataAr';
import { MediaImage } from './MediaImage';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const copy = UI_COPY[lang].about;
  const [activePillarId, setActivePillarId] = useState<string>(copy.pillars[0].id);
  const activePillar =
    copy.pillars.find((pillar) => pillar.id === activePillarId) || copy.pillars[0];

  return (
    <section id="discover" className="section-ivory" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-split">
          <div className="about-media-col">
            <figure>
              <div className="media-frame about-photo-frame">
                <MediaImage
                  src="/src/assets/images/karnak_temple_hypostyle_1796470679151.jpg"
                  alt={
                    lang === 'ar'
                      ? 'أعمدة الحجر الرملي المضاءة بأشعة الشمس في معبد الكرنك'
                      : 'Great Hypostyle Hall sandstone columns illuminated by sunlight at Karnak Temple'
                  }
                  fallbackTitle={lang === 'ar' ? 'معبد الكرنك' : 'Karnak Temple Hypostyle Hall'}
                />
              </div>
              <figcaption className="figure-caption" style={{ marginTop: '10px' }}>
                {copy.figcaption}
              </figcaption>
            </figure>
          </div>

          <div className="about-text-col">
            <div className="section-header" style={{ marginBottom: '8px' }}>
              <span className="section-kicker">{copy.kicker}</span>
              <h2 id="about-heading" className="section-title">
                {copy.heading}
              </h2>
              <div className="gold-divider" aria-hidden="true">
                <span className="gold-divider-line" />
                <span className="gold-divider-diamond" />
                <span className="gold-divider-line" />
              </div>
            </div>

            <p className="editorial-dropcap">{copy.intro}</p>

            <div
              className="pillar-tabs"
              role="tablist"
              aria-label={lang === 'ar' ? 'ركائز الحضارة المصرية' : 'Pillars of Egyptian Civilization'}
            >
              {copy.pillars.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={activePillarId === pillar.id}
                  className={`pillar-tab-btn ${activePillarId === pillar.id ? 'is-active' : ''}`}
                  onClick={() => setActivePillarId(pillar.id)}
                >
                  {pillar.label}
                </button>
              ))}
            </div>

            <article className="pillar-panel" role="tabpanel">
              <h3 className="pillar-panel-title">{activePillar.title}</h3>
              <p className="pillar-panel-text">{activePillar.body}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
