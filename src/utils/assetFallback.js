const PALETTES = {
  'hero-wedding-moment.jpg': { title: 'South Indian Wedding Ceremony', bg1: '#FAF6F0', bg2: '#EED9B7', accent: '#C2593F', gold: '#E5A93B' },
  'tamilnadu-drinks.jpg': { title: 'Tamil Nadu Drinks & Filter Kaapi', bg1: '#FAF6F0', bg2: '#F2DCBE', accent: '#C2593F', gold: '#E5A93B' },
  'veg-banquet.jpg': { title: 'Traditional Banana Leaf Veg Feast', bg1: '#FAF6F0', bg2: '#DCE7D2', accent: '#3F7043', gold: '#E5A93B' },
  'nonveg-feast.jpg': { title: 'Royal Chettinad Non-Veg & Biryani', bg1: '#FAF6F0', bg2: '#EED1BE', accent: '#C2593F', gold: '#B8860B' },
  'buffet-spread.jpg': { title: 'Grand Mixed Wedding Buffet', bg1: '#FAF6F0', bg2: '#F4E0BE', accent: '#B8860B', gold: '#E5A93B' },
  'live-counter.jpg': { title: 'Live Dosa, Jalebi & Chaat Counters', bg1: '#FAF6F0', bg2: '#F5DFB8', accent: '#C2593F', gold: '#E5A93B' },
  'candid-photo.jpg': { title: 'Candid Wedding Photography', bg1: '#FAF6F0', bg2: '#EED4C0', accent: '#C2593F', gold: '#B8860B' },
  'prewedding-shoot.jpg': { title: 'Golden Hour Pre-Wedding Shoot', bg1: '#FAF6F0', bg2: '#F4DFBE', accent: '#C2593F', gold: '#E5A93B' },
  'drone-coverage.jpg': { title: 'Aerial Drone Wedding Coverage', bg1: '#FAF6F0', bg2: '#E9D9BA', accent: '#B8860B', gold: '#E5A93B' },
  'mandap-decor.jpg': { title: 'Marigold & Jasmine Mandap Decor', bg1: '#FAF6F0', bg2: '#F4DFC0', accent: '#B8860B', gold: '#E5A93B' },
};

export function getFallbackSvgDataUri(filename = 'hero-wedding-moment.jpg') {
  const key = Object.keys(PALETTES).find((k) => filename.includes(k)) || 'hero-wedding-moment.jpg';
  const p = PALETTES[key];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${p.bg1}"/>
        <stop offset="100%" stop-color="${p.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="900" fill="url(#bg)"/>
    <circle cx="600" cy="420" r="240" fill="none" stroke="${p.gold}" stroke-width="4" opacity="0.5"/>
    <circle cx="600" cy="420" r="180" fill="none" stroke="${p.accent}" stroke-width="3" opacity="0.45"/>
    <circle cx="600" cy="420" r="95" fill="${p.gold}" opacity="0.28"/>
    <text x="600" y="740" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#3D2B1F">${p.title}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function handleImageError(event, filename) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  img.src = getFallbackSvgDataUri(filename);
}
