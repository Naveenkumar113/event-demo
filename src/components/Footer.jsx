import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/eventData';

export default function Footer() {
  return (
    <footer className="utsav-footer py-5 no-print">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-5">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="brand-emblem" aria-hidden="true">
                U
              </span>
              <div>
                <div className="brand-title">{BRAND_INFO.name}</div>
                <div className="brand-subtitle">by {BRAND_INFO.studio}</div>
              </div>
            </div>
            <p className="small mb-3" style={{ color: 'var(--sandalwood-muted)', maxWidth: 420 }}>
              Traditional South Indian wedding catering, floral mandap architecture, and candid
              editorial photography crafted with warmth and precision across Tamil Nadu.
            </p>
          </div>

          <div className="col-sm-6 col-lg-3">
            <h4 className="h6 fw-bold mb-3">Service Cities</h4>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              {BRAND_INFO.serviceCities.map((city) => (
                <li key={city} className="d-flex align-items-center gap-2">
                  <MapPin size={14} style={{ color: 'var(--terracotta)' }} />
                  <span>{city}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-sm-6 col-lg-4">
            <h4 className="h6 fw-bold mb-3">Direct Concierge</h4>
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
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4" style={{ borderColor: 'var(--border-warm)' }} />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small">
          <div style={{ color: 'var(--sandalwood-muted)' }}>
            © {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </div>
          <div className="fw-semibold" style={{ color: 'var(--espresso)' }}>
            Crafted by {BRAND_INFO.studio}
          </div>
        </div>
      </div>
    </footer>
  );
}
