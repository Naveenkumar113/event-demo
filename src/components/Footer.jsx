import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/packagesData';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="utsav-footer py-5 no-print">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-5">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="brand-emblem" aria-hidden="true">
                {lang === 'ta' ? 'உ' : 'U'}
              </span>
              <div>
                <div className="brand-title">{t.brand.name}</div>
                <div className="brand-subtitle">{t.brand.studioBadge}</div>
              </div>
            </div>
            <p className="small mb-3" style={{ color: 'var(--sandalwood-muted)', maxWidth: 420 }}>
              {t.brand.tagline}
            </p>
          </div>

          <div className="col-sm-6 col-lg-3">
            <h4 className="h6 fw-bold mb-3">{t.footer.citiesTitle}</h4>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              {t.footer.cities.map((city) => (
                <li key={city} className="d-flex align-items-center gap-2">
                  <MapPin size={14} style={{ color: 'var(--terracotta)' }} />
                  <span>{city}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-sm-6 col-lg-4">
            <h4 className="h6 fw-bold mb-3">{t.footer.conciergeTitle}</h4>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              <li>
                <a
                  href={`tel:+${BRAND_INFO.whatsappNumber}`}
                  className="text-decoration-none d-inline-flex align-items-center gap-2"
                  style={{ color: 'var(--espresso)' }}
                >
                  <Phone size={14} style={{ color: 'var(--terracotta)' }} />
                  <span>{BRAND_INFO.displayPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-decoration-none d-inline-flex align-items-center gap-2"
                  style={{ color: 'var(--espresso)' }}
                >
                  <Mail size={14} style={{ color: 'var(--terracotta)' }} />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none d-inline-flex align-items-center gap-2 fw-semibold"
                  style={{ color: '#1f7a43' }}
                >
                  <MessageCircle size={14} />
                  <span>{t.footer.whatsappCta}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4" style={{ borderColor: 'var(--border-warm)' }} />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small">
          <div style={{ color: 'var(--sandalwood-muted)' }}>
            © {new Date().getFullYear()} {t.brand.name}. {t.brand.copyright}
          </div>
          <div className="fw-semibold" style={{ color: 'var(--espresso)' }}>
            {t.brand.credit}
          </div>
        </div>
      </div>
    </footer>
  );
}
