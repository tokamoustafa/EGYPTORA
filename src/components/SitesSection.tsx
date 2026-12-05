import { ArrowRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ARCHAEOLOGICAL_SITES, ArchaeologicalSite } from '../data/egyptoraData';
import { ARCHAEOLOGICAL_SITES_AR, Language, UI_COPY } from '../data/egyptoraDataAr';
import { MediaImage } from './MediaImage';

type SiteFilter = 'all' | 'pyramids' | 'temples' | 'nubia';

interface SitesSectionProps {
  lang: Language;
}

export function SitesSection({ lang }: SitesSectionProps) {
  const [filter, setFilter] = useState<SiteFilter>('all');
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);

  const copy = UI_COPY[lang].sites;
  const dataset = lang === 'ar' ? ARCHAEOLOGICAL_SITES_AR : ARCHAEOLOGICAL_SITES;

  const visibleSites =
    filter === 'all' ? dataset : dataset.filter((site) => site.category === filter);

  const selectedSite: ArchaeologicalSite | null =
    selectedSiteId ? dataset.find((s) => s.id === selectedSiteId) ?? null : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSiteId(null);
      }
    };
    if (selectedSiteId) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedSiteId]);

  return (
    <section id="sites" className="section-dark" aria-labelledby="sites-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{copy.kicker}</span>
          <h2 id="sites-heading" className="section-title">
            {copy.heading}
          </h2>
          <p className="section-subtitle">{copy.subtitle}</p>
          <div className="gold-divider" aria-hidden="true">
            <span className="gold-divider-line" />
            <span className="gold-divider-diamond" />
            <span className="gold-divider-line" />
          </div>
        </div>

        <div className="filter-toolbar">
          <div
            className="filter-group"
            role="group"
            aria-label={lang === 'ar' ? 'تصفية المواقع الأثرية' : 'Filter archaeological sites'}
          >
            <button
              type="button"
              className={`filter-btn ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              {copy.filters.all}
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'pyramids' ? 'is-active' : ''}`}
              onClick={() => setFilter('pyramids')}
            >
              {copy.filters.pyramids}
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'temples' ? 'is-active' : ''}`}
              onClick={() => setFilter('temples')}
            >
              {copy.filters.temples}
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'nubia' ? 'is-active' : ''}`}
              onClick={() => setFilter('nubia')}
            >
              {copy.filters.nubia}
            </button>
          </div>

          <span className="filter-count tabular-nums">
            {copy.showingPrefix} {visibleSites.length} {copy.showingMiddle}{' '}
            {dataset.length} {copy.showingSuffix}
          </span>
        </div>

        <div className="sites-flex-grid">
          {visibleSites.map((site) => (
            <article key={site.id} className="site-card">
              <div className="media-frame site-card-media">
                <MediaImage
                  src={site.image}
                  alt={site.imageAlt}
                  fallbackTitle={site.name}
                />
              </div>

              <div className="site-card-body">
                <div className="site-meta-line tabular-nums">
                  {site.number} · {site.location}
                </div>
                <h3 className="site-card-title">{site.name}</h3>
                <p className="site-card-period">{site.period}</p>
                <p className="site-card-desc">{site.shortDescription}</p>

                <div className="site-card-footer">
                  <button
                    type="button"
                    className="btn btn-outline-gold btn-sm"
                    onClick={() => setSelectedSiteId(site.id)}
                  >
                    <span>{copy.exploreMore}</span>
                    <ArrowRight size={14} className="rtl-flip-icon" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedSite && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-modal-title"
          onClick={() => setSelectedSiteId(null)}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top-bar">
              <div>
                <p className="section-kicker tabular-nums">
                  {copy.modalSitePrefix} {selectedSite.number} · {selectedSite.location}
                </p>
                <h3 id="site-modal-title" className="site-card-title" style={{ marginTop: '4px' }}>
                  {selectedSite.name}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                aria-label={copy.closeLabel}
                onClick={() => setSelectedSiteId(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-content">
              <div className="media-frame" style={{ maxHeight: '360px' }}>
                <MediaImage
                  src={selectedSite.image}
                  alt={selectedSite.imageAlt}
                  className="modal-hero-img"
                  fallbackTitle={selectedSite.name}
                />
              </div>

              <p className="site-card-period">{selectedSite.period}</p>

              <p style={{ lineHeight: 1.75, color: 'var(--color-warm-ivory)' }}>
                {selectedSite.fullHistory}
              </p>

              <div
                style={{
                  padding: '16px 20px',
                  backgroundColor: 'var(--color-pharaoh-black)',
                  border: '1px solid var(--border-dark-hairline)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span className="section-kicker">{copy.modalArchHighlight}</span>
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-sandstone-beige)' }}>
                  {selectedSite.architecturalHighlight}
                </p>
              </div>

              <div
                style={{
                  padding: '14px 18px',
                  borderTop: '1px solid var(--border-dark-hairline)',
                  fontSize: '0.875rem',
                  color: 'var(--color-muted-text)',
                }}
              >
                <strong style={{ color: 'var(--color-royal-gold)', fontWeight: 500 }}>
                  {copy.modalScholarlyNote}{' '}
                </strong>
                {selectedSite.scholarlyNote}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
