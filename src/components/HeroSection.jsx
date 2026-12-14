import React from 'react';
import { CalendarDays, Calculator, Sparkles, Award, UtensilsCrossed } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/eventData';
import { handleImageError } from '../utils/assetFallback';

export default function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6 order-1">
            <span className="section-kicker mb-3">
              <Sparkles size={14} />
              South Indian Wedding Craftsmanship
            </span>

            <h1 className="hero-headline mb-3">
              Heirloom Feasts, Floral Mandaps &amp;{' '}
              <span className="hero-highlight">Timeless Celebrations</span>
            </h1>

            <p className="mb-4" style={{ color: 'var(--sandalwood-muted)', fontSize: '1.03rem' }}>
              From 24-course banana leaf Kalyana Virundhu and live saffron jalebi counters to
              marigold-jasmine mandap architecture and candid muhurtham stories—curated seamlessly
              under one roof by Naveen Designs.
            </p>

            <div className="d-flex flex-wrap gap-2 gap-sm-3 mb-4">
              <a
                href="#estimator"
                className="btn btn-terracotta d-inline-flex align-items-center gap-2"
              >
                <Calculator size={18} />
                <span>Estimate Menu &amp; Budget</span>
              </a>
              <a
                href="#availability"
                className="btn btn-brass-outline d-inline-flex align-items-center gap-2"
              >
                <CalendarDays size={18} />
                <span>Check 2027 Thai Dates</span>
              </a>
            </div>

            <div className="row g-2 pt-2">
              <div className="col-4">
                <div className="p-2 p-sm-3 rounded-3 bg-white border" style={{ borderColor: 'var(--border-warm)' }}>
                  <div className="fw-bold fs-5 font-display" style={{ color: 'var(--terracotta)' }}>
                    450+
                  </div>
                  <div className="small" style={{ color: 'var(--sandalwood-muted)', fontSize: '0.78rem' }}>
                    Weddings Hosted
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="p-2 p-sm-3 rounded-3 bg-white border" style={{ borderColor: 'var(--border-warm)' }}>
                  <div className="fw-bold fs-5 font-display" style={{ color: 'var(--antique-brass)' }}>
                    24+
                  </div>
                  <div className="small" style={{ color: 'var(--sandalwood-muted)', fontSize: '0.78rem' }}>
                    Leaf Virundhu Courses
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="p-2 p-sm-3 rounded-3 bg-white border" style={{ borderColor: 'var(--border-warm)' }}>
                  <div className="fw-bold fs-5 font-display" style={{ color: 'var(--terracotta)' }}>
                    4 Cities
                  </div>
                  <div className="small" style={{ color: 'var(--sandalwood-muted)', fontSize: '0.78rem' }}>
                    TN Heritage Venues
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 order-2">
            <div className="hero-visual-stack">
              <div className="hero-depth-backplate" aria-hidden="true" />
              <div className="hero-main-card">
                <img
                  src={MEDIA_ASSETS.hero}
                  alt="Grand South Indian wedding banquet and floral marigold mandapam"
                  className="hero-main-img"
                  onError={(e) => handleImageError(e, 'hero-feast-decor.jpg')}
                />
              </div>

              <div className="hero-floating-chip">
                <div className="d-flex align-items-start gap-2">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: 34,
                      height: 34,
                      backgroundColor: 'var(--marigold-soft)',
                      color: 'var(--antique-brass)',
                    }}
                  >
                    <UtensilsCrossed size={17} />
                  </div>
                  <div>
                    <div className="fw-bold small" style={{ color: 'var(--espresso)' }}>
                      Thai Season 2027 Bookings Open
                    </div>
                    <div className="small" style={{ color: 'var(--sandalwood-muted)', fontSize: '0.78rem' }}>
                      <Award size={12} className="me-1" style={{ color: 'var(--terracotta)' }} />
                      All-in Catering, Mandap Decor &amp; Photo Teams
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
