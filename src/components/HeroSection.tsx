import { ArrowDown } from 'lucide-react';
import { Language, UI_COPY } from '../data/egyptoraDataAr';

interface HeroSectionProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ lang, onNavigate }: HeroSectionProps) {
  const copy = UI_COPY[lang].hero;

  return (
    <section
      id="home"
      className="hero-section"
      aria-label={lang === 'ar' ? 'الواجهة الرئيسية' : 'Hero Exhibition'}
    >
      <img
        src="/src/assets/images/giza_pyramids_hero_1796470678424.jpg"
        alt={
          lang === 'ar'
            ? 'أهرامات الجيزة العظيمة في الأفق الصحراوي عند الغروب'
            : 'The Great Pyramids of Giza silhouetted across the desert at golden hour'
        }
        className="hero-bg-image"
        referrerPolicy="no-referrer"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-kicker">{copy.kicker}</p>
          <h1 className="hero-headline">{copy.headline}</h1>
          <p className="hero-supporting">{copy.supporting}</p>
          <p className="hero-description">{copy.description}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => onNavigate('discover')}
            >
              {copy.ctaPrimary}
            </button>
            <button
              type="button"
              className="btn btn-outline-gold"
              onClick={() => onNavigate('civilization')}
            >
              {copy.ctaSecondary}
            </button>
          </div>
        </div>

        <aside
          className="hero-vertical-caption"
          aria-label={lang === 'ar' ? 'التأريخ والموقع' : 'Historical coordinates'}
        >
          <span className="hero-vertical-rule" aria-hidden="true" />
          <span className="hero-vertical-text tabular-nums">
            {copy.verticalCaption}
          </span>
        </aside>
      </div>

      <button
        type="button"
        className="hero-scroll-indicator"
        aria-label={copy.scrollLabel}
        onClick={() => onNavigate('discover')}
      >
        <span>{copy.scrollLabel}</span>
        <ArrowDown size={15} aria-hidden="true" />
      </button>
    </section>
  );
}
