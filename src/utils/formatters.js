import { BRAND_INFO } from '../data/eventData';

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function buildWhatsAppQuoteUrl({
  guestCount,
  sessionLabel,
  selectedItemTitles,
  estimatedTotal,
  selectedDateLabel,
  whatsappStrings,
}) {
  const w = whatsappStrings;
  const itemLines =
    selectedItemTitles.length > 0
      ? selectedItemTitles.map((title) => `• ${title}`).join('\n')
      : `• ${w.customInquiry}`;

  const lines = [
    w.greeting,
    w.intro,
    '',
    `📅 ${w.preferredDate}: ${selectedDateLabel || w.flexibleDate}`,
    `🍽️ ${w.session}: ${sessionLabel}`,
    `👥 ${w.guestCount}: ${guestCount} ${w.guestsUnit}`,
    '',
    `${w.selectedServices}:`,
    itemLines,
    '',
    `💰 ${w.estimatedBudget}: ${formatINR(estimatedTotal)}`,
    '',
    w.closing,
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encoded}`;
}
