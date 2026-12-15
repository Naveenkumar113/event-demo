import { BRAND_INFO } from '../data/cateringData';

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatDisplayDate(isoDate, lang = 'en') {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(lang === 'ta' ? 'ta-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

export function buildWhatsAppQuoteUrl({
  marriageDateLabel,
  dateStatusLabel,
  guestCount,
  selectedPackages,
  selectedDishes,
  customDishes,
  estimatedTotal,
  whatsappStrings,
}) {
  const w = whatsappStrings;
  const packageLines =
    selectedPackages.length > 0
      ? selectedPackages.map((pkg) => `• ${pkg.title} (${pkg.meta}) — ${formatINR(pkg.subtotal)}`)
      : [];
  const dishLines =
    selectedDishes.length > 0
      ? selectedDishes.map((d) => `• ${d.name} (${formatINR(d.pricePerPlate)}/plate)`)
      : [];
  const customLines =
    customDishes.length > 0
      ? customDishes.map(
          (c) => `• ${c.name}${c.note ? ` — ${c.note}` : ''}`
        )
      : [];

  const lines = [
    w.greeting,
    w.intro,
    '',
    `📅 ${w.marriageDate}: ${marriageDateLabel || w.flexibleDate}${dateStatusLabel ? ` [${dateStatusLabel}]` : ''}`,
    `👥 ${w.guestCount}: ${guestCount} ${w.guestsUnit}`,
    '',
  ];

  if (packageLines.length > 0) {
    lines.push(`${w.selectedPackages}:`, ...packageLines, '');
  }
  if (dishLines.length > 0) {
    lines.push(`${w.selectedDishes} (${dishLines.length}):`, ...dishLines, '');
  }
  if (customLines.length > 0) {
    lines.push(`${w.customRequests}:`, ...customLines, '');
  }
  if (packageLines.length === 0 && dishLines.length === 0 && customLines.length === 0) {
    lines.push(`• ${w.customInquiry}`, '');
  }

  lines.push(`💰 ${w.estimatedTotal}: ${formatINR(estimatedTotal)}`, '', w.closing);

  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
