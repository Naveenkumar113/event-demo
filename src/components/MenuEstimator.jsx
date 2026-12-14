import React, { useMemo, useState } from 'react';
import {
  Users,
  Minus,
  Plus,
  CheckCircle2,
  Circle,
  MessageCircle,
  CalendarCheck,
  Sparkles,
} from 'lucide-react';
import { SESSIONS, ESTIMATOR_ITEMS } from '../data/eventData';
import { formatINR, buildWhatsAppQuoteUrl } from '../utils/formatters';
import { handleImageError } from '../utils/assetFallback';
import RevealBlock from './RevealBlock';

export default function MenuEstimator({ selectedDate, onClearDate }) {
  const [guestCount, setGuestCount] = useState(450);
  const [activeSessionId, setActiveSessionId] = useState('wedding-feast-lunch');
  const [selectedItemIds, setSelectedItemIds] = useState(() =>
    ESTIMATOR_ITEMS.filter((i) => i.defaultSelected).map((i) => i.id)
  );

  const activeSession = useMemo(
    () => SESSIONS.find((s) => s.id === activeSessionId) || SESSIONS[1],
    [activeSessionId]
  );

  const toggleItem = (id) => {
    setSelectedItemIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const adjustGuests = (delta) => {
    setGuestCount((prev) => Math.min(2000, Math.max(100, prev + delta)));
  };

  const { selectedItems, perGuestTotal, flatPackageTotal, grandTotal, perPlateEffective } =
    useMemo(() => {
      const items = ESTIMATOR_ITEMS.filter((item) => selectedItemIds.includes(item.id));
      let variableSum = 0;
      let fixedSum = 0;

      for (const item of items) {
        if (item.pricingType === 'per_guest') {
          const adjustedRate = Math.round(item.rate * activeSession.baseMultiplier);
          variableSum += adjustedRate * guestCount;
        } else {
          fixedSum += item.rate;
        }
      }

      const total = variableSum + fixedSum;
      return {
        selectedItems: items,
        perGuestTotal: variableSum,
        flatPackageTotal: fixedSum,
        grandTotal: total,
        perPlateEffective: guestCount > 0 ? Math.round(total / guestCount) : 0,
      };
    }, [selectedItemIds, guestCount, activeSession]);

  const whatsappHref = useMemo(
    () =>
      buildWhatsAppQuoteUrl({
        guestCount,
        sessionLabel: `${activeSession.label} (${activeSession.timing})`,
        selectedItems,
        estimatedTotal: grandTotal,
        selectedDateLabel: selectedDate?.formattedLabel,
      }),
    [guestCount, activeSession, selectedItems, grandTotal, selectedDate]
  );

  return (
    <section id="estimator" className="section-padding">
      <div className="container">
        <RevealBlock className="mb-4 pb-2">
          <span className="section-kicker mb-2">
            <Sparkles size={14} />
            Interactive Menu &amp; Budget Estimator
          </span>
          <h2 className="section-title mb-2">Plan Your Feast &amp; Celebration Budget</h2>
          <p className="section-subtitle mb-0">
            Select your muhurtham session, adjust guest count, and customize catering, mandap decor,
            and photography packages for an instant Indian Rupee estimate.
          </p>
        </RevealBlock>

        {selectedDate && (
          <div
            className="alert d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4 rounded-4"
            style={{
              backgroundColor: 'var(--marigold-soft)',
              borderColor: 'var(--marigold)',
              color: 'var(--espresso)',
            }}
          >
            <div className="d-flex align-items-center gap-2">
              <CalendarCheck size={18} style={{ color: 'var(--terracotta)' }} />
              <span>
                <strong>Selected Date Included in Quote:</strong> {selectedDate.formattedLabel}
                {selectedDate.isAuspicious ? ' (Auspicious Muhurtham)' : ''}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline-dark rounded-pill px-3"
              onClick={onClearDate}
            >
              Change Date
            </button>
          </div>
        )}

        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            <RevealBlock className="silk-card p-3 p-md-4 mb-4">
              {/* Guest Count Slider & Stepper */}
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
                <div>
                  <label htmlFor="guest-count-range" className="fw-bold d-flex align-items-center gap-2 mb-1">
                    <Users size={18} style={{ color: 'var(--terracotta)' }} />
                    Expected Guest Count
                  </label>
                  <div className="small" style={{ color: 'var(--sandalwood-muted)' }}>
                    Slide or step between 100 and 2,000 guests
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Decrease guests by 50"
                    onClick={() => adjustGuests(-50)}
                    disabled={guestCount <= 100}
                  >
                    <Minus size={16} />
                  </button>
                  <div
                    className="px-3 py-1 rounded-pill fw-bold text-center"
                    style={{
                      minWidth: 118,
                      backgroundColor: 'var(--marigold-soft)',
                      border: '1px solid rgba(184, 134, 11, 0.35)',
                    }}
                  >
                    {guestCount.toLocaleString('en-IN')} Guests
                  </div>
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Increase guests by 50"
                    onClick={() => adjustGuests(50)}
                    disabled={guestCount >= 2000}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <input
                id="guest-count-range"
                type="range"
                className="form-range guest-range-slider mb-1"
                min={100}
                max={2000}
                step={25}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
              />
              <div className="d-flex justify-content-between small mb-4" style={{ color: 'var(--sandalwood-muted)' }}>
                <span>100</span>
                <span>500</span>
                <span>1,000</span>
                <span>1,500</span>
                <span>2,000</span>
              </div>

              {/* Session Switcher */}
              <div className="fw-bold mb-2">Choose Wedding Session</div>
              <div className="d-flex flex-wrap gap-2">
                {SESSIONS.map((session) => {
                  const isActive = session.id === activeSessionId;
                  return (
                    <button
                      key={session.id}
                      type="button"
                      className={`session-pill ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveSessionId(session.id)}
                      aria-pressed={isActive}
                    >
                      <div className="fw-bold small" style={{ color: 'var(--espresso)' }}>
                        {session.label}
                      </div>
                      <div className="small fw-semibold" style={{ color: 'var(--terracotta)', fontSize: '0.76rem' }}>
                        {session.timing}
                      </div>
                      <div className="small mt-1" style={{ color: 'var(--sandalwood-muted)', fontSize: '0.75rem' }}>
                        {session.tagline}
                      </div>
                    </button>
                  );
                })}
              </div>
            </RevealBlock>

            {/* Selectable Menu & Service Cards */}
            <div className="row g-3">
              {ESTIMATOR_ITEMS.map((item, idx) => {
                const isSelected = selectedItemIds.includes(item.id);
                const effectivePerGuest =
                  item.pricingType === 'per_guest'
                    ? Math.round(item.rate * activeSession.baseMultiplier)
                    : item.rate;

                return (
                  <div key={item.id} className="col-md-6">
                    <RevealBlock delay={idx % 3}>
                      <div
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSelected}
                        className={`estimator-item-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => toggleItem(item.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleItem(item.id);
                          }
                        }}
                      >
                        <div className="position-relative">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="estimator-thumb"
                            onError={(e) => handleImageError(e, item.image)}
                          />
                          <span
                            className="position-absolute top-0 end-0 m-2 badge rounded-pill px-2 py-1"
                            style={{
                              backgroundColor: isSelected ? 'var(--terracotta)' : 'rgba(255,255,255,0.92)',
                              color: isSelected ? '#fff' : 'var(--espresso)',
                              border: '1px solid var(--border-warm)',
                            }}
                          >
                            {isSelected ? (
                              <span className="d-inline-flex align-items-center gap-1">
                                <CheckCircle2 size={13} /> Added
                              </span>
                            ) : (
                              <span className="d-inline-flex align-items-center gap-1">
                                <Circle size={13} /> Add
                              </span>
                            )}
                          </span>
                        </div>

                        <div className="p-3 d-flex flex-column flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                            <h3 className="h6 fw-bold mb-0">{item.title}</h3>
                          </div>
                          <p className="small mb-3 flex-grow-1" style={{ color: 'var(--sandalwood-muted)' }}>
                            {item.description}
                          </p>
                          <div
                            className="d-flex justify-content-between align-items-center pt-2 border-top"
                            style={{ borderColor: 'var(--border-warm)' }}
                          >
                            <span className="small fw-semibold" style={{ color: 'var(--antique-brass)' }}>
                              {item.pricingType === 'per_guest'
                                ? `${formatINR(effectivePerGuest)} / guest`
                                : `${formatINR(effectivePerGuest)} flat`}
                            </span>
                            <span className="small fw-bold" style={{ color: 'var(--espresso)' }}>
                              {item.pricingType === 'per_guest'
                                ? formatINR(effectivePerGuest * guestCount)
                                : formatINR(effectivePerGuest)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </RevealBlock>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Summary Card */}
          <div className="col-lg-4">
            <RevealBlock className="silk-card p-4 position-sticky" style={{ top: '5.5rem' }}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="h5 fw-bold mb-0">Live Celebration Quote</h3>
                <span
                  className="badge rounded-pill px-3 py-1"
                  style={{ backgroundColor: 'var(--marigold-soft)', color: 'var(--antique-brass)' }}
                >
                  {selectedItems.length} selected
                </span>
              </div>

              <div
                className="p-3 rounded-3 mb-3"
                style={{ backgroundColor: 'var(--ivory-cream)', border: '1px solid var(--border-warm)' }}
              >
                <div className="small" style={{ color: 'var(--sandalwood-muted)' }}>
                  Estimated Total Investment
                </div>
                <div className="display-6 fw-bold font-display my-1" style={{ color: 'var(--terracotta)' }}>
                  {formatINR(grandTotal)}
                </div>
                <div className="small fw-semibold" style={{ color: 'var(--espresso)' }}>
                  Approx. {formatINR(perPlateEffective)} overall per guest ({guestCount} guests)
                </div>
              </div>

              <div className="small mb-3">
                <div className="d-flex justify-content-between py-1">
                  <span style={{ color: 'var(--sandalwood-muted)' }}>Session</span>
                  <span className="fw-semibold text-end">{activeSession.label}</span>
                </div>
                <div className="d-flex justify-content-between py-1">
                  <span style={{ color: 'var(--sandalwood-muted)' }}>Catering &amp; Counters</span>
                  <span className="fw-semibold">{formatINR(perGuestTotal)}</span>
                </div>
                <div className="d-flex justify-content-between py-1">
                  <span style={{ color: 'var(--sandalwood-muted)' }}>Decor &amp; Photo Packages</span>
                  <span className="fw-semibold">{formatINR(flatPackageTotal)}</span>
                </div>
                {selectedDate && (
                  <div className="d-flex justify-content-between py-1">
                    <span style={{ color: 'var(--sandalwood-muted)' }}>Preferred Date</span>
                    <span className="fw-semibold" style={{ color: 'var(--terracotta)' }}>
                      {selectedDate.shortLabel}
                    </span>
                  </div>
                )}
              </div>

              <hr style={{ borderColor: 'var(--border-warm)' }} />

              <div className="mb-3">
                <div className="small fw-bold mb-2">Included Selections</div>
                {selectedItems.length === 0 ? (
                  <div className="small text-muted">Select at least one service card to build your estimate.</div>
                ) : (
                  <ul className="list-unstyled small mb-0 d-flex flex-column gap-1">
                    {selectedItems.map((item) => (
                      <li key={item.id} className="d-flex align-items-center gap-2">
                        <CheckCircle2 size={14} style={{ color: 'var(--leaf-green)', flexShrink: 0 }} />
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-100 d-inline-flex align-items-center justify-content-center gap-2"
              >
                <MessageCircle size={18} />
                <span>Send Quote on WhatsApp</span>
              </a>
              <div className="text-center small mt-2" style={{ color: 'var(--sandalwood-muted)', fontSize: '0.76rem' }}>
                Pre-fills guest count, selected menu &amp; {formatINR(grandTotal)} estimate
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
