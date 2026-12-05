import { useState } from 'react';
import { HISTORICAL_PERIODS } from '../data/egyptoraData';
import { HISTORICAL_PERIODS_AR, Language, UI_COPY } from '../data/egyptoraDataAr';
import { MediaImage } from './MediaImage';

interface TimelineSectionProps {
  lang: Language;
}

export function TimelineSection({ lang }: TimelineSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const copy = UI_COPY[lang].timeline;
  const periods = lang === 'ar' ? HISTORICAL_PERIODS_AR : HISTORICAL_PERIODS;
  const currentPeriod = periods[activeIndex] || periods[0];

  return (
    <section
      id="civilization"
      className="section-ivory"
      aria-labelledby="timeline-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{copy.kicker}</span>
          <h2 id="timeline-heading" className="section-title">
            {copy.heading}
          </h2>
          <p className="section-subtitle">{copy.subtitle}</p>
          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>
        </div>

        <div className="timeline-layout">
          <div
            className="timeline-rail"
            role="tablist"
            aria-label={
              lang === 'ar'
                ? 'الفترات التاريخية لمصر القديمة'
                : 'Ancient Egyptian Historical Periods'
            }
          >
            {periods.map((period, idx) => (
              <button
                key={period.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                className={`timeline-node-btn ${activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="timeline-node-index tabular-nums">
                  {period.index} · {period.dynasties}
                </span>
                <span className="timeline-node-title">{period.name}</span>
                <span className="timeline-node-dates tabular-nums">{period.chronology}</span>
              </button>
            ))}
          </div>

          <article className="timeline-feature-card" role="tabpanel">
            <div className="media-frame timeline-feature-media">
              <MediaImage
                src={currentPeriod.image}
                alt={currentPeriod.imageAlt}
                fallbackTitle={currentPeriod.name}
              />
            </div>

            <div className="timeline-feature-content">
              <p className="timeline-feature-meta tabular-nums">
                {copy.epochLabel} {currentPeriod.index} · {currentPeriod.chronology} ·{' '}
                {currentPeriod.dynasties}
              </p>
              <h3 className="timeline-feature-title">{currentPeriod.name}</h3>
              <p style={{ lineHeight: 1.75, color: '#2b241c', maxWidth: '62ch' }}>
                {currentPeriod.summary}
              </p>

              <p
                style={{
                  fontFamily:
                    lang === 'ar' ? "'Amiri', Georgia, serif" : 'var(--font-editorial)',
                  fontStyle: lang === 'ar' ? 'normal' : 'italic',
                  fontSize: '1.125rem',
                  color: 'var(--color-desert-brown)',
                }}
              >
                {currentPeriod.culturalMilestone}
              </p>

              <ul className="timeline-monuments-list">
                <li
                  style={{
                    fontSize: '0.75rem',
                    textTransform: lang === 'ar' ? 'none' : 'uppercase',
                    letterSpacing: lang === 'ar' ? '0' : '0.14em',
                    color: 'var(--color-desert-brown)',
                    fontWeight: 600,
                  }}
                >
                  {copy.monumentsHeading}
                </li>
                {currentPeriod.keyMonuments.map((monument) => (
                  <li key={monument}>— {monument}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
