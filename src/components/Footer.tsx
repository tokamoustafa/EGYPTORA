import { Language, UI_COPY } from '../data/egyptoraDataAr';

interface FooterProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const copy = UI_COPY[lang];
  const f = copy.footer;

  const handleJump = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-columns">
          <div className="footer-brand-col">
            <a href="#home" className="brand-wordmark" onClick={handleJump('home')}>
              <svg
                width="22"
                height="22"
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
            <p className="footer-description">{f.description}</p>
          </div>

          <div className="footer-nav-col">
            <h3 className="footer-heading">{f.colExhibition}</h3>
            <ul className="footer-list">
              <li>
                <a href="#home" onClick={handleJump('home')}>
                  {f.links.home}
                </a>
              </li>
              <li>
                <a href="#discover" onClick={handleJump('discover')}>
                  {f.links.discover}
                </a>
              </li>
              <li>
                <a href="#sites" onClick={handleJump('sites')}>
                  {f.links.sites}
                </a>
              </li>
              <li>
                <a href="#civilization" onClick={handleJump('civilization')}>
                  {f.links.periods}
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h3 className="footer-heading">{f.colArchives}</h3>
            <ul className="footer-list">
              <li>
                <a href="#architecture" onClick={handleJump('architecture')}>
                  {f.links.architecture}
                </a>
              </li>
              <li>
                <a href="#pharaohs" onClick={handleJump('pharaohs')}>
                  {f.links.pharaohs}
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={handleJump('gallery')}>
                  {f.links.gallery}
                </a>
              </li>
              <li>
                <a href="#photoshop" onClick={handleJump('photoshop')}>
                  {f.links.beforeAfter}
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-nav-col">
            <h3 className="footer-heading">{f.colConnect}</h3>
            <ul className="footer-list">
              <li>
                <a href="#contact" onClick={handleJump('contact')}>
                  {f.links.contactForm}
                </a>
              </li>
              <li>
                <a href="/pages/about.html" target="_self">
                  {f.links.aboutHtml}
                </a>
              </li>
              <li>
                <a href="/pages/archaeological-sites.html" target="_self">
                  {f.links.sitesHtml}
                </a>
              </li>
              <li>
                <a href="/pages/contact.html" target="_self">
                  {f.links.contactHtml}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {f.copyright}
          </span>
          <span>{f.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}
