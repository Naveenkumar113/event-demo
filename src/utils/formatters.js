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
  selectedItems,
  estimatedTotal,
  selectedDateLabel,
}) {
  const itemLines =
    selectedItems.length > 0
      ? selectedItems.map((item) => `• ${item.title}`).join('\n')
      : '• Custom Package Inquiry';

  const lines = [
    `Namaskaram ${BRAND_INFO.name}!`,
    `I would like a personalized wedding quote:`,
    ``,
    `📅 Preferred Date: ${selectedDateLabel || 'Flexible (Thai Season 2027)'}`,
    `🍽️ Session: ${sessionLabel}`,
    `👥 Guest Count: ${guestCount} guests`,
    ``,
    `Selected Services:`,
    itemLines,
    ``,
    `💰 Estimated Budget: ${formatINR(estimatedTotal)}`,
    ``,
    `Kindly share availability and a detailed menu proposal.`,
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encoded}`;
}
