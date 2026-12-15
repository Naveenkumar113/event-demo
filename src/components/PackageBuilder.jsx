import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CalendarCheck,
  AlertCircle,
  CheckCircle2,
  Circle,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
  Users,
  Camera,
  UtensilsCrossed,
} from 'lucide-react';
import {
  SESSIONS,
  WEDDING_PACKAGES,
  QUICK_THAI_DATES,
  RESERVED_ISO_DATES,
  THAI_SEASON_MONTHS,
} from '../data/packagesData';
import { formatINR, formatDisplayDate, buildWhatsAppQuoteUrl } from '../utils/formatters';
import { handleImageError } from '../utils/assetFallback';
import { useLanguage } from '../i18n/LanguageContext';
import RevealBlock from './RevealBlock';

export default function PackageBuilder({ selectedIsoDate, onChangeIsoDate }) {
  const { lang, t } = useLanguage();
  const [activeSessionId, setActiveSessionId] = useState('wedding-feast-lunch');
  const [guestCount, setGuestCount] = useState(450);

  const [selectedIds, setSelectedIds] = useState(() =>
    WEDDING_PACKAGES.filter((p) => p.defaultSelected).map((p) => p.id)
  );
  const [daysByPackage, setDaysByPackage] = useState(() => {
    const initial = {};
    for (const pkg of WEDDING_PACKAGES) {
      if (pkg.pricingType === 'per_day') {
        initial[pkg.id] = pkg.defaultDays || 1;
      }
    }
    return initial;
  });

  const activeSession = useMemo(
    () => SESSIONS.find((s) => s.id === activeSessionId) || SESSIONS[1],
    [activeSessionId]
  );

  const dateStatus = useMemo(() => {
    if (!selectedIsoDate) return null;
    const isReserved = RESERVED_ISO_DATES.includes(selectedIsoDate);
    const [year, month, dayStr] = selectedIsoDate.split('-');
    const monthId = `${year}-${month}`;
    const dayNum = Number(dayStr);
    const thaiMonth = THAI_SEASON_MONTHS.find((m) => m.id === monthId);
    const isAuspicious = thaiMonth ? thaiMonth.auspiciousDates.includes(dayNum) : false;

    return {
      isReserved,
      isAuspicious,
      formatted: formatDisplayDate(selectedIsoDate, lang),
      statusLabel: isReserved ? t.builder.statusReserved : t.builder.statusOpen,
    };
  }, [selectedIsoDate, lang, t]);

  const togglePackage = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const adjustPackageDays = (e, pkg, delta) => {
    e.stopPropagation();
    setDaysByPackage((prev) => {
      const current = prev[pkg.id] || 1;
      const next = Math.min(pkg.maxDays || 4, Math.max(1, current + delta));
      return { ...prev, [pkg.id]: next };
    });
  };

  const adjustGuests = (delta) => {
    setGuestCount((prev) => Math.min(2000, Math.max(100, prev + delta)));
  };

  const getPackageSubtotal = (pkg) => {
    if (pkg.pricingType === 'per_day') {
      const qty = daysByPackage[pkg.id] || 1;
      return pkg.rate * qty;
    }
    if (pkg.pricingType === 'per_guest') {
      return Math.round(pkg.rate * activeSession.baseMultiplier) * guestCount;
    }
    return pkg.rate;
  };

  const { photoSubtotal, cateringSubtotal, grandTotal, selectedSummaries } = useMemo(() => {
    let photoSum = 0;
    let cateringSum = 0;
    const summaries = [];

    for (const pkg of WEDDING_PACKAGES) {
      if (!selectedIds.includes(pkg.id)) continue;
      const subtotal = getPackageSubtotal(pkg);
      if (pkg.group === 'photography') photoSum += subtotal;
      else cateringSum += subtotal;

      let meta = t.builder.flatSuffix;
      if (pkg.pricingType === 'per_day') {
        const qty = daysByPackage[pkg.id] || 1;
        const unit =
          pkg.id === 'prewedding-shoot'
            ? qty === 1
              ? t.builder.sessionSingular
              : t.builder.sessionPlural
            : qty === 1
              ? t.builder.daySingular
              : t.builder.dayPlural;
        meta = `${qty} ${unit}`;
      } else if (pkg.pricingType === 'per_guest') {
        meta = `${guestCount} ${t.builder.guestsUnit}`;
      }

      summaries.push({
        id: pkg.id,
        title: t.builder.packages[pkg.id].title,
        meta,
        subtotal,
      });
    }

    return {
      photoSubtotal: photoSum,
      cateringSubtotal: cateringSum,
      grandTotal: photoSum + cateringSum,
      selectedSummaries: summaries,
    };
  }, [selectedIds, daysByPackage, guestCount, activeSession, t]);

  const photoPackages = useMemo(
    () => WEDDING_PACKAGES.filter((p) => p.group === 'photography'),
    []
  );
  const cateringPackages = useMemo(
    () => WEDDING_PACKAGES.filter((p) => p.group === 'catering_decor'),
    []
  );

  const whatsappHref = useMemo(() => {
    const sText = t.builder.sessions[activeSession.id];
    return buildWhatsAppQuoteUrl({
      marriageDateLabel: dateStatus?.formatted,
      dateStatusLabel: dateStatus?.statusLabel,
      sessionLabel: `${sText.label} (${sText.timing})`,
      guestCount,
      selectedPackages: selectedSummaries,
      estimatedTotal: grandTotal,
      whatsappStrings: t.whatsapp,
    });
  }, [dateStatus, activeSession, guestCount, selectedSummaries, grandTotal, t]);

  const renderPackageCard = (pkg, idx) => {
    const isSelected = selectedIds.includes(pkg.id);
    const pkgText = t.builder.packages[pkg.id];
    const qty = daysByPackage[pkg.id] || 1;
    const subtotal = getPackageSubtotal(pkg);
    const unitRate =
      pkg.pricingType === 'per_guest'
        ? Math.round(pkg.rate * activeSession.baseMultiplier)
        : pkg.rate;

    let rateLabel = `${formatINR(unitRate)} (${t.builder.flatSuffix})`;
    if (pkg.pricingType === 'per_day') {
      rateLabel = `${formatINR(unitRate)} ${
        pkg.id === 'prewedding-shoot' ? t.builder.perSessionSuffix : t.builder.perDaySuffix
      }`;
    } else if (pkg.pricingType === 'per_guest') {
      rateLabel = `${formatINR(unitRate)} ${t.builder.perGuestSuffix}`;
    }

    return (
      <div key={pkg.id} className="col-md-6">
        <RevealBlock delay={idx % 2}>
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            className={`estimator-item-card ${isSelected ? 'selected' : ''}`}
            onClick={() => togglePackage(pkg.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                togglePackage(pkg.id);
              }
            }}
          >
            <div className="position-relative">
              <img
                src={pkg.image}
                alt={pkgText.title}
                className="estimator-thumb"
                onError={(e) => handleImageError(e, pkg.image)}
              />
              <span
                className="position-absolute top-0 end-0 m-2 badge rounded-pill px-2 py-1"
                style={{
                  backgroundColor: isSelected ? 'var(--terracotta)' : 'rgba(255,255,255,0.94)',
                  color: isSelected ? '#fff' : 'var(--espresso)',
                  border: '1px solid var(--border-warm)',
                }}
              >
                {isSelected ? (
                  <span className="d-inline-flex align-items-center gap-1">
                    <CheckCircle2 size={13} /> {t.builder.removePackageBtn}
                  </span>
                ) : (
                  <span className="d-inline-flex align-items-center gap-1">
                    <Circle size={13} /> {t.builder.addPackageBtn}
                  </span>
                )}
              </span>
            </div>

            <div className="p-3 d-flex flex-column flex-grow-1">
              <h4 className="h6 fw-bold mb-1">{pkgText.title}</h4>
              <p className="small mb-3 flex-grow-1" style={{ color: 'var(--sandalwood-muted)' }}>
                {pkgText.description}
              </p>

              {pkg.pricingType === 'per_day' && (
                <div
                  className="d-flex align-items-center justify-content-between p-2 rounded-3 mb-2"
                  style={{ backgroundColor: 'var(--ivory-cream)', border: '1px solid var(--border-warm)' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="small fw-semibold" style={{ color: 'var(--espresso)' }}>
                    {pkg.id === 'prewedding-shoot' ? t.builder.sessionsLabel : t.builder.daysLabel}
                  </span>
                  <div className="d-flex align-items-center gap-2">
                    <button
                      type="button"
                      className="stepper-btn"
                      style={{ width: 28, height: 28 }}
                      aria-label="-"
                      disabled={qty <= 1}
                      onClick={(e) => adjustPackageDays(e, pkg, -1)}
                    >
                      <Minus size={13} />
                    </button>
                    <span className="small fw-bold" style={{ minWidth: 20, textAlign: 'center' }}>
                      {qty}
                    </span>
                    <button
                      type="button"
                      className="stepper-btn"
                      style={{ width: 28, height: 28 }}
                      aria-label="+"
                      disabled={qty >= (pkg.maxDays || 4)}
                      onClick={(e) => adjustPackageDays(e, pkg, 1)}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              )}

              <div
                className="d-flex justify-content-between align-items-center pt-2 border-top"
                style={{ borderColor: 'var(--border-warm)' }}
              >
                <span className="small fw-semibold" style={{ color: 'var(--antique-brass)' }}>
                  {rateLabel}
                </span>
                <span className="small fw-bold" style={{ color: 'var(--espresso)' }}>
                  {formatINR(subtotal)}
                </span>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    );
  };

  return (
    <section id="packages" className="section-padding">
      <div className="container">
        <RevealBlock className="mb-4 pb-2">
          <span className="section-kicker mb-2">
            <Sparkles size={14} />
            {t.builder.kicker}
          </span>
          <h2 className="section-title mb-2">{t.builder.title}</h2>
          <p className="section-subtitle mb-0">{t.builder.subtitle}</p>
        </RevealBlock>

        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            {/* Prominent Marriage / Event Date Picker + Quick 2027 Thai Season Pills */}
            <RevealBlock className="silk-card p-3 p-md-4 mb-4">
              <div className="row g-3 align-items-center mb-3">
                <div className="col-md-7">
                  <label
                    htmlFor="marriage-date-input"
                    className="fw-bold d-flex align-items-center gap-2 mb-1"
                  >
                    <Calendar size={18} style={{ color: 'var(--terracotta)' }} />
                    <span>{t.builder.datePickerLabel}</span>
                  </label>
                  <div className="small" style={{ color: 'var(--sandalwood-muted)' }}>
                    {t.builder.datePickerHelper}
                  </div>
                </div>
                <div className="col-md-5">
                  <input
                    id="marriage-date-input"
                    type="date"
                    min="2026-12-15"
                    max="2028-12-31"
                    value={selectedIsoDate || ''}
                    onChange={(e) => onChangeIsoDate(e.target.value || null)}
                    className="form-control fw-semibold"
                    style={{
                      borderColor: 'var(--antique-brass)',
                      backgroundColor: 'var(--ivory-cream)',
                      color: 'var(--espresso)',
                      borderRadius: 12,
                      padding: '0.6rem 0.85rem',
                    }}
                  />
                </div>
              </div>

              {/* Date Availability Status Badge */}
              <div
                className="p-3 rounded-3 mb-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
                style={{
                  backgroundColor: dateStatus
                    ? dateStatus.isReserved
                      ? '#faece8'
                      : 'var(--leaf-soft)'
                    : 'var(--ivory-cream)',
                  border: `1px solid ${
                    dateStatus
                      ? dateStatus.isReserved
                        ? 'var(--terracotta)'
                        : 'var(--leaf-green)'
                      : 'var(--border-warm)'
                  }`,
                }}
              >
                {dateStatus ? (
                  <>
                    <div className="d-flex align-items-center gap-2 fw-semibold small">
                      {dateStatus.isReserved ? (
                        <AlertCircle size={17} style={{ color: 'var(--terracotta)' }} />
                      ) : (
                        <CalendarCheck size={17} style={{ color: 'var(--leaf-green)' }} />
                      )}
                      <span>{dateStatus.formatted}</span>
                      {dateStatus.isAuspicious && (
                        <span
                          className="badge rounded-pill px-2 py-1"
                          style={{
                            backgroundColor: 'var(--marigold-soft)',
                            color: 'var(--antique-brass)',
                            border: '1px solid var(--marigold)',
                          }}
                        >
                          {t.builder.statusAuspiciousTag}
                        </span>
                      )}
                    </div>
                    <span
                      className="badge rounded-pill px-3 py-1"
                      style={{
                        backgroundColor: dateStatus.isReserved ? 'var(--terracotta)' : 'var(--leaf-green)',
                        color: '#fff',
                      }}
                    >
                      {dateStatus.statusLabel}
                    </span>
                  </>
                ) : (
                  <span className="small" style={{ color: 'var(--sandalwood-muted)' }}>
                    {t.builder.noDateSelected}
                  </span>
                )}
              </div>

              {/* Quick 2027 Thai Wedding Season Date Pills */}
              <div className="small fw-bold mb-2">{t.builder.quickDatesLabel}</div>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {QUICK_THAI_DATES.map((qd) => {
                  const isReserved = RESERVED_ISO_DATES.includes(qd.iso);
                  const isActive = selectedIsoDate === qd.iso;
                  const mMeta = t.calendar.months[qd.monthId];
                  return (
                    <button
                      key={qd.iso}
                      type="button"
                      onClick={() => onChangeIsoDate(qd.iso)}
                      className={`filter-tab-btn py-1 px-3 ${isActive ? 'active' : ''}`}
                      style={{ fontSize: '0.8rem' }}
                    >
                      <span>
                        {qd.day} {mMeta.short} 2027
                      </span>
                      <span className="ms-1 opacity-75">
                        ({isReserved ? t.calendar.bookedBadge : t.calendar.legendAvailable})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Session Switcher */}
              <div className="fw-bold mb-2">{t.builder.sessionHeading}</div>
              <div className="d-flex flex-wrap gap-2">
                {SESSIONS.map((session) => {
                  const isActive = session.id === activeSessionId;
                  const sText = t.builder.sessions[session.id];
                  return (
                    <button
                      key={session.id}
                      type="button"
                      className={`session-pill ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveSessionId(session.id)}
                      aria-pressed={isActive}
                    >
                      <div className="fw-bold small" style={{ color: 'var(--espresso)' }}>
                        {sText.label}
                      </div>
                      <div className="small fw-semibold" style={{ color: 'var(--terracotta)', fontSize: '0.76rem' }}>
                        {sText.timing}
                      </div>
                    </button>
                  );
                })}
              </div>
            </RevealBlock>

            {/* Photography, Pre-Wedding, Drone & Album Packages */}
            <div className="d-flex align-items-center gap-2 mb-3">
              <Camera size={18} style={{ color: 'var(--terracotta)' }} />
              <h3 className="h5 fw-bold mb-0">{t.builder.photoGroupTitle}</h3>
            </div>
            <div className="row g-3 mb-4">
              {photoPackages.map((pkg, idx) => renderPackageCard(pkg, idx))}
            </div>

            {/* Guest Count Stepper + Optional Catering & Decor Add-ons */}
            <div className="d-flex align-items-center gap-2 mb-3 pt-2">
              <UtensilsCrossed size={18} style={{ color: 'var(--terracotta)' }} />
              <h3 className="h5 fw-bold mb-0">{t.builder.cateringGroupTitle}</h3>
            </div>

            <RevealBlock className="silk-card p-3 p-md-4 mb-3">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2">
                <div>
                  <label htmlFor="guest-count-range" className="fw-bold d-flex align-items-center gap-2 mb-1">
                    <Users size={17} style={{ color: 'var(--terracotta)' }} />
                    {t.builder.guestHeading}
                  </label>
                  <div className="small" style={{ color: 'var(--sandalwood-muted)' }}>
                    {t.builder.guestHint}
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label={t.builder.decreaseGuestsAria}
                    onClick={() => adjustGuests(-50)}
                    disabled={guestCount <= 100}
                  >
                    <Minus size={16} />
                  </button>
                  <div
                    className="px-3 py-1 rounded-pill fw-bold text-center"
                    style={{
                      minWidth: 124,
                      backgroundColor: 'var(--marigold-soft)',
                      border: '1px solid rgba(184, 134, 11, 0.35)',
                    }}
                  >
                    {guestCount.toLocaleString('en-IN')} {t.builder.guestsUnit}
                  </div>
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label={t.builder.increaseGuestsAria}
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
              <div className="d-flex justify-content-between small" style={{ color: 'var(--sandalwood-muted)' }}>
                <span>100</span>
                <span>500</span>
                <span>1,000</span>
                <span>1,500</span>
                <span>2,000</span>
              </div>
            </RevealBlock>

            <div className="row g-3">
              {cateringPackages.map((pkg, idx) => renderPackageCard(pkg, idx))}
            </div>
          </div>

          {/* Sticky Live Package Summary & One-Click WhatsApp Quote */}
          <div className="col-lg-4">
            <RevealBlock className="silk-card p-4 position-sticky" style={{ top: '5.5rem' }}>
              <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
                <h3 className="h5 fw-bold mb-0">{t.builder.summaryTitle}</h3>
                <span
                  className="badge rounded-pill px-3 py-1 flex-shrink-0"
                  style={{ backgroundColor: 'var(--marigold-soft)', color: 'var(--antique-brass)' }}
                >
                  {selectedSummaries.length} {t.builder.selectedBadgeSuffix}
                </span>
              </div>

              <div
                className="p-3 rounded-3 mb-3"
                style={{ backgroundColor: 'var(--ivory-cream)', border: '1px solid var(--border-warm)' }}
              >
                <div className="small" style={{ color: 'var(--sandalwood-muted)' }}>
                  {t.builder.totalEstimateLabel}
                </div>
                <div className="display-6 fw-bold font-display my-1" style={{ color: 'var(--terracotta)' }}>
                  {formatINR(grandTotal)}
                </div>
                <div className="small fw-semibold" style={{ color: 'var(--espresso)' }}>
                  {dateStatus ? dateStatus.formatted : t.builder.dateNotSet}
                </div>
              </div>

              <div className="small mb-3">
                <div className="d-flex justify-content-between py-1 gap-2">
                  <span style={{ color: 'var(--sandalwood-muted)' }}>{t.builder.marriageDateRow}</span>
                  <span className="fw-semibold text-end">
                    {dateStatus ? dateStatus.formatted : t.builder.dateNotSet}
                  </span>
                </div>
                {dateStatus && (
                  <div className="d-flex justify-content-between py-1 gap-2">
                    <span style={{ color: 'var(--sandalwood-muted)' }}>{t.builder.dateStatusRow}</span>
                    <span
                      className="fw-semibold"
                      style={{ color: dateStatus.isReserved ? 'var(--terracotta)' : 'var(--leaf-green)' }}
                    >
                      {dateStatus.statusLabel}
                    </span>
                  </div>
                )}
                <div className="d-flex justify-content-between py-1 gap-2">
                  <span style={{ color: 'var(--sandalwood-muted)' }}>{t.builder.sessionRow}</span>
                  <span className="fw-semibold text-end">{t.builder.sessions[activeSession.id].label}</span>
                </div>
                <div className="d-flex justify-content-between py-1 gap-2">
                  <span style={{ color: 'var(--sandalwood-muted)' }}>{t.builder.photoSubtotalRow}</span>
                  <span className="fw-semibold">{formatINR(photoSubtotal)}</span>
                </div>
                <div className="d-flex justify-content-between py-1 gap-2">
                  <span style={{ color: 'var(--sandalwood-muted)' }}>{t.builder.cateringSubtotalRow}</span>
                  <span className="fw-semibold">{formatINR(cateringSubtotal)}</span>
                </div>
              </div>

              <hr style={{ borderColor: 'var(--border-warm)' }} />

              <div className="mb-3">
                <div className="small fw-bold mb-2">{t.builder.includedHeading}</div>
                {selectedSummaries.length === 0 ? (
                  <div className="small text-muted">{t.builder.emptySelectionHint}</div>
                ) : (
                  <ul className="list-unstyled small mb-0 d-flex flex-column gap-1">
                    {selectedSummaries.map((item) => (
                      <li key={item.id} className="d-flex justify-content-between align-items-start gap-2">
                        <span className="d-flex align-items-start gap-1">
                          <CheckCircle2
                            size={14}
                            className="mt-1 flex-shrink-0"
                            style={{ color: 'var(--leaf-green)' }}
                          />
                          <span>
                            {item.title}{' '}
                            <span className="opacity-75">({item.meta})</span>
                          </span>
                        </span>
                        <span className="fw-semibold flex-shrink-0">{formatINR(item.subtotal)}</span>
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
                <span>{t.builder.whatsappBtn}</span>
              </a>
              <div className="text-center small mt-2" style={{ color: 'var(--sandalwood-muted)', fontSize: '0.76rem' }}>
                {t.builder.whatsappHint}
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
