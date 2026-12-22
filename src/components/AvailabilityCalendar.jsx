import React, { useMemo, useState } from 'react';
import { CalendarDays, Star, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { THAI_SEASON_MONTHS, BRAND_INFO } from '../data/cateringData';
import { formatDisplayDate } from '../utils/formatters';
import { useLanguage } from '../i18n/LanguageContext';
import RevealBlock from './RevealBlock';

export default function AvailabilityCalendar({ selectedIsoDate, onSelectIsoDate }) {
  const { lang, t } = useLanguage();
  const [activeMonthIndex, setActiveMonthIndex] = useState(0);
  const currentMonth = THAI_SEASON_MONTHS[activeMonthIndex];
  const currentMonthLocale = t.calendar.months[currentMonth.id];

  const handleDayClick = (day) => {
    const isBooked = currentMonth.bookedDates.includes(day);
    if (isBooked) return;
    const paddedDay = String(day).padStart(2, '0');
    onSelectIsoDate(`${currentMonth.id}-${paddedDay}`);
  };

  const selectedMeta = useMemo(() => {
    if (!selectedIsoDate) return null;
    const [year, month, dayStr] = selectedIsoDate.split('-');
    const monthId = `${year}-${month}`;
    const day = Number(dayStr);
    const monthData = THAI_SEASON_MONTHS.find((m) => m.id === monthId);
    const isAuspicious = monthData ? monthData.auspiciousDates.includes(day) : false;
    const mLocale = t.calendar.months[monthId];
    return {
      isAuspicious,
      formatted: formatDisplayDate(selectedIsoDate, lang),
      short: mLocale ? `${day} ${mLocale.short} 2027` : selectedIsoDate,
    };
  }, [selectedIsoDate, lang, t]);

  const leadingBlanks = Array.from({ length: currentMonth.startDayOfWeek });
  const daysArray = Array.from({ length: currentMonth.daysInMonth }, (_, i) => i + 1);

  return (
    <section id="availability" className="section-padding below-fold-section">
      <div className="container">
        <RevealBlock className="mb-4">
          <span className="section-kicker mb-2">
            <CalendarDays size={14} />
            {t.calendar.kicker}
          </span>
          <h2 className="section-title mb-2">{t.calendar.title}</h2>
          <p className="section-subtitle mb-0">{t.calendar.subtitle}</p>
        </RevealBlock>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-8">
            <RevealBlock className="silk-card p-3 p-md-4 h-100">
              <div className="d-flex flex-wrap gap-2 mb-4">
                {THAI_SEASON_MONTHS.map((month, index) => {
                  const isActive = index === activeMonthIndex;
                  const mText = t.calendar.months[month.id];
                  return (
                    <button
                      key={month.id}
                      type="button"
                      className={`filter-tab-btn ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveMonthIndex(index)}
                      aria-pressed={isActive}
                    >
                      <span>{mText.name}</span>
                      <span className="ms-1 opacity-75 small">({mText.tamilMonth})</span>
                    </button>
                  );
                })}
              </div>

              <div className="calendar-grid mb-2">
                {t.calendar.weekdays.map((day) => (
                  <div key={day} className="calendar-weekday">
                    {day}
                  </div>
                ))}
              </div>

              <div className="calendar-grid">
                {leadingBlanks.map((_, idx) => (
                  <div key={`blank-${idx}`} aria-hidden="true" />
                ))}
                {daysArray.map((day) => {
                  const paddedDay = String(day).padStart(2, '0');
                  const dayIso = `${currentMonth.id}-${paddedDay}`;
                  const isBooked = currentMonth.bookedDates.includes(day);
                  const isAuspicious = currentMonth.auspiciousDates.includes(day);
                  const isSelected = selectedIsoDate === dayIso;

                  let statusClass = 'available';
                  if (isBooked) statusClass = 'booked';
                  else if (isAuspicious) statusClass = 'auspicious';

                  const statusLabel = isBooked
                    ? t.calendar.legendBooked
                    : isAuspicious
                      ? t.calendar.legendAuspicious
                      : t.calendar.legendAvailable;

                  return (
                    <button
                      key={day}
                      type="button"
                      disabled={isBooked}
                      onClick={() => handleDayClick(day)}
                      className={`calendar-day-btn ${statusClass} ${isSelected ? 'selected' : ''}`}
                      aria-label={`${day} ${currentMonthLocale.name} - ${statusLabel}`}
                    >
                      <span>{day}</span>
                      {!isBooked && isAuspicious && (
                        <span
                          className="calendar-dot"
                          style={{
                            backgroundColor: isSelected ? '#ffffff' : 'var(--marigold)',
                          }}
                          title={t.calendar.legendAuspicious}
                        />
                      )}
                      {isBooked && (
                        <span style={{ fontSize: '0.6rem', fontWeight: 600, lineHeight: 1.1 }}>
                          {t.calendar.bookedBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="d-flex flex-wrap gap-3 mt-4 pt-3 border-top small" style={{ borderColor: 'var(--border-warm)' }}>
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="d-inline-block rounded-1"
                    style={{ width: 16, height: 16, backgroundColor: '#fff8e6', border: '1.5px solid var(--marigold)' }}
                  />
                  <span>{t.calendar.legendAuspicious}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="d-inline-block rounded-1"
                    style={{ width: 16, height: 16, backgroundColor: '#ffffff', border: '1.5px solid var(--border-warm)' }}
                  />
                  <span>{t.calendar.legendAvailable}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="d-inline-block rounded-1"
                    style={{ width: 16, height: 16, backgroundColor: '#f3ece4', border: '1.5px solid #dfd2c3' }}
                  />
                  <span>{t.calendar.legendBooked}</span>
                </div>
              </div>
            </RevealBlock>
          </div>

          <div className="col-lg-4">
            <RevealBlock delay={1} className="silk-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <h3 className="h5 fw-bold mb-2">{t.calendar.sideTitle}</h3>
                {selectedMeta ? (
                  <div
                    className="p-3 rounded-3 mb-3"
                    style={{
                      backgroundColor: 'var(--marigold-soft)',
                      border: '1px solid var(--marigold)',
                    }}
                  >
                    <div className="d-flex align-items-center gap-2 fw-bold mb-1" style={{ color: 'var(--terracotta)' }}>
                      <CheckCircle2 size={18} className="flex-shrink-0" />
                      <span>{selectedMeta.formatted}</span>
                    </div>
                    <div className="small" style={{ color: 'var(--espresso)' }}>
                      {selectedMeta.isAuspicious ? t.calendar.auspiciousDesc : t.calendar.openDesc}
                    </div>
                  </div>
                ) : (
                  <div
                    className="p-3 rounded-3 mb-3"
                    style={{
                      backgroundColor: 'var(--ivory-cream)',
                      border: '1px dashed var(--antique-brass)',
                    }}
                  >
                    <div className="d-flex align-items-start gap-2 small" style={{ color: 'var(--sandalwood-muted)' }}>
                      <Info size={16} className="mt-1 flex-shrink-0" style={{ color: 'var(--antique-brass)' }} />
                      <span>{t.calendar.emptyHint}</span>
                    </div>
                  </div>
                )}

                <div className="small mb-3">
                  <div className="fw-bold mb-2 d-flex align-items-center gap-1">
                    <Star size={14} style={{ color: 'var(--marigold)' }} />
                    {currentMonthLocale.name} — {t.calendar.highlightsLabel}
                  </div>
                  <div className="d-flex flex-wrap gap-1">
                    {currentMonth.auspiciousDates.map((d) => {
                      const booked = currentMonth.bookedDates.includes(d);
                      return (
                        <button
                          key={d}
                          type="button"
                          disabled={booked}
                          onClick={() => handleDayClick(d)}
                          className="btn btn-sm rounded-pill px-2 py-1"
                          style={{
                            fontSize: '0.76rem',
                            backgroundColor: booked ? '#f3ece4' : 'var(--marigold-soft)',
                            border: '1px solid var(--border-warm)',
                            color: booked ? '#9b8c80' : 'var(--espresso)',
                            textDecoration: booked ? 'line-through' : 'none',
                          }}
                        >
                          {d} {currentMonthLocale.short}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-2 pt-3 border-top" style={{ borderColor: 'var(--border-warm)' }}>
                <a
                  href="#menu-packages"
                  className="btn btn-terracotta d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <span>
                    {t.calendar.buildQuotePrefix}{' '}
                    {selectedMeta ? selectedMeta.short : t.calendar.yourDateFallback}
                  </span>
                  <ArrowRight size={16} />
                </a>
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
                    t.calendar.whatsappHoldText(selectedMeta?.formatted)
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-brass-outline text-center"
                >
                  {t.calendar.holdDateBtn}
                </a>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
