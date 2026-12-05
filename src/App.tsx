import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PharaohsSection } from './components/PharaohsSection';
import { PhotoshopSection } from './components/PhotoshopSection';
import { SitesSection } from './components/SitesSection';
import { TimelineSection } from './components/TimelineSection';
import { Language } from './data/egyptoraDataAr';

const OBSERVED_SECTIONS = [
  'home',
  'discover',
  'sites',
  'civilization',
  'architecture',
  'pharaohs',
  'gallery',
  'photoshop',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'إيجيبتورا – استكشف الحضارة الخالدة'
        : 'EGYPTORA – Explore the Eternal Civilization';
  }, [lang]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === 'architecture' || id === 'pharaohs') {
              setActiveSection('civilization');
            } else {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div className="egyptora-app">
      <Navbar
        activeSection={activeSection}
        lang={lang}
        onToggleLang={toggleLanguage}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection lang={lang} onNavigate={handleNavigate} />
        <AboutSection lang={lang} />
        <SitesSection lang={lang} />
        <TimelineSection lang={lang} />
        <ArchitectureSection lang={lang} />
        <PharaohsSection lang={lang} />
        <GallerySection lang={lang} />
        <PhotoshopSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
