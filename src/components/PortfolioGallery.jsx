import React, { useEffect, useMemo, useState } from 'react';
import { Camera, MapPin, Users, X, Maximize2 } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/cateringData';
import { useLanguage } from '../i18n/LanguageContext';
import RevealBlock from './RevealBlock';
import SmartImage from './SmartImage';

const CATEGORY_KEYS = ['all', 'veg', 'nonveg', 'buffet', 'photography', 'decor'];

export default function PortfolioGallery() {
  const { t } = useLanguage();
  const [activeCategoryKey, setActiveCategoryKey] = useState('all');
  const [modalItem, setModalItem] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategoryKey === 'all') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.categoryKey === activeCategoryKey);
  }, [activeCategoryKey]);

  useEffect(() => {
    if (!modalItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalItem]);

  return (
    <section id="portfolio" className="section-padding warm-surface below-fold-section">
      <div className="container">
        <RevealBlock className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <span className="section-kicker mb-2">
              <Camera size={14} />
              {t.portfolio.kicker}
            </span>
            <h2 className="section-title mb-2">{t.portfolio.title}</h2>
            <p className="section-subtitle mb-0">{t.portfolio.subtitle}</p>
          </div>
        </RevealBlock>

        <RevealBlock className="d-flex flex-wrap gap-2 mb-4">
          {CATEGORY_KEYS.map((key) => {
            const active = key === activeCategoryKey;
            return (
              <button
                key={key}
                type="button"
                className={`filter-tab-btn ${active ? 'active' : ''}`}
                onClick={() => setActiveCategoryKey(key)}
                aria-pressed={active}
              >
                {t.portfolio.categories[key]}
              </button>
            );
          })}
        </RevealBlock>

        <div className="row g-4">
          {filteredItems.map((item, idx) => {
            const itemText = t.portfolio.items[item.id];
            const categoryLabel = t.portfolio.categories[item.categoryKey];

            return (
              <div key={item.id} className="col-sm-6 col-lg-4">
                <RevealBlock delay={idx % 3} className="h-100">
                  <article
                    className="portfolio-card d-flex flex-column"
                    onClick={() => setModalItem(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setModalItem(item);
                      }
                    }}
                  >
                    <div className="position-relative overflow-hidden">
                      <SmartImage
                        assetKey={item.assetKey}
                        alt={itemText.title}
                        className="portfolio-img"
                        sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 380px"
                      />
                      <span
                        className="position-absolute top-0 start-0 m-2 badge rounded-pill px-3 py-1"
                        style={{
                          backgroundColor: 'rgba(255, 255, 255, 0.94)',
                          color: 'var(--terracotta)',
                          border: '1px solid var(--border-warm)',
                        }}
                      >
                        {categoryLabel}
                      </span>
                      <span
                        className="position-absolute bottom-0 end-0 m-2 rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: 32,
                          height: 32,
                          backgroundColor: 'rgba(42, 31, 26, 0.72)',
                          color: '#fff',
                        }}
                        aria-hidden="true"
                      >
                        <Maximize2 size={14} />
                      </span>
                    </div>

                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <h3 className="h6 fw-bold mb-2">{itemText.title}</h3>
                      <p className="small mb-3 flex-grow-1" style={{ color: 'var(--sandalwood-muted)' }}>
                        {itemText.description}
                      </p>
                      <div
                        className="d-flex justify-content-between align-items-center pt-2 border-top small"
                        style={{ borderColor: 'var(--border-warm)', color: 'var(--antique-brass)' }}
                      >
                        <span className="d-inline-flex align-items-center gap-1 fw-semibold">
                          <MapPin size={14} /> {itemText.location}
                        </span>
                        <span className="d-inline-flex align-items-center gap-1 fw-semibold">
                          <Users size={14} />{' '}
                          {item.guestCount <= 2
                            ? t.portfolio.coupleOnlyLabel
                            : `${item.guestCount} ${t.portfolio.guestsLabel}`}
                        </span>
                      </div>
                    </div>
                  </article>
                </RevealBlock>
              </div>
            );
          })}
        </div>
      </div>

      {modalItem && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{ backgroundColor: 'rgba(42, 31, 26, 0.76)', zIndex: 1060 }}
          onClick={() => setModalItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
        >
          <div
            className="silk-card overflow-hidden w-100"
            style={{ maxWidth: 760 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="position-relative">
              <SmartImage
                assetKey={modalItem.assetKey}
                alt={t.portfolio.items[modalItem.id].title}
                sizes="(max-width: 767px) 100vw, 760px"
                wrapperStyle={{ maxHeight: '62vh' }}
                style={{ maxHeight: '62vh' }}
                priority
                modal
              />
              <button
                type="button"
                className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3 d-flex align-items-center justify-content-center"
                style={{ width: 38, height: 38 }}
                aria-label={t.portfolio.closeModalAria}
                onClick={() => setModalItem(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                <span
                  className="badge rounded-pill px-3 py-1"
                  style={{ backgroundColor: 'var(--marigold-soft)', color: 'var(--antique-brass)' }}
                >
                  {t.portfolio.categories[modalItem.categoryKey]}
                </span>
                <span className="small fw-semibold" style={{ color: 'var(--sandalwood-muted)' }}>
                  {t.portfolio.items[modalItem.id].location} •{' '}
                  {modalItem.guestCount <= 2
                    ? t.portfolio.coupleOnlyLabel
                    : `${modalItem.guestCount} ${t.portfolio.guestsLabel}`}
                </span>
              </div>
              <h3 id="portfolio-modal-title" className="h4 fw-bold mb-2">
                {t.portfolio.items[modalItem.id].title}
              </h3>
              <p className="mb-0" style={{ color: 'var(--sandalwood-muted)' }}>
                {t.portfolio.items[modalItem.id].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
