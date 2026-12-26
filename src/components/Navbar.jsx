import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { personalInfo } from '../data';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore' },
  { id: 'contact', label: 'Contact' },
];

const MENU_SECTIONS = [
  { id: 'home', num: '01', label: 'Home', desc: 'Introduction & overview' },
  { id: 'experience', num: '02', label: 'Work Experience', desc: 'Arishti DEV & Education' },
  { id: 'projects', num: '03', label: 'Featured Projects', desc: 'Aegis, LedgerLink, OptiDoc' },
  { id: 'explore', num: '04', label: 'Tech Stack & Recognition', desc: 'Skills, Research & Achievements' },
  { id: 'contact', num: '05', label: 'Contact', desc: 'Get in touch' },
];

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar-inner">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="navbar-brand font-serif-display"
            aria-label="Home"
          >
            {personalInfo.monogram}
          </a>

          <nav className="navbar-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="menu-pill-btn"
              aria-label="Open navigation menu"
            >
              <Menu size={14} strokeWidth={1.8} />
              <span>Menu</span>
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <Motion.div
            key="menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="menu-overlay"
          >
            <Motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="menu-overlay-content"
            >
              <div className="menu-overlay-header">
                <span className="navbar-brand font-serif-display">
                  {personalInfo.monogram}
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="menu-close-btn"
                  aria-label="Close menu"
                >
                  <X size={18} />
                  <span>Close</span>
                </button>
              </div>

              <div className="menu-grid">
                <div className="menu-nav-list">
                  <span className="eyebrow-gold" style={{ marginBottom: 16, display: 'block' }}>
                    NAVIGATION
                  </span>
                  {MENU_SECTIONS.map((sec, idx) => (
                    <Motion.button
                      key={sec.id}
                      type="button"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * idx + 0.08 }}
                      onClick={() => scrollTo(sec.id)}
                      className="menu-nav-row"
                    >
                      <span className="menu-nav-num">{sec.num}</span>
                      <div className="menu-nav-text">
                        <span className="menu-nav-title font-serif-display">{sec.label}</span>
                        <span className="menu-nav-desc">{sec.desc}</span>
                      </div>
                      <ArrowUpRight size={18} className="menu-nav-arrow" />
                    </Motion.button>
                  ))}
                </div>

                <div className="menu-side-card luxury-card">
                  <div className="menu-profile-row">
                    <img
                      src={personalInfo.imageUrl}
                      alt={personalInfo.fullName}
                      className="menu-avatar"
                    />
                    <div>
                      <div className="menu-profile-name font-serif-display">
                        {personalInfo.fullName}
                      </div>
                      <div className="menu-profile-role">{personalInfo.eyebrow}</div>
                    </div>
                  </div>
                  <p className="menu-profile-bio">{personalInfo.aboutLong}</p>
                  <div className="menu-side-actions">
                    <a
                      href={personalInfo.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="gold-cta-sm"
                    >
                      <FileText size={15} />
                      <span>View Resume</span>
                    </a>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="outline-cta-sm"
                    >
                      <span>{personalInfo.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
