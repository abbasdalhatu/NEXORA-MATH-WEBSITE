import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="brand" aria-label="NEXORA-MATH Home">
          <img
            src="/nexora-logo.png"
            alt="NEXORA-MATH 1.4"
            className="brand__image brand__image--nav"
          />
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href="#downloads" className="btn btn--primary navbar__desktop-cta">
            <Download size={16} aria-hidden="true" />
            <span>Download</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
      >
        <nav className="mobile-drawer__links" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-drawer__link"
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#downloads"
          className="btn btn--primary mobile-drawer__cta"
          onClick={closeMenu}
        >
          <Download size={16} aria-hidden="true" />
          <span>Download NEXORA</span>
        </a>
      </div>
    </header>
  );
}
