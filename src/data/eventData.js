export const BRAND_INFO = {
  name: 'UTSAV EVENTS & CATERING',
  studio: 'Naveen Designs',
  whatsappNumber: '919344896035',
  displayPhone: '+91 93448 96035',
  email: 'celebrations@utsavevents.in',
  upiId: 'naveendesigns.utsav@okicici',
  serviceCities: ['Chennai', 'Trichy', 'Thanjavur', 'Coimbatore'],
};

export const MEDIA_ASSETS = {
  hero: '/assets/hero-feast-decor.jpg',
  bananaLeaf: '/assets/banana-leaf-feast.jpg',
  liveCounters: '/assets/live-counters.jpg',
  mandapDecor: '/assets/mandap-decor.jpg',
  photography: '/assets/wedding-photography.jpg',
};

export const SESSIONS = [
  {
    id: 'muhurtham-breakfast',
    label: 'Muhurtham Breakfast',
    timing: '6:30 AM – 10:00 AM',
    baseMultiplier: 0.78,
    tagline: 'Ghee Pongal, Medu Vada, Mini Tiffin & Filter Kaapi',
  },
  {
    id: 'wedding-feast-lunch',
    label: 'Wedding Feast Lunch',
    timing: '11:30 AM – 3:00 PM',
    baseMultiplier: 1.0,
    tagline: '24-Course Banana Leaf Kalyana Virundhu & Elaneer Payasam',
  },
  {
    id: 'reception-dinner',
    label: 'Reception Dinner',
    timing: '7:00 PM – 10:30 PM',
    baseMultiplier: 1.12,
    tagline: 'Grand Banquet Spread, Live Counters & Artisanal Desserts',
  },
];

export const ESTIMATOR_ITEMS = [
  {
    id: 'banana-leaf-feast',
    title: 'Traditional Banana Leaf Feast',
    category: 'Catering',
    pricingType: 'per_guest',
    rate: 650,
    unitLabel: '₹650 / guest',
    description:
      'Authentic 24-item Kalyana Virundhu served on fresh green banana leaves with brass-vessel service and filter coffee.',
    image: MEDIA_ASSETS.bananaLeaf,
    defaultSelected: true,
  },
  {
    id: 'live-jalebi-dosa',
    title: 'Live Jalebi & Dosa Counter',
    category: 'Live Counters',
    pricingType: 'per_guest',
    rate: 240,
    unitLabel: '₹240 / guest',
    description:
      'Piping hot saffron jalebis, crisp ghee roast dosa stations, and artisanal South Indian chaat counters.',
    image: MEDIA_ASSETS.liveCounters,
    defaultSelected: true,
  },
  {
    id: 'welcome-drinks',
    title: 'Welcome Drinks & Panakam Bar',
    category: 'Refreshments',
    pricingType: 'per_guest',
    rate: 120,
    unitLabel: '₹120 / guest',
    description:
      'Chilled tender coconut, rose milk, jaggery panakam, and spiced buttermilk served in brass kulhads.',
    image: MEDIA_ASSETS.hero,
    defaultSelected: false,
  },
  {
    id: 'sweets-desserts',
    title: 'Signature Sweets & Desserts',
    category: 'Sweets',
    pricingType: 'per_guest',
    rate: 180,
    unitLabel: '₹180 / guest',
    description:
      'Elaneer payasam, Tirunelveli wheat halwa, Mysore pak, and roasted cashew badam burfi.',
    image: MEDIA_ASSETS.bananaLeaf,
    defaultSelected: true,
  },
  {
    id: 'stage-mandap-decor',
    title: 'Stage & Floral Mandap Decor',
    category: 'Mandap Decor',
    pricingType: 'flat',
    rate: 135000,
    unitLabel: '₹1,35,000 package',
    description:
      'Fresh marigold & Madurai jasmine garlands, heritage wooden pillars, brass kuthuvilakku lamps & floral backdrop.',
    image: MEDIA_ASSETS.mandapDecor,
    defaultSelected: true,
  },
  {
    id: 'candid-photography',
    title: 'Candid Wedding Photography & Film',
    category: 'Photography',
    pricingType: 'flat',
    rate: 95000,
    unitLabel: '₹95,000 package',
    description:
      'Dual candid & traditional cinematographers capturing muhurtham rituals, family portraits, and highlight reels.',
    image: MEDIA_ASSETS.photography,
    defaultSelected: false,
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'port-1',
    title: 'Chettinad Courtyard Banquet & Mandap',
    category: 'Mandap Decor',
    categoryKey: 'mandap',
    location: 'Chennai',
    guestCount: 650,
    image: MEDIA_ASSETS.hero,
    description:
      'Sunlit heritage courtyard draped in raw ivory silk, cascading orange marigold strands, and antique brass oil lamps.',
  },
  {
    id: 'port-2',
    title: '24-Course Kalyana Virundhu on Banana Leaf',
    category: 'Catering',
    categoryKey: 'catering',
    location: 'Thanjavur',
    guestCount: 900,
    image: MEDIA_ASSETS.bananaLeaf,
    description:
      'Traditional multi-course feast with paruppu nei, avial, mango pachadi, crispy appalam, and warm elaneer payasam.',
  },
  {
    id: 'port-3',
    title: 'Live Saffron Jalebi & Ghee Roast Counter',
    category: 'Live Counters',
    categoryKey: 'counters',
    location: 'Coimbatore',
    guestCount: 800,
    image: MEDIA_ASSETS.liveCounters,
    description:
      'Festive evening reception counter lined with brass vessels, live jalebi swirls, and crisp masala dosas.',
  },
  {
    id: 'port-4',
    title: 'Madurai Jasmine & Marigold Kalyana Mandapam',
    category: 'Mandap Decor',
    categoryKey: 'mandap',
    location: 'Trichy',
    guestCount: 550,
    image: MEDIA_ASSETS.mandapDecor,
    description:
      'Hand-woven jasmine curtain backdrop paired with lotus-filled brass urlis and sculpted temple pillars.',
  },
  {
    id: 'port-5',
    title: 'Golden Hour Muhurtham Candid Stories',
    category: 'Photography',
    categoryKey: 'photography',
    location: 'Chennai',
    guestCount: 500,
    image: MEDIA_ASSETS.photography,
    description:
      'Timeless editorial frames of silk kanjeevaram moments, oonjal laughter, and celebratory rose petal showers.',
  },
  {
    id: 'port-6',
    title: 'Royal Brass Tiffin & Filter Kaapi Morning',
    category: 'Catering',
    categoryKey: 'catering',
    location: 'Coimbatore',
    guestCount: 450,
    image: MEDIA_ASSETS.bananaLeaf,
    description:
      'Aromatic degree filter coffee served in gleaming brass davara tumblers alongside crisp medu vada and pongal.',
  },
];

// Thai Season 2027 (Jan - Mar 2027)
// Note: Jan 1, 2027 is Friday (dayIndex 5 in Sun=0..Sat=6).
export const THAI_SEASON_MONTHS = [
  {
    id: '2027-01',
    name: 'January 2027',
    tamilMonth: 'Margazhi / Thai',
    daysInMonth: 31,
    startDayOfWeek: 5, // Friday
    auspiciousDates: [15, 17, 18, 22, 24, 25, 29, 31],
    bookedDates: [15, 22, 25],
  },
  {
    id: '2027-02',
    name: 'February 2027',
    tamilMonth: 'Thai / Maasi',
    daysInMonth: 28,
    startDayOfWeek: 1, // Monday
    auspiciousDates: [1, 4, 5, 7, 11, 14, 18, 21, 22, 26],
    bookedDates: [5, 14, 21],
  },
  {
    id: '2027-03',
    name: 'March 2027',
    tamilMonth: 'Maasi / Panguni',
    daysInMonth: 31,
    startDayOfWeek: 1, // Monday
    auspiciousDates: [3, 5, 7, 10, 12, 14, 19, 21, 26, 28],
    bookedDates: [7, 14],
  },
];

export const CLIENT_PROJECTS = [
  {
    bookingId: 'UTSAV-2027-0118',
    coupleName: 'Ananya & Karthik Sundaram',
    venue: 'Sri Kapaleeshwarar Heritage Mandapam, Chennai',
    eventDate: '18 January 2027 (Thai Muhurtham)',
    guestCount: 650,
    currentStageIndex: 2, // 0-indexed: Team Assigned (stage 3 of 5)
    stages: [
      {
        title: 'Advance & Date Locked',
        date: '14 Oct 2026',
        note: 'Muhurtham date 18 Jan 2027 blocked with initial token advance.',
      },
      {
        title: 'Menu & Decor Finalized',
        date: '28 Nov 2026',
        note: '24-course Banana Leaf Virundhu & Marigold-Jasmine Mandap approved.',
      },
      {
        title: 'Team Assigned',
        date: '12 Dec 2026',
        note: 'Head Master Chef Natarajan, Floral Lead & 2-cam Photo Crew assigned.',
      },
      {
        title: 'Event Day Setup',
        date: '17 Jan 2027',
        note: 'Mandap floral rigging, brass lamp placement & kitchen setup at venue.',
      },
      {
        title: 'Settlement & Feedback',
        date: '19 Jan 2027',
        note: 'Final guest count reconciliation, balance settlement & family review.',
      },
    ],
    billing: {
      cateringTotal: 546000,
      decorTotal: 135000,
      photographyTotal: 95000,
      discount: 26000,
      paidAdvance: 250000,
    },
  },
  {
    bookingId: 'UTSAV-2027-0211',
    coupleName: 'Meenakshi & Vikramaditya Rao',
    venue: 'Kaveri Courtyard Pavilion, Trichy',
    eventDate: '11 February 2027 (Thai / Maasi)',
    guestCount: 500,
    currentStageIndex: 1,
    stages: [
      {
        title: 'Advance & Date Locked',
        date: '02 Nov 2026',
        note: 'Morning Muhurtham + Lunch Virundhu slot confirmed.',
      },
      {
        title: 'Menu & Decor Finalized',
        date: '09 Dec 2026',
        note: 'Tasting complete. Live Jalebi counter & Chettinad sweet platter added.',
      },
      {
        title: 'Team Assigned',
        date: '18 Jan 2027',
        note: 'Scheduled assignment of catering captains and floral decorators.',
      },
      {
        title: 'Event Day Setup',
        date: '10 Feb 2027',
        note: 'Pre-event venue walkthrough and mandap floral draping.',
      },
      {
        title: 'Settlement & Feedback',
        date: '12 Feb 2027',
        note: 'Post-wedding closure and digital photo gallery handover.',
      },
    ],
    billing: {
      cateringTotal: 425000,
      decorTotal: 135000,
      photographyTotal: 0,
      discount: 15000,
      paidAdvance: 180000,
    },
  },
];
