import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '../data/egyptoraData';
import { GALLERY_ITEMS_AR, Language, UI_COPY } from '../data/egyptoraDataAr';
import { MediaImage } from './MediaImage';

type GalleryCategory = 'All' | GalleryItem['category'];

const CATEGORY_KEYS: GalleryCategory[] = [
  'All',
  'Pyramids',
  'Temples',
  'Statues',
  'Hieroglyphics',
  'Landscapes',
];

interface GallerySectionProps {
  lang: Language;
}

export function GallerySection({ lang }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const copy = UI_COPY[lang].gallery;
  const items =
    lang === 'ar'
      ? GALLERY_ITEMS_AR
      : GALLERY_ITEMS.map((item) => ({ ...item, categoryLabel: item.category }));

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="section-dark" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{copy.kicker}</span>
          <h2 id="gallery-heading" className="section-title">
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
            aria-label={lang === 'ar' ? 'تصفية المعرض' : 'Filter gallery by subject'}
          >
            {CATEGORY_KEYS.map((cat, idx) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
              >
                {copy.categories[idx]}
              </button>
            ))}
          </div>
          <span className="filter-count tabular-nums">
            {filteredItems.length} {copy.countSuffix}
          </span>
        </div>

        <div className="gallery-flex">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => setLightboxIndex(idx)}
              aria-label={item.title}
            >
              <div className="media-frame gallery-thumb">
                <MediaImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                />
              </div>
              <div className="gallery-caption-box">
                <span className="gallery-fig tabular-nums">
                  {item.figureNumber} · {item.categoryLabel} · {item.location}
                </span>
                <h3 className="gallery-title">{item.title}</h3>
                <p className="gallery-desc">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top-bar" style={{ padding: '0 0 12px 0' }}>
              <div>
                <p className="section-kicker tabular-nums">
                  {activeLightboxItem.figureNumber} · {activeLightboxItem.location}
                </p>
                <h3 className="gallery-title" style={{ marginTop: '4px', fontSize: '1.25rem' }}>
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                aria-label={copy.closeLightbox}
                onClick={() => setLightboxIndex(null)}
              >
                <X size={20} />
              </button>
            </div>

            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.imageAlt}
              className="lightbox-image"
              referrerPolicy="no-referrer"
            />

            <div className="lightbox-footer">
              <p style={{ fontSize: '0.9rem', color: 'var(--color-sandstone-beige)' }}>
                {activeLightboxItem.caption}
              </p>

              <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                <button
                  type="button"
                  className="modal-close-btn"
                  aria-label={copy.prevPlate}
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                >
                  <ChevronLeft size={18} className="rtl-flip-icon" />
                </button>
                <button
                  type="button"
                  className="modal-close-btn"
                  aria-label={copy.nextPlate}
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                >
                  <ChevronRight size={18} className="rtl-flip-icon" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
