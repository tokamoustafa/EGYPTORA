import { useState } from 'react';
import { PHOTOSHOP_COMPARISONS } from '../data/egyptoraData';
import { Language, PHOTOSHOP_COMPARISONS_AR, UI_COPY } from '../data/egyptoraDataAr';
import { MediaImage } from './MediaImage';

type ViewMode = 'slider' | 'side-by-side';

interface PhotoshopSectionProps {
  lang: Language;
}

export function PhotoshopSection({ lang }: PhotoshopSectionProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('slider');
  const [sliderValues, setSliderValues] = useState<Record<string, number>>({
    'ps-01': 50,
    'ps-02': 50,
    'ps-03': 50,
    'ps-04': 50,
    'ps-05': 50,
  });

  const copy = UI_COPY[lang].photoshop;
  const comparisons = lang === 'ar' ? PHOTOSHOP_COMPARISONS_AR : PHOTOSHOP_COMPARISONS;

  const handleSliderChange = (id: string, value: number) => {
    setSliderValues((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section
      id="photoshop"
      className="section-ivory"
      aria-labelledby="photoshop-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{copy.kicker}</span>
          <h2 id="photoshop-heading" className="section-title">
            {copy.heading}
          </h2>
          <p className="section-subtitle">{copy.subtitle}</p>
          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>
        </div>

        <div className="ps-notice-banner">
          <p className="ps-notice-text">
            <strong>{copy.noticeTitle}</strong> {copy.noticeBody}
          </p>

          <div
            className="filter-group"
            role="group"
            aria-label={lang === 'ar' ? 'وضع المقارنة' : 'Comparison display mode'}
          >
            <button
              type="button"
              className={`pillar-tab-btn ${viewMode === 'slider' ? 'is-active' : ''}`}
              onClick={() => setViewMode('slider')}
            >
              {copy.modeSlider}
            </button>
            <button
              type="button"
              className={`pillar-tab-btn ${viewMode === 'side-by-side' ? 'is-active' : ''}`}
              onClick={() => setViewMode('side-by-side')}
            >
              {copy.modeSideBySide}
            </button>
          </div>
        </div>

        <div className="ps-comparison-list">
          {comparisons.map((item) => {
            const split = sliderValues[item.id] ?? 50;

            return (
              <article key={item.id} className="ps-comparison-item">
                <div className="ps-visual-pane">
                  {viewMode === 'slider' ? (
                    <>
                      <div className="ps-slider-stage">
                        <img
                          src={item.editedImage}
                          alt={`${item.title} — ${item.editedCaption}`}
                          className="ps-layer-img"
                          referrerPolicy="no-referrer"
                        />
                        <div
                          className="ps-before-clip"
                          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                        >
                          <img
                            src={item.originalImage}
                            alt={`${item.title} — ${item.originalCaption}`}
                            className="ps-layer-img"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div
                          className="ps-divider-handle"
                          style={{ left: `${split}%` }}
                          aria-hidden="true"
                        >
                          <span className="ps-divider-knob">↔</span>
                        </div>

                        <span className="ps-label-overlay ps-label-before">
                          {copy.beforeLabel}
                        </span>
                        <span className="ps-label-overlay ps-label-after">
                          {copy.afterLabel}
                        </span>
                      </div>

                      <label
                        htmlFor={`slider-${item.id}`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '0.8rem',
                          color: 'var(--color-desert-brown)',
                        }}
                      >
                        <span>{copy.sliderHint}</span>
                        <span className="tabular-nums">
                          {split}
                          {copy.percentBefore}
                        </span>
                      </label>
                      <input
                        id={`slider-${item.id}`}
                        type="range"
                        min={5}
                        max={95}
                        value={split}
                        onChange={(e) =>
                          handleSliderChange(item.id, Number(e.target.value))
                        }
                        className="ps-range-control"
                        aria-label={`${copy.beforeLabel} / ${copy.afterLabel} — ${item.title}`}
                      />
                    </>
                  ) : (
                    <div className="ps-side-by-side">
                      <div className="ps-side-col">
                        <span className="ps-side-label">{copy.beforeFull}</span>
                        <div className="media-frame ps-side-frame">
                          <MediaImage
                            src={item.originalImage}
                            alt={`${item.title} ${copy.beforeLabel}`}
                            fallbackTitle={`${item.title} ${copy.beforeLabel}`}
                          />
                        </div>
                        <span className="figure-caption">{item.originalCaption}</span>
                      </div>
                      <div className="ps-side-col">
                        <span className="ps-side-label">{copy.afterFull}</span>
                        <div className="media-frame ps-side-frame">
                          <MediaImage
                            src={item.editedImage}
                            alt={`${item.title} ${copy.afterLabel}`}
                            fallbackTitle={`${item.title} ${copy.afterLabel}`}
                          />
                        </div>
                        <span className="figure-caption">{item.editedCaption}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="ps-details-pane">
                  <span className="ps-plate-number tabular-nums">
                    {item.plateNumber} · {item.location}
                  </span>
                  <h3 className="ps-item-title">{item.title}</h3>
                  <p className="ps-technique-heading">{item.techniqueCategory}</p>
                  <p className="ps-summary">{item.techniqueSummary}</p>

                  <ul className="ps-workflow-list">
                    {item.workflowSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>

                  <p className="ps-psd-note">
                    {copy.plannedPsd} <code>{item.psdReference}</code> {copy.manualNote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
