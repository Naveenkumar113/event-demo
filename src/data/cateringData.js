export const BRAND_INFO = {
  name: 'NK EVENTS & CATERING',
  studio: 'Naveen Designs',
  whatsappNumber: '919344896035',
  displayPhone: '+91 93448 96035',
  email: 'celebrations@nkevents.in',
  upiId: 'naveendesigns.nk@okicici',
  serviceCities: ['Chennai', 'Trichy', 'Thanjavur', 'Coimbatore'],
};

// 10 strictly unique visual assets — zero repetition across Hero, Menu, Packages, and Gallery
export const MEDIA_ASSETS = {
  hero: '/assets/hero-wedding-moment.jpg',
  drinks: '/assets/tamilnadu-drinks.jpg',
  vegBanquet: '/assets/veg-banquet.jpg',
  nonVegFeast: '/assets/nonveg-feast.jpg',
  buffetSpread: '/assets/buffet-spread.jpg',
  liveCounter: '/assets/live-counter.jpg',
  candidPhoto: '/assets/candid-photo.jpg',
  preweddingShoot: '/assets/prewedding-shoot.jpg',
  droneCoverage: '/assets/drone-coverage.jpg',
  mandapDecor: '/assets/mandap-decor.jpg',
};

// Dish catalog grouped by tab ("veg", "nonveg", "buffet") and sub-sections
export const MENU_DISHES = [
  // VEG - Tamil Nadu Drinks
  { id: 'elaneer-payasam', tab: 'veg', section: 'drinks', pricePerPlate: 55, defaultChecked: true },
  { id: 'nannari-sarbath', tab: 'veg', section: 'drinks', pricePerPlate: 35, defaultChecked: true },
  { id: 'rose-milk', tab: 'veg', section: 'drinks', pricePerPlate: 40, defaultChecked: false },
  { id: 'badam-milk', tab: 'veg', section: 'drinks', pricePerPlate: 50, defaultChecked: false },
  { id: 'filter-coffee', tab: 'veg', section: 'drinks', pricePerPlate: 35, defaultChecked: true },
  { id: 'sukku-malli-kaapi', tab: 'veg', section: 'drinks', pricePerPlate: 30, defaultChecked: false },

  // VEG - Starters & Soups
  { id: 'vazhaipoo-vadai', tab: 'veg', section: 'starters', pricePerPlate: 40, defaultChecked: true },
  { id: 'paneer-65', tab: 'veg', section: 'starters', pricePerPlate: 70, defaultChecked: false },
  { id: 'gobi-65', tab: 'veg', section: 'starters', pricePerPlate: 55, defaultChecked: false },
  { id: 'mushroom-pepper-fry', tab: 'veg', section: 'starters', pricePerPlate: 65, defaultChecked: false },
  { id: 'mulligatawny-soup', tab: 'veg', section: 'starters', pricePerPlate: 45, defaultChecked: false },
  { id: 'tomato-soup', tab: 'veg', section: 'starters', pricePerPlate: 40, defaultChecked: false },

  // VEG - Main Course & Sides
  { id: 'banana-leaf-meals', tab: 'veg', section: 'mains', pricePerPlate: 280, defaultChecked: true },
  { id: 'veg-biryani-ghee-rice', tab: 'veg', section: 'mains', pricePerPlate: 110, defaultChecked: false },
  { id: 'parotta-chapati', tab: 'veg', section: 'mains', pricePerPlate: 55, defaultChecked: false },
  { id: 'paneer-butter-masala', tab: 'veg', section: 'mains', pricePerPlate: 85, defaultChecked: false },
  { id: 'mixed-veg-curry', tab: 'veg', section: 'mains', pricePerPlate: 65, defaultChecked: false },

  // VEG - Sweets & Desserts
  { id: 'tirunelveli-halwa', tab: 'veg', section: 'sweets', pricePerPlate: 65, defaultChecked: true },
  { id: 'payasam', tab: 'veg', section: 'sweets', pricePerPlate: 45, defaultChecked: true },
  { id: 'gulab-jamun', tab: 'veg', section: 'sweets', pricePerPlate: 45, defaultChecked: false },
  { id: 'ice-cream', tab: 'veg', section: 'sweets', pricePerPlate: 40, defaultChecked: false },

  // NON-VEG - Starters
  { id: 'chicken-65', tab: 'nonveg', section: 'nv_starters', pricePerPlate: 110, defaultChecked: false },
  { id: 'pepper-chicken-dry', tab: 'nonveg', section: 'nv_starters', pricePerPlate: 120, defaultChecked: false },
  { id: 'mutton-chukka', tab: 'nonveg', section: 'nv_starters', pricePerPlate: 175, defaultChecked: false },
  { id: 'vanjaram-fish-fry', tab: 'nonveg', section: 'nv_starters', pricePerPlate: 165, defaultChecked: false },

  // NON-VEG - Main Course & Gravies
  { id: 'mutton-dum-biryani', tab: 'nonveg', section: 'nv_mains', pricePerPlate: 240, defaultChecked: false },
  { id: 'chicken-biryani', tab: 'nonveg', section: 'nv_mains', pricePerPlate: 170, defaultChecked: false },
  { id: 'chettinad-chicken-gravy', tab: 'nonveg', section: 'nv_mains', pricePerPlate: 115, defaultChecked: false },
  { id: 'mutton-masala', tab: 'nonveg', section: 'nv_mains', pricePerPlate: 165, defaultChecked: false },
  { id: 'egg-roast', tab: 'nonveg', section: 'nv_mains', pricePerPlate: 55, defaultChecked: false },
  { id: 'malabar-parotta-appam', tab: 'nonveg', section: 'nv_mains', pricePerPlate: 70, defaultChecked: false },

  // BUFFET - Live Counters
  { id: 'live-dosa-counter', tab: 'buffet', section: 'live_counters', pricePerPlate: 95, defaultChecked: false },
  { id: 'live-jalebi-rabri', tab: 'buffet', section: 'live_counters', pricePerPlate: 85, defaultChecked: false },
  { id: 'live-chaat-pani-puri', tab: 'buffet', section: 'live_counters', pricePerPlate: 75, defaultChecked: false },

  // BUFFET - Buffet Spread
  { id: 'welcome-drink-station', tab: 'buffet', section: 'buffet_spread', pricePerPlate: 60, defaultChecked: false },
  { id: 'rice-biryani-varieties', tab: 'buffet', section: 'buffet_spread', pricePerPlate: 150, defaultChecked: false },
  { id: 'veg-nonveg-gravies', tab: 'buffet', section: 'buffet_spread', pricePerPlate: 140, defaultChecked: false },
  { id: 'assorted-breads', tab: 'buffet', section: 'buffet_spread', pricePerPlate: 65, defaultChecked: false },
  { id: 'salads-raita', tab: 'buffet', section: 'buffet_spread', pricePerPlate: 40, defaultChecked: false },
  { id: 'hot-sweets-dessert-counter', tab: 'buffet', section: 'buffet_spread', pricePerPlate: 85, defaultChecked: false },
];

// Ready-to-Pick Feast & Event Packages (one-click add to quote) — each uses a unique image
export const READY_PACKAGES = [
  {
    id: 'pkg-tn-veg-feast',
    group: 'feast',
    pricingType: 'per_guest',
    rate: 580,
    assetKey: 'vegBanquet',
    image: MEDIA_ASSETS.vegBanquet,
    defaultSelected: true,
    includedDishIds: ['elaneer-payasam', 'filter-coffee', 'vazhaipoo-vadai', 'banana-leaf-meals', 'tirunelveli-halwa', 'payasam'],
  },
  {
    id: 'pkg-royal-nonveg',
    group: 'feast',
    pricingType: 'per_guest',
    rate: 850,
    assetKey: 'nonVegFeast',
    image: MEDIA_ASSETS.nonVegFeast,
    defaultSelected: false,
    includedDishIds: ['chicken-65', 'mutton-chukka', 'mutton-dum-biryani', 'chettinad-chicken-gravy', 'malabar-parotta-appam'],
  },
  {
    id: 'pkg-grand-buffet',
    group: 'feast',
    pricingType: 'per_guest',
    rate: 980,
    assetKey: 'buffetSpread',
    image: MEDIA_ASSETS.buffetSpread,
    defaultSelected: false,
    includedDishIds: ['live-dosa-counter', 'live-jalebi-rabri', 'welcome-drink-station', 'rice-biryani-varieties', 'veg-nonveg-gravies', 'hot-sweets-dessert-counter'],
  },
  {
    id: 'pkg-candid-photo',
    group: 'event_addon',
    pricingType: 'per_day',
    rate: 45000,
    maxDays: 4,
    assetKey: 'candidPhoto',
    image: MEDIA_ASSETS.candidPhoto,
    defaultSelected: true,
  },
  {
    id: 'pkg-prewedding',
    group: 'event_addon',
    pricingType: 'per_day',
    rate: 38000,
    maxDays: 3,
    assetKey: 'preweddingShoot',
    image: MEDIA_ASSETS.preweddingShoot,
    defaultSelected: false,
  },
  {
    id: 'pkg-drone',
    group: 'event_addon',
    pricingType: 'per_day',
    rate: 24000,
    maxDays: 4,
    assetKey: 'droneCoverage',
    image: MEDIA_ASSETS.droneCoverage,
    defaultSelected: false,
  },
  {
    id: 'pkg-mandap-decor',
    group: 'event_addon',
    pricingType: 'flat',
    rate: 135000,
    assetKey: 'mandapDecor',
    image: MEDIA_ASSETS.mandapDecor,
    defaultSelected: false,
  },
];

// 9 Portfolio Gallery cards mapped 1-to-1 to the 9 required unique assets
export const PORTFOLIO_ITEMS = [
  { id: 'port-drinks', categoryKey: 'veg', guestCount: 600, assetKey: 'drinks', image: MEDIA_ASSETS.drinks },
  { id: 'port-veg', categoryKey: 'veg', guestCount: 900, assetKey: 'vegBanquet', image: MEDIA_ASSETS.vegBanquet },
  { id: 'port-nonveg', categoryKey: 'nonveg', guestCount: 700, assetKey: 'nonVegFeast', image: MEDIA_ASSETS.nonVegFeast },
  { id: 'port-buffet', categoryKey: 'buffet', guestCount: 1000, assetKey: 'buffetSpread', image: MEDIA_ASSETS.buffetSpread },
  { id: 'port-live', categoryKey: 'buffet', guestCount: 800, assetKey: 'liveCounter', image: MEDIA_ASSETS.liveCounter },
  { id: 'port-candid', categoryKey: 'photography', guestCount: 500, assetKey: 'candidPhoto', image: MEDIA_ASSETS.candidPhoto },
  { id: 'port-prewedding', categoryKey: 'photography', guestCount: 2, assetKey: 'preweddingShoot', image: MEDIA_ASSETS.preweddingShoot },
  { id: 'port-drone', categoryKey: 'photography', guestCount: 850, assetKey: 'droneCoverage', image: MEDIA_ASSETS.droneCoverage },
  { id: 'port-mandap', categoryKey: 'decor', guestCount: 650, assetKey: 'mandapDecor', image: MEDIA_ASSETS.mandapDecor },
];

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
  { iso: '2027-01-18', monthId: '2027-01', day: 18 },
  { iso: '2027-01-22', monthId: '2027-01', day: 22 },
  { iso: '2027-01-29', monthId: '2027-01', day: 29 },
  { iso: '2027-02-11', monthId: '2027-02', day: 11 },
  { iso: '2027-02-14', monthId: '2027-02', day: 14 },
  { iso: '2027-02-26', monthId: '2027-02', day: 26 },
];

export const THAI_SEASON_MONTHS = [
  {
    id: '2027-01',
    daysInMonth: 31,
    startDayOfWeek: 5,
    auspiciousDates: [15, 17, 18, 22, 24, 25, 29, 31],
    bookedDates: [15, 22, 25],
  },
  {
    id: '2027-02',
    daysInMonth: 28,
    startDayOfWeek: 1,
    auspiciousDates: [1, 4, 5, 7, 11, 14, 18, 21, 22, 26],
    bookedDates: [5, 14, 21],
  },
  {
    id: '2027-03',
    daysInMonth: 31,
    startDayOfWeek: 1,
    auspiciousDates: [3, 5, 7, 10, 12, 14, 19, 21, 26, 28],
    bookedDates: [7, 14],
  },
];

export const CLIENT_PROJECTS = [
  {
    bookingId: 'NK-2027-0118',
    guestCount: 650,
    currentStageIndex: 2,
    billing: {
      photographyTotal: 107000,
      cateringTotal: 422500,
      decorTotal: 135000,
      discount: 24500,
      paidAdvance: 250000,
    },
  },
  {
    bookingId: 'NK-2027-0211',
    guestCount: 500,
    currentStageIndex: 1,
    billing: {
      photographyTotal: 83000,
      cateringTotal: 425000,
      decorTotal: 135000,
      discount: 18000,
      paidAdvance: 180000,
    },
  },
];
