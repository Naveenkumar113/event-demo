import { BRAND_INFO } from '../data/packagesData';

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
  sessionLabel,
  guestCount,
  selectedPackages,
  estimatedTotal,
  whatsappStrings,
}) {
  const w = whatsappStrings;
  const packageLines =
    selectedPackages.length > 0
      ? selectedPackages
          .map((pkg) => `• ${pkg.title} (${pkg.meta}) — ${formatINR(pkg.subtotal)}`)
          .join('\n')
      : `• ${w.customInquiry}`;

  const lines = [
    w.greeting,
    w.intro,
    '',
    `📅 ${w.marriageDate}: ${marriageDateLabel || w.flexibleDate}${dateStatusLabel ? ` [${dateStatusLabel}]` : ''}`,
    `🕰️ ${w.session}: ${sessionLabel}`,
    `👥 ${w.guestCount}: ${guestCount} ${w.guestsUnit}`,
    '',
    `${w.selectedPackages}:`,
    packageLines,
    '',
    `💰 ${w.estimatedTotal}: ${formatINR(estimatedTotal)}`,
    '',
    w.closing,
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encoded}`;
}
