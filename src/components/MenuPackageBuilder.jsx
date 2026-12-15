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
  PlusCircle,
  Sparkles,
  Trash2,
  Users,
  UtensilsCrossed,
  Camera,
} from 'lucide-react';
import {
  MEDIA_ASSETS,
  MENU_DISHES,
  READY_PACKAGES,
  QUICK_THAI_DATES,
  RESERVED_ISO_DATES,
  THAI_SEASON_MONTHS,
} from '../data/cateringData';
import { formatINR, formatDisplayDate, buildWhatsAppQuoteUrl } from '../utils/formatters';
import { handleImageError } from '../utils/assetFallback';
import { useLanguage } from '../i18n/LanguageContext';
import RevealBlock from './RevealBlock';

const TAB_KEYS = ['veg', 'nonveg', 'buffet', 'custom'];

export default function MenuPackageBuilder({ selectedIsoDate, onChangeIsoDate }) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('veg');
  const [guestCount, setGuestCount] = useState(450);

  // Checked individual dishes
  const [checkedDishIds, setCheckedDishIds] = useState(() =>
    MENU_DISHES.filter((d) => d.defaultChecked).map((d) => d.id)
  );

  // Custom added dishes
  const [customDishes, setCustomDishes] = useState([]);
  const [customDishName, setCustomDishName] = useState('');
  const [customDishNote, setCustomDishNote] = useState('');

  // Ready-to-pick packages + photography/decor add-ons
  const [selectedPkgIds, setSelectedPkgIds] = useState(() =>
    READY_PACKAGES.filter((p) => p.defaultSelected).map((p) => p.id)
  );
  const [daysByPkg, setDaysByPkg] = useState({
    'pkg-candid-photo': 1,
    'pkg-prewedding': 1,
    'pkg-drone': 1,
  });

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
      statusLabel: isReserved ? t.menuBuilder.statusReserved : t.menuBuilder.statusOpen,
    };
  }, [selectedIsoDate, lang, t]);

  const toggleDish = (id) => {
    setCheckedDishIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustomDish = (e) => {
    e.preventDefault();
    const trimmed = customDishName.trim();
    if (!trimmed) return;
    setCustomDishes((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name: trimmed,
        note: customDishNote.trim(),
      },
    ]);
    setCustomDishName('');
    setCustomDishNote('');
  };

  const removeCustomDish = (id) => {
    setCustomDishes((prev) => prev.filter((item) => item.id !== id));
  };

  const togglePackage = (pkg) => {
    setSelectedPkgIds((prev) => {
      const exists = prev.includes(pkg.id);
      if (exists) return prev.filter((item) => item !== pkg.id);
      return [...prev, pkg.id];
    });
  };

  const adjustPkgDays = (e, pkg, delta) => {
    e.stopPropagation();
    setDaysByPkg((prev) => {
      const cur = prev[pkg.id] || 1;
      const next = Math.min(pkg.maxDays || 4, Math.max(1, cur + delta));
      return { ...prev, [pkg.id]: next };
    });
  };

  const adjustGuests = (delta) => {
    setGuestCount((prev) => Math.min(2000, Math.max(100, prev + delta)));
  };

  const {
    packagesSubtotal,
    dishesSubtotal,
    grandTotal,
    selectedPackageSummaries,
    selectedDishObjects,
  } = useMemo(() => {
    let pkgSum = 0;
    const pkgSummaries = [];

    for (const pkg of READY_PACKAGES) {
      if (!selectedPkgIds.includes(pkg.id)) continue;
      let subtotal = pkg.rate;
      let meta = t.menuBuilder.flatSuffix;

      if (pkg.pricingType === 'per_guest') {
        subtotal = pkg.rate * guestCount;
        meta = `${guestCount} ${t.menuBuilder.guestsUnit}`;
      } else if (pkg.pricingType === 'per_day') {
        const days = daysByPkg[pkg.id] || 1;
        subtotal = pkg.rate * days;
        meta = `${days} ${days === 1 ? t.menuBuilder.daySingular : t.menuBuilder.dayPlural}`;
      }

      pkgSum += subtotal;
      pkgSummaries.push({
        id: pkg.id,
        title: t.menuBuilder.packages[pkg.id].title,
        meta,
        subtotal,
      });
    }

    const dishObjs = MENU_DISHES.filter((d) => checkedDishIds.includes(d.id)).map((d) => ({
      ...d,
      name: t.menuBuilder.dishes[d.id],
    }));
    const dishPerPlateTotal = dishObjs.reduce((acc, d) => acc + d.pricePerPlate, 0);
    const dishSum = dishPerPlateTotal * guestCount;

    return {
      packagesSubtotal: pkgSum,
      dishesSubtotal: dishSum,
      grandTotal: pkgSum + dishSum,
      selectedPackageSummaries: pkgSummaries,
      selectedDishObjects: dishObjs,
    };
  }, [selectedPkgIds, daysByPkg, guestCount, checkedDishIds, t]);

  const groupedTabSections = useMemo(() => {
    const dishesForView =
      activeTab === 'custom'
        ? MENU_DISHES
        : MENU_DISHES.filter((d) => d.tab === activeTab);

    const groups = {};
    for (const dish of dishesForView) {
      if (!groups[dish.section]) groups[dish.section] = [];
      groups[dish.section].push(dish);
    }
    return Object.entries(groups);
  }, [activeTab]);

  const feastPackages = useMemo(
    () => READY_PACKAGES.filter((p) => p.group === 'feast'),
    []
  );
  const eventAddons = useMemo(
    () => READY_PACKAGES.filter((p) => p.group === 'event_addon'),
    []
  );

  const whatsappHref = useMemo(
    () =>
      buildWhatsAppQuoteUrl({
        marriageDateLabel: dateStatus?.formatted,
        dateStatusLabel: dateStatus?.statusLabel,
        guestCount,
        selectedPackages: selectedPackageSummaries,
        selectedDishes: selectedDishObjects,
        customDishes,
        estimatedTotal: grandTotal,
        whatsappStrings: t.whatsapp,
      }),
    [
      dateStatus,
      guestCount,
      selectedPackageSummaries,
      selectedDishObjects,
      customDishes,
      grandTotal,
      t,
    ]
  );

  const renderPackageCard = (pkg, idx) => {
    const isSelected = selectedPkgIds.includes(pkg.id);
    const pkgText = t.menuBuilder.packages[pkg.id];
    const days = daysByPkg[pkg.id] || 1;
    const subtotal =
      pkg.pricingType === 'per_guest'
        ? pkg.rate * guestCount
        : pkg.pricingType === 'per_day'
          ? pkg.rate * days
          : pkg.rate;

    const rateLabel =
      pkg.pricingType === 'per_guest'
        ? `${formatINR(pkg.rate)} ${t.menuBuilder.perGuestSuffix}`
        : pkg.pricingType === 'per_day'
          ? `${formatINR(pkg.rate)} ${t.menuBuilder.perDaySuffix}`
          : `${formatINR(pkg.rate)} (${t.menuBuilder.flatSuffix})`;

    return (
      <div key={pkg.id} className="col-md-4">
        <RevealBlock delay={idx % 3} className="h-100">
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            className={`estimator-item-card ${isSelected ? 'selected' : ''}`}
            onClick={() => togglePackage(pkg)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                togglePackage(pkg);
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
                    <CheckCircle2 size={13} /> {t.menuBuilder.addedBtn}
                  </span>
                ) : (
                  <span className="d-inline-flex align-items-center gap-1">
                    <Circle size={13} /> {t.menuBuilder.addBtn}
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
                  <span className="small fw-semibold">{t.menuBuilder.daysLabel}</span>
                  <div className="d-flex align-items-center gap-2">
                    <button
                      type="button"
                      className="stepper-btn"
                      style={{ width: 26, height: 26 }}
                      aria-label="-"
                      disabled={days <= 1}
                      onClick={(e) => adjustPkgDays(e, pkg, -1)}
                    >
                      <Minus size={12} />
                    </button>
                    <span className="small fw-bold">{days}</span>
                    <button
                      type="button"
                      className="stepper-btn"
                      style={{ width: 26, height: 26 }}
                      aria-label="+"
                      disabled={days >= (pkg.maxDays || 4)}
                      onClick={(e) => adjustPkgDays(e, pkg, 1)}
                    >
                      <Plus size={12} />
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
    <section id="menu-packages" className="section-padding">
      <div className="container">
        <RevealBlock className="mb-4 pb-2">
          <span className="section-kicker mb-2">
            <Sparkles size={14} />
            {t.menuBuilder.kicker}
          </span>
          <h2 className="section-title mb-2">{t.menuBuilder.title}</h2>
          <p className="section-subtitle mb-0">{t.menuBuilder.subtitle}</p>
        </RevealBlock>

        {/* Marriage Date + Guest Count Bar */}
        <RevealBlock className="silk-card p-3 p-md-4 mb-4">
          <div className="row g-3 align-items-center">
            <div className="col-lg-6">
              <label
                htmlFor="marriage-date-input"
                className="fw-bold d-flex align-items-center gap-2 mb-2"
              >
                <Calendar size={18} style={{ color: 'var(--terracotta)' }} />
                <span>{t.menuBuilder.dateLabel}</span>
              </label>
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <input
                  id="marriage-date-input"
                  type="date"
                  min="2026-12-15"
                  max="2028-12-31"
                  value={selectedIsoDate || ''}
                  onChange={(e) => onChangeIsoDate(e.target.value || null)}
                  className="form-control fw-semibold"
                  style={{
                    maxWidth: 210,
                    borderColor: 'var(--antique-brass)',
                    backgroundColor: 'var(--ivory-cream)',
                    color: 'var(--espresso)',
                    borderRadius: 12,
                  }}
                />
                {dateStatus && (
                  <span
                    className="badge rounded-pill px-3 py-2 d-inline-flex align-items-center gap-1"
                    style={{
                      backgroundColor: dateStatus.isReserved ? '#faece8' : 'var(--leaf-soft)',
                      color: dateStatus.isReserved ? 'var(--terracotta)' : 'var(--leaf-green)',
                      border: `1px solid ${dateStatus.isReserved ? 'var(--terracotta)' : 'var(--leaf-green)'}`,
                    }}
                  >
                    {dateStatus.isReserved ? <AlertCircle size={14} /> : <CalendarCheck size={14} />}
                    {dateStatus.formatted} • {dateStatus.statusLabel}
                  </span>
                )}
              </div>
              <div className="d-flex flex-wrap gap-1">
                {QUICK_THAI_DATES.map((qd) => {
                  const isActive = selectedIsoDate === qd.iso;
                  const mMeta = t.calendar.months[qd.monthId];
                  return (
                    <button
                      key={qd.iso}
                      type="button"
                      onClick={() => onChangeIsoDate(qd.iso)}
                      className={`filter-tab-btn py-1 px-2 ${isActive ? 'active' : ''}`}
                      style={{ fontSize: '0.75rem' }}
                    >
                      {qd.day} {mMeta.short} 2027
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                <label htmlFor="guest-count-range" className="fw-bold d-flex align-items-center gap-2 mb-0">
                  <Users size={18} style={{ color: 'var(--terracotta)' }} />
                  {t.menuBuilder.guestLabel}
                </label>
                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label={t.menuBuilder.decreaseGuestsAria}
                    onClick={() => adjustGuests(-50)}
                    disabled={guestCount <= 100}
                  >
                    <Minus size={15} />
                  </button>
                  <span
                    className="px-3 py-1 rounded-pill fw-bold small"
                    style={{
                      backgroundColor: 'var(--marigold-soft)',
                      border: '1px solid rgba(184, 134, 11, 0.35)',
                    }}
                  >
                    {guestCount.toLocaleString('en-IN')} {t.menuBuilder.guestsUnit}
                  </span>
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label={t.menuBuilder.increaseGuestsAria}
                    onClick={() => adjustGuests(50)}
                    disabled={guestCount >= 2000}
                  >
                    <Plus size={15} />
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
            </div>
          </div>
        </RevealBlock>

        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            {/* 4 Category Tabs: Veg | Non-Veg | Buffet | Choose Your Choice */}
            <RevealBlock className="silk-card p-3 p-md-4 mb-4">
              <div className="d-flex flex-wrap gap-2 mb-4" role="tablist">
                {TAB_KEYS.map((tabKey) => {
                  const active = activeTab === tabKey;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`filter-tab-btn ${active ? 'active' : ''}`}
                      onClick={() => setActiveTab(tabKey)}
                    >
                      {t.menuBuilder.tabs[tabKey]}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Editorial Banner (Unique image on Veg & Buffet tabs) */}
              {activeTab === 'veg' && (
                <div
                  className="row g-3 align-items-center p-3 rounded-4 mb-4"
                  style={{ backgroundColor: 'var(--ivory-cream)', border: '1px solid var(--border-warm)' }}
                >
                  <div className="col-sm-4">
                    <img
                      src={MEDIA_ASSETS.drinks}
                      alt={t.menuBuilder.vegBannerTitle}
                      className="w-100 rounded-3"
                      style={{ aspectRatio: '4/3', objectFit: 'cover' }}
                      onError={(e) => handleImageError(e, 'tamilnadu-drinks.jpg')}
                    />
                  </div>
                  <div className="col-sm-8">
                    <h3 className="h5 fw-bold mb-1">{t.menuBuilder.vegBannerTitle}</h3>
                    <p className="small mb-0" style={{ color: 'var(--sandalwood-muted)' }}>
                      {t.menuBuilder.vegBannerDesc}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'nonveg' && (
                <div
                  className="p-3 rounded-4 mb-4"
                  style={{
                    backgroundColor: 'var(--marigold-soft)',
                    border: '1px solid var(--marigold)',
                  }}
                >
                  <h3 className="h5 fw-bold mb-1">{t.menuBuilder.nonvegBannerTitle}</h3>
                  <p className="small mb-0" style={{ color: 'var(--espresso)' }}>
                    {t.menuBuilder.nonvegBannerDesc}
                  </p>
                </div>
              )}

              {activeTab === 'buffet' && (
                <div
                  className="row g-3 align-items-center p-3 rounded-4 mb-4"
                  style={{ backgroundColor: 'var(--ivory-cream)', border: '1px solid var(--border-warm)' }}
                >
                  <div className="col-sm-4">
                    <img
                      src={MEDIA_ASSETS.liveCounter}
                      alt={t.menuBuilder.buffetBannerTitle}
                      className="w-100 rounded-3"
                      style={{ aspectRatio: '4/3', objectFit: 'cover' }}
                      onError={(e) => handleImageError(e, 'live-counter.jpg')}
                    />
                  </div>
                  <div className="col-sm-8">
                    <h3 className="h5 fw-bold mb-1">{t.menuBuilder.buffetBannerTitle}</h3>
                    <p className="small mb-0" style={{ color: 'var(--sandalwood-muted)' }}>
                      {t.menuBuilder.buffetBannerDesc}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'custom' && (
                <div
                  className="p-3 p-md-4 rounded-4 mb-4"
                  style={{ backgroundColor: 'var(--ivory-cream)', border: '1.5px dashed var(--antique-brass)' }}
                >
                  <h3 className="h5 fw-bold mb-1">{t.menuBuilder.customTabBannerTitle}</h3>
                  <p className="small mb-3" style={{ color: 'var(--sandalwood-muted)' }}>
                    {t.menuBuilder.customTabBannerDesc}
                  </p>

                  {/* Custom Dish Input + Add Button */}
                  <form onSubmit={handleAddCustomDish} className="row g-2 align-items-center mb-3">
                    <div className="col-md-5">
                      <input
                        type="text"
                        className="form-control"
                        placeholder={t.menuBuilder.customDishPlaceholder}
                        value={customDishName}
                        onChange={(e) => setCustomDishName(e.target.value)}
                        aria-label={t.menuBuilder.customInputTitle}
                        style={{ borderColor: 'var(--border-warm)', borderRadius: 12 }}
                      />
                    </div>
                    <div className="col-md-4">
                      <input
                        type="text"
                        className="form-control"
                        placeholder={t.menuBuilder.customNotePlaceholder}
                        value={customDishNote}
                        onChange={(e) => setCustomDishNote(e.target.value)}
                        style={{ borderColor: 'var(--border-warm)', borderRadius: 12 }}
                      />
                    </div>
                    <div className="col-md-3">
                      <button
                        type="submit"
                        className="btn btn-terracotta w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
                      >
                        <PlusCircle size={16} />
                        <span>{t.menuBuilder.addCustomBtn}</span>
                      </button>
                    </div>
                  </form>

                  <div className="small fw-bold mb-2">{t.menuBuilder.customListHeading}</div>
                  {customDishes.length === 0 ? (
                    <div className="small" style={{ color: 'var(--sandalwood-muted)' }}>
                      {t.menuBuilder.noCustomYet}
                    </div>
                  ) : (
                    <div className="d-flex flex-wrap gap-2">
                      {customDishes.map((item) => (
                        <span
                          key={item.id}
                          className="badge rounded-pill d-inline-flex align-items-center gap-2 px-3 py-2"
                          style={{
                            backgroundColor: 'var(--silk-white)',
                            color: 'var(--espresso)',
                            border: '1px solid var(--terracotta)',
                            fontSize: '0.82rem',
                          }}
                        >
                          <span>
                            {item.name}
                            {item.note ? ` (${item.note})` : ''}
                          </span>
                          <button
                            type="button"
                            className="btn btn-sm p-0 border-0 bg-transparent text-danger d-inline-flex"
                            aria-label={t.menuBuilder.removeCustomAria}
                            onClick={() => removeCustomDish(item.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Structured Dish Checkboxes by Sub-section */}
              <div className="d-flex flex-column gap-4">
                {groupedTabSections.map(([sectionKey, dishes]) => (
                  <div key={sectionKey}>
                    <h4
                      className="h6 fw-bold text-uppercase mb-2 pb-1 border-bottom"
                      style={{
                        color: 'var(--terracotta)',
                        borderColor: 'var(--border-warm)',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {t.menuBuilder.sections[sectionKey]}
                    </h4>
                    <div className="row g-2">
                      {dishes.map((dish) => {
                        const checked = checkedDishIds.includes(dish.id);
                        return (
                          <div key={dish.id} className="col-sm-6">
                            <label
                              className="d-flex align-items-start justify-content-between gap-2 p-2 rounded-3 h-100"
                              style={{
                                cursor: 'pointer',
                                backgroundColor: checked ? '#fff6ee' : 'var(--silk-white)',
                                border: `1.5px solid ${checked ? 'var(--terracotta)' : 'var(--border-warm)'}`,
                                transition: 'all 0.15s ease',
                              }}
                            >
                              <div className="d-flex align-items-start gap-2">
                                <input
                                  type="checkbox"
                                  className="form-check-input mt-1 flex-shrink-0"
                                  checked={checked}
                                  onChange={() => toggleDish(dish.id)}
                                  style={{ accentColor: 'var(--terracotta)' }}
                                />
                                <span className="small fw-semibold" style={{ color: 'var(--espresso)' }}>
                                  {t.menuBuilder.dishes[dish.id]}
                                </span>
                              </div>
                              <span
                                className="small fw-bold flex-shrink-0"
                                style={{ color: 'var(--antique-brass)', fontSize: '0.76rem' }}
                              >
                                {formatINR(dish.pricePerPlate)}
                              </span>
                            </label>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </RevealBlock>

            {/* Ready-to-Pick Feast Packages */}
            <div className="d-flex align-items-center gap-2 mb-3">
              <UtensilsCrossed size={18} style={{ color: 'var(--terracotta)' }} />
              <h3 className="h5 fw-bold mb-0">{t.menuBuilder.readyPackagesTitle}</h3>
            </div>
            <div className="row g-3 mb-4">
              {feastPackages.map((pkg, idx) => renderPackageCard(pkg, idx))}
            </div>

            {/* Wedding Photography & Mandap Add-ons */}
            <div className="d-flex align-items-center gap-2 mb-3 pt-2">
              <Camera size={18} style={{ color: 'var(--terracotta)' }} />
              <h3 className="h5 fw-bold mb-0">{t.menuBuilder.addonsTitle}</h3>
            </div>
            <div className="row g-3">
              {eventAddons.map((pkg, idx) => (
                <div key={pkg.id} className="col-md-6">
                  <RevealBlock delay={idx % 2} className="h-100">
                    {(() => {
                      const isSelected = selectedPkgIds.includes(pkg.id);
                      const pkgText = t.menuBuilder.packages[pkg.id];
                      const days = daysByPkg[pkg.id] || 1;
                      const subtotal = pkg.pricingType === 'per_day' ? pkg.rate * days : pkg.rate;
                      const rateLabel =
                        pkg.pricingType === 'per_day'
                          ? `${formatINR(pkg.rate)} ${t.menuBuilder.perDaySuffix}`
                          : `${formatINR(pkg.rate)} (${t.menuBuilder.flatSuffix})`;

                      return (
                        <div
                          role="button"
                          tabIndex={0}
                          aria-pressed={isSelected}
                          className={`estimator-item-card ${isSelected ? 'selected' : ''}`}
                          onClick={() => togglePackage(pkg)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              togglePackage(pkg);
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
                                  <CheckCircle2 size={13} /> {t.menuBuilder.addedBtn}
                                </span>
                              ) : (
                                <span className="d-inline-flex align-items-center gap-1">
                                  <Circle size={13} /> {t.menuBuilder.addBtn}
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
                                <span className="small fw-semibold">{t.menuBuilder.daysLabel}</span>
                                <div className="d-flex align-items-center gap-2">
                                  <button
                                    type="button"
                                    className="stepper-btn"
                                    style={{ width: 26, height: 26 }}
                                    aria-label="-"
                                    disabled={days <= 1}
                                    onClick={(e) => adjustPkgDays(e, pkg, -1)}
                                  >
                                    <Minus size={12} />
                                  </button>
                                  <span className="small fw-bold">{days}</span>
                                  <button
                                    type="button"
                                    className="stepper-btn"
                                    style={{ width: 26, height: 26 }}
                                    aria-label="+"
                                    disabled={days >= (pkg.maxDays || 4)}
                                    onClick={(e) => adjustPkgDays(e, pkg, 1)}
                                  >
                                    <Plus size={12} />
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
                      );
                    })()}
                  </RevealBlock>
                </div>
              ))}
            </div>
          </div>

          {/* Sticky Live Quote Sidebar */}
          <div className="col-lg-4">
            <RevealBlock className="silk-card p-4 position-sticky" style={{ top: '5.5rem' }}>
              <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
                <h3 className="h5 fw-bold mb-0">{t.menuBuilder.summaryTitle}</h3>
                <span
                  className="badge rounded-pill px-3 py-1 flex-shrink-0"
                  style={{ backgroundColor: 'var(--marigold-soft)', color: 'var(--antique-brass)' }}
                >
                  {selectedPackageSummaries.length + selectedDishObjects.length + customDishes.length}{' '}
                  {t.menuBuilder.selectedBadgeSuffix}
                </span>
              </div>

              <div
                className="p-3 rounded-3 mb-3"
                style={{ backgroundColor: 'var(--ivory-cream)', border: '1px solid var(--border-warm)' }}
              >
                <div className="small" style={{ color: 'var(--sandalwood-muted)' }}>
                  {t.menuBuilder.totalEstimateLabel}
                </div>
                <div className="display-6 fw-bold font-display my-1" style={{ color: 'var(--terracotta)' }}>
                  {formatINR(grandTotal)}
                </div>
                <div className="small fw-semibold" style={{ color: 'var(--espresso)' }}>
                  {dateStatus ? dateStatus.formatted : t.menuBuilder.dateNotSet} •{' '}
                  {guestCount.toLocaleString('en-IN')} {t.menuBuilder.guestsUnit}
                </div>
              </div>

              <div className="small mb-3">
                <div className="d-flex justify-content-between py-1 gap-2">
                  <span style={{ color: 'var(--sandalwood-muted)' }}>{t.menuBuilder.packagesSubtotalRow}</span>
                  <span className="fw-semibold">{formatINR(packagesSubtotal)}</span>
                </div>
                <div className="d-flex justify-content-between py-1 gap-2">
                  <span style={{ color: 'var(--sandalwood-muted)' }}>{t.menuBuilder.customMenuSubtotalRow}</span>
                  <span className="fw-semibold">{formatINR(dishesSubtotal)}</span>
                </div>
              </div>

              <hr style={{ borderColor: 'var(--border-warm)' }} />

              <div className="mb-3" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                {selectedPackageSummaries.length === 0 &&
                selectedDishObjects.length === 0 &&
                customDishes.length === 0 ? (
                  <div className="small text-muted">{t.menuBuilder.emptyQuoteHint}</div>
                ) : (
                  <div className="d-flex flex-column gap-3 small">
                    {selectedPackageSummaries.length > 0 && (
                      <div>
                        <div className="fw-bold mb-1" style={{ color: 'var(--terracotta)' }}>
                          {t.menuBuilder.selectedPackagesHeading}
                        </div>
                        <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
                          {selectedPackageSummaries.map((item) => (
                            <li key={item.id} className="d-flex justify-content-between gap-2">
                              <span>• {item.title}</span>
                              <span className="fw-semibold flex-shrink-0">{formatINR(item.subtotal)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedDishObjects.length > 0 && (
                      <div>
                        <div className="fw-bold mb-1" style={{ color: 'var(--antique-brass)' }}>
                          {t.menuBuilder.selectedDishesHeading} ({selectedDishObjects.length})
                        </div>
                        <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
                          {selectedDishObjects.map((d) => (
                            <li key={d.id} className="d-flex justify-content-between gap-2">
                              <span>• {d.name}</span>
                              <span className="fw-semibold flex-shrink-0">
                                {formatINR(d.pricePerPlate)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {customDishes.length > 0 && (
                      <div>
                        <div className="fw-bold mb-1" style={{ color: 'var(--leaf-green)' }}>
                          {t.menuBuilder.customRequestsHeading} ({customDishes.length})
                        </div>
                        <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
                          {customDishes.map((c) => (
                            <li key={c.id}>
                              • {c.name} {c.note ? `(${c.note})` : ''}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-100 d-inline-flex align-items-center justify-content-center gap-2"
              >
                <MessageCircle size={18} />
                <span>{t.menuBuilder.whatsappBtn}</span>
              </a>
              <div className="text-center small mt-2" style={{ color: 'var(--sandalwood-muted)', fontSize: '0.76rem' }}>
                {t.menuBuilder.whatsappHint}
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
