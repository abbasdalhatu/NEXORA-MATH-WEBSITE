import { FolderGit2 } from 'lucide-react';
import { RELEASES_CONFIG } from '../config/releases';
import { NAV_LINKS } from '../data/content';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="brand" aria-label="NEXORA-MATH back to top">
              <img
                src="/nexora-logo.png"
                alt="NEXORA-MATH 1.4"
                className="brand__image brand__image--footer"
              />
            </a>
            <span className="footer__version">Version {RELEASES_CONFIG.version}</span>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="footer__link">
                {link.label}
              </a>
            ))}

            {RELEASES_CONFIG.repositoryUrl && (
              <a
                href={RELEASES_CONFIG.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
              >
                <FolderGit2 size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </nav>
        </div>

        <div className="footer__bottom">
          <span>© {year} NEXORA-MATH. All rights reserved.</span>
          <span>Offline AI Mathematics Assistant · Independent Project</span>
        </div>
      </div>
    </footer>
  );
}
