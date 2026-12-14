import React, { useState } from 'react';
import { CalendarDays, Star, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { THAI_SEASON_MONTHS, BRAND_INFO } from '../data/eventData';
import RevealBlock from './RevealBlock';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function AvailabilityCalendar({ selectedDate, onSelectDate }) {
  const [activeMonthIndex, setActiveMonthIndex] = useState(0);
  const currentMonth = THAI_SEASON_MONTHS[activeMonthIndex];

  const handleDayClick = (day) => {
    const isBooked = currentMonth.bookedDates.includes(day);
    if (isBooked) return;
    const isAuspicious = currentMonth.auspiciousDates.includes(day);
    const shortMonth = currentMonth.name.split(' ')[0].slice(0, 3);
    const formattedLabel = `${day} ${currentMonth.name} (${currentMonth.tamilMonth})`;
    onSelectDate({
      monthId: currentMonth.id,
      day,
      isAuspicious,
      formattedLabel,
      shortLabel: `${day} ${shortMonth} 2027`,
    });
  };

  const leadingBlanks = Array.from({ length: currentMonth.startDayOfWeek });
  const daysArray = Array.from({ length: currentMonth.daysInMonth }, (_, i) => i + 1);

  return (
    <section id="availability" className="section-padding">
      <div className="container">
        <RevealBlock className="mb-4">
          <span className="section-kicker mb-2">
            <CalendarDays size={14} />
            Thai Season 2027 Muhurtham Calendar
          </span>
          <h2 className="section-title mb-2">Check Wedding Date Availability (Jan – Mar 2027)</h2>
          <p className="section-subtitle mb-0">
            Click any Available or Auspicious Muhurtham date to pre-fill your quote and lock your
            family’s celebration slot.
          </p>
        </RevealBlock>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-8">
            <RevealBlock className="silk-card p-3 p-md-4 h-100">
              {/* Month Tabs */}
              <div className="d-flex flex-wrap gap-2 mb-4">
                {THAI_SEASON_MONTHS.map((month, index) => {
                  const isActive = index === activeMonthIndex;
                  return (
                    <button
                      key={month.id}
                      type="button"
                      className={`filter-tab-btn ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveMonthIndex(index)}
                      aria-pressed={isActive}
                    >
                      <span>{month.name}</span>
                      <span className="ms-1 opacity-75 small">({month.tamilMonth})</span>
                    </button>
                  );
                })}
              </div>

              {/* Weekday Headers */}
              <div className="calendar-grid mb-2">
                {WEEKDAYS.map((day) => (
                  <div key={day} className="calendar-weekday">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="calendar-grid">
                {leadingBlanks.map((_, idx) => (
                  <div key={`blank-${idx}`} aria-hidden="true" />
                ))}
                {daysArray.map((day) => {
                  const isBooked = currentMonth.bookedDates.includes(day);
                  const isAuspicious = currentMonth.auspiciousDates.includes(day);
                  const isSelected =
                    selectedDate?.monthId === currentMonth.id && selectedDate?.day === day;

                  let statusClass = 'available';
                  if (isBooked) statusClass = 'booked';
                  else if (isAuspicious) statusClass = 'auspicious';

                  return (
                    <button
                      key={day}
                      type="button"
                      disabled={isBooked}
                      onClick={() => handleDayClick(day)}
                      className={`calendar-day-btn ${statusClass} ${isSelected ? 'selected' : ''}`}
                      aria-label={`${day} ${currentMonth.name} - ${
                        isBooked ? 'Booked' : isAuspicious ? 'Auspicious and Available' : 'Available'
                      }`}
                    >
                      <span>{day}</span>
                      {!isBooked && isAuspicious && (
                        <span
                          className="calendar-dot"
                          style={{
                            backgroundColor: isSelected ? '#ffffff' : 'var(--marigold)',
                          }}
                          title="Auspicious Muhurtham"
                        />
                      )}
                      {isBooked && (
                        <span style={{ fontSize: '0.62rem', fontWeight: 600 }}>Booked</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="d-flex flex-wrap gap-3 mt-4 pt-3 border-top small" style={{ borderColor: 'var(--border-warm)' }}>
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="d-inline-block rounded-1"
                    style={{ width: 16, height: 16, backgroundColor: '#fff8e6', border: '1.5px solid var(--marigold)' }}
                  />
                  <span>Auspicious Muhurtham</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="d-inline-block rounded-1"
                    style={{ width: 16, height: 16, backgroundColor: '#ffffff', border: '1.5px solid var(--border-warm)' }}
                  />
                  <span>Available</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="d-inline-block rounded-1"
                    style={{ width: 16, height: 16, backgroundColor: '#f3ece4', border: '1.5px solid #dfd2c3' }}
                  />
                  <span>Already Booked</span>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Pre-filled Booking / Quote Details Side Panel */}
          <div className="col-lg-4">
            <RevealBlock delay={1} className="silk-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <h3 className="h5 fw-bold mb-2">Selected Date Summary</h3>
                {selectedDate ? (
                  <div
                    className="p-3 rounded-3 mb-3"
                    style={{
                      backgroundColor: 'var(--marigold-soft)',
                      border: '1px solid var(--marigold)',
                    }}
                  >
                    <div className="d-flex align-items-center gap-2 fw-bold mb-1" style={{ color: 'var(--terracotta)' }}>
                      <CheckCircle2 size={18} />
                      <span>{selectedDate.formattedLabel}</span>
                    </div>
                    <div className="small" style={{ color: 'var(--espresso)' }}>
                      {selectedDate.isAuspicious
                        ? 'Subha Muhurtham date — high demand slot! Kitchen & floral crew currently open.'
                        : 'Open celebration date — full catering, mandap decor & photo team available.'}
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
                      <span>
                        Tap any open date in the calendar to attach it directly to your budget quote
                        and inquiry form.
                      </span>
                    </div>
                  </div>
                )}

                <div className="small mb-3">
                  <div className="fw-bold mb-2 d-flex align-items-center gap-1">
                    <Star size={14} style={{ color: 'var(--marigold)' }} />
                    {currentMonth.name} Muhurtham Highlights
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
                          {d} {currentMonth.name.split(' ')[0].slice(0, 3)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column gap-2 pt-3 border-top" style={{ borderColor: 'var(--border-warm)' }}>
                <a
                  href="#estimator"
                  className="btn btn-terracotta d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <span>Build Quote for {selectedDate ? selectedDate.shortLabel : 'Your Date'}</span>
                  <ArrowRight size={16} />
                </a>
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Namaskaram! Checking booking availability for ${
                      selectedDate ? selectedDate.formattedLabel : 'Thai Season 2027'
                    }.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-brass-outline text-center"
                >
                  Hold Date via WhatsApp
                </a>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
