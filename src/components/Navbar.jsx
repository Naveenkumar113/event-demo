import React, { useState } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { BRAND_INFO } from '../data/eventData';
import { useLanguage } from '../i18n/LanguageContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: '#estimator', label: t.nav.estimator },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#availability', label: t.nav.availability },
    { href: '#tracker', label: t.nav.tracker },
  ];

  return (
    <header className="utsav-navbar sticky-top no-print">
      <nav className="container py-2">
        <div className="d-flex align-items-center justify-content-between gap-2">
          <a href="#top" className="brand-mark min-w-0">
            <span className="brand-emblem" aria-hidden="true">
              {lang === 'ta' ? 'உ' : 'U'}
            </span>
            <div className="min-w-0">
              <div className="brand-title text-truncate">{t.brand.name}</div>
              <div className="brand-subtitle text-truncate">{t.brand.studioBadge}</div>
            </div>
          </a>

          <div className="d-none d-lg-flex align-items-center gap-1">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="nav-link nav-link-utsav">
                {item.label}
              </a>
            ))}
          </div>

          <div className="d-flex align-items-center gap-2 flex-shrink-0">
            {/* Sleek Segmented EN / தமிழ் Language Toggle */}
            <div
              className="lang-toggle-group"
              role="group"
              aria-label={t.nav.langSwitchAria}
            >
              <button
                type="button"
                className={`lang-toggle-btn ${lang === 'en' ? 'active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-toggle-btn ${lang === 'ta' ? 'active' : ''}`}
                aria-pressed={lang === 'ta'}
                onClick={() => setLang('ta')}
              >
                தமிழ்
              </button>
            </div>

            <a
              href={`tel:+${BRAND_INFO.whatsappNumber}`}
              className="btn btn-sm btn-terracotta d-none d-sm-inline-flex align-items-center gap-1 px-3 py-2"
            >
              <PhoneCall size={15} />
              <span>{BRAND_INFO.displayPhone}</span>
            </a>

            <button
              type="button"
              className="btn btn-sm btn-brass-outline d-lg-none px-2 py-2"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="d-lg-none pt-3 pb-2 border-top mt-2" style={{ borderColor: 'var(--border-warm)' }}>
            <div className="d-flex flex-column gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-link nav-link-utsav"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`tel:+${BRAND_INFO.whatsappNumber}`}
                className="btn btn-terracotta mt-2 d-inline-flex align-items-center justify-content-center gap-2"
                onClick={() => setOpen(false)}
              >
                <PhoneCall size={16} />
                <span>
                  {t.nav.callPrefix} {BRAND_INFO.displayPhone}
                </span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
