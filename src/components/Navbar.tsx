import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Language, UI_COPY } from '../data/egyptoraDataAr';

interface NavbarProps {
  activeSection: string;
  lang: Language;
  onToggleLang: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({
  activeSection,
  lang,
  onToggleLang,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang];

  const navItems = [
    { id: 'home', label: copy.nav.home },
    { id: 'discover', label: copy.nav.discover },
    { id: 'sites', label: copy.nav.sites },
    { id: 'civilization', label: copy.nav.civilization },
    { id: 'gallery', label: copy.nav.gallery },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <a
          href="#home"
          className="brand-wordmark"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="12,3 22,20 2,20"
              stroke="#C6A15B"
              strokeWidth="1.5"
            />
            <circle cx="12" cy="12" r="2.2" fill="#D8B56D" />
          </svg>
          <span>{copy.brand}</span>
        </a>

        <nav aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="lang-toggle-btn"
            onClick={onToggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى اللغة العربية'}
          >
            <Globe size={14} style={{ marginInlineEnd: '6px' }} aria-hidden="true" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>
          <a
            href="#contact"
            className="btn btn-gold btn-sm"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
          >
            {copy.nav.contact}
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={
              mobileOpen
                ? lang === 'ar'
                  ? 'إغلاق القائمة'
                  : 'Close navigation menu'
                : lang === 'ar'
                  ? 'فتح القائمة'
                  : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(item.id);
            }}
          >
            <span>{item.label}</span>
          </a>
        ))}
        <a
          href="#photoshop"
          className={`mobile-nav-link ${activeSection === 'photoshop' ? 'is-active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('photoshop');
          }}
        >
          <span>{copy.nav.beforeAfter}</span>
        </a>
        <a
          href="#contact"
          className={`mobile-nav-link ${activeSection === 'contact' ? 'is-active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('contact');
          }}
        >
          <span>{copy.nav.contact}</span>
        </a>
      </div>
    </header>
  );
}
