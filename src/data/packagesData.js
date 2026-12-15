export const BRAND_INFO = {
  name: 'UTSAV EVENTS & CATERING',
  studio: 'Naveen Designs',
  whatsappNumber: '919344896035',
  displayPhone: '+91 93448 96035',
  email: 'celebrations@utsavevents.in',
  upiId: 'naveendesigns.utsav@okicici',
  serviceCities: ['Chennai', 'Trichy', 'Thanjavur', 'Coimbatore'],
};

// 8 strictly unique visual assets — zero repetition across Hero, Package Builder, and Portfolio
export const MEDIA_ASSETS = {
  hero: '/assets/hero-wedding-moment.jpg',
  candid: '/assets/pkg-candid-photo.jpg',
  prewedding: '/assets/pkg-prewedding-shoot.jpg',
  drone: '/assets/pkg-drone-coverage.jpg',
  traditionalAlbum: '/assets/pkg-traditional-album.jpg',
  bananaFeast: '/assets/pkg-banana-feast.jpg',
  mandapDecor: '/assets/pkg-mandap-decor.jpg',
  liveCounters: '/assets/pkg-live-counters.jpg',
};

export const SESSIONS = [
  {
    id: 'muhurtham-morning',
    baseMultiplier: 0.85,
  },
  {
    id: 'wedding-feast-lunch',
    baseMultiplier: 1.0,
  },
  {
    id: 'reception-evening',
    baseMultiplier: 1.1,
  },
];

export const WEDDING_PACKAGES = [
  {
    id: 'candid-photography',
    group: 'photography',
    pricingType: 'per_day',
    rate: 45000,
    maxDays: 4,
    defaultDays: 1,
    defaultSelected: true,
    image: MEDIA_ASSETS.candid,
  },
  {
    id: 'prewedding-shoot',
    group: 'photography',
    pricingType: 'per_day',
    rate: 38000,
    maxDays: 3,
    defaultDays: 1,
    defaultSelected: false,
    image: MEDIA_ASSETS.prewedding,
  },
  {
    id: 'drone-coverage',
    group: 'photography',
    pricingType: 'per_day',
    rate: 24000,
    maxDays: 4,
    defaultDays: 1,
    defaultSelected: true,
    image: MEDIA_ASSETS.drone,
  },
  {
    id: 'traditional-album',
    group: 'photography',
    pricingType: 'per_day',
    rate: 32000,
    maxDays: 4,
    defaultDays: 1,
    defaultSelected: true,
    image: MEDIA_ASSETS.traditionalAlbum,
  },
  {
    id: 'banana-feast',
    group: 'catering_decor',
    pricingType: 'per_guest',
    rate: 650,
    defaultSelected: true,
    image: MEDIA_ASSETS.bananaFeast,
  },
  {
    id: 'mandap-decor',
    group: 'catering_decor',
    pricingType: 'flat',
    rate: 135000,
    defaultSelected: false,
    image: MEDIA_ASSETS.mandapDecor,
  },
  {
    id: 'live-counters',
    group: 'catering_decor',
    pricingType: 'per_guest',
    rate: 240,
    defaultSelected: false,
    image: MEDIA_ASSETS.liveCounters,
  },
];

// Each gallery card uses a strictly unique asset
export const PORTFOLIO_ITEMS = [
  {
    id: 'port-hero',
    categoryKey: 'photography',
    guestCount: 650,
    image: MEDIA_ASSETS.hero,
  },
  {
    id: 'port-candid',
    categoryKey: 'photography',
    guestCount: 500,
    image: MEDIA_ASSETS.candid,
  },
  {
    id: 'port-prewedding',
    categoryKey: 'prewedding',
    guestCount: 2,
    image: MEDIA_ASSETS.prewedding,
  },
  {
    id: 'port-drone',
    categoryKey: 'drone',
    guestCount: 850,
    image: MEDIA_ASSETS.drone,
  },
  {
    id: 'port-album',
    categoryKey: 'photography',
    guestCount: 600,
    image: MEDIA_ASSETS.traditionalAlbum,
  },
  {
    id: 'port-feast',
    categoryKey: 'catering_decor',
    guestCount: 900,
    image: MEDIA_ASSETS.bananaFeast,
  },
  {
    id: 'port-mandap',
    categoryKey: 'catering_decor',
    guestCount: 550,
    image: MEDIA_ASSETS.mandapDecor,
  },
  {
    id: 'port-counters',
    categoryKey: 'catering_decor',
    guestCount: 750,
    image: MEDIA_ASSETS.liveCounters,
  },
];

// Reserved dates for instant availability lookup (ISO YYYY-MM-DD)
export const RESERVED_ISO_DATES = [
  '2027-01-15',
  '2027-01-22',
  '2027-01-25',
  '2027-02-05',
  '2027-02-14',
  '2027-02-21',
  '2027-03-07',
  '2027-03-14',
];

export const QUICK_THAI_DATES = [
  { iso: '2027-01-18', monthId: '2027-01', day: 18, isAuspicious: true },
  { iso: '2027-01-22', monthId: '2027-01', day: 22, isAuspicious: true },
  { iso: '2027-01-29', monthId: '2027-01', day: 29, isAuspicious: true },
  { iso: '2027-02-11', monthId: '2027-02', day: 11, isAuspicious: true },
  { iso: '2027-02-14', monthId: '2027-02', day: 14, isAuspicious: true },
  { iso: '2027-02-26', monthId: '2027-02', day: 26, isAuspicious: true },
];

export const THAI_SEASON_MONTHS = [
  {
    id: '2027-01',
    daysInMonth: 31,
    startDayOfWeek: 5, // Friday
    auspiciousDates: [15, 17, 18, 22, 24, 25, 29, 31],
    bookedDates: [15, 22, 25],
  },
  {
    id: '2027-02',
    daysInMonth: 28,
    startDayOfWeek: 1, // Monday
    auspiciousDates: [1, 4, 5, 7, 11, 14, 18, 21, 22, 26],
    bookedDates: [5, 14, 21],
  },
  {
    id: '2027-03',
    daysInMonth: 31,
    startDayOfWeek: 1, // Monday
    auspiciousDates: [3, 5, 7, 10, 12, 14, 19, 21, 26, 28],
    bookedDates: [7, 14],
  },
];

export const CLIENT_PROJECTS = [
  {
    bookingId: 'UTSAV-2027-0118',
    guestCount: 650,
    currentStageIndex: 2,
    billing: {
      photographyTotal: 139000,
      cateringTotal: 422500,
      decorTotal: 135000,
      discount: 26500,
      paidAdvance: 250000,
    },
  },
  {
    bookingId: 'UTSAV-2027-0211',
    guestCount: 500,
    currentStageIndex: 1,
    billing: {
      photographyTotal: 101000,
      cateringTotal: 325000,
      decorTotal: 135000,
      discount: 16000,
      paidAdvance: 180000,
    },
  },
];
