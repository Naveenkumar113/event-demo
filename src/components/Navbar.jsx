import React, { useState } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { BRAND_INFO } from '../data/eventData';

const NAV_LINKS = [
  { href: '#estimator', label: 'Budget Estimator' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#availability', label: '2027 Dates' },
  { href: '#tracker', label: 'Client Tracker' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="utsav-navbar sticky-top no-print">
      <nav className="container py-2">
        <div className="d-flex align-items-center justify-content-between gap-2">
          <a href="#top" className="brand-mark">
            <span className="brand-emblem" aria-hidden="true">
              U
            </span>
            <div>
              <div className="brand-title">{BRAND_INFO.name}</div>
              <div className="brand-subtitle">by {BRAND_INFO.studio}</div>
            </div>
          </a>

          <div className="d-none d-lg-flex align-items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link nav-link-utsav">
                {item.label}
              </a>
            ))}
          </div>

          <div className="d-flex align-items-center gap-2">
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
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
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
              {NAV_LINKS.map((item) => (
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
                <span>Call {BRAND_INFO.displayPhone}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
