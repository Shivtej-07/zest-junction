// Official menu, contact & review data for Shree Annapurna Bhojnalaya & JOJO Bakery, Ramghat, Chitrakoot.

export const business = {
  shortName: 'Shree Annapurna',
  name: 'Shree Annapurna Bhojnalaya & JOJO Bakery',
  hindiName: 'श्री अन्नपूर्णा भोजनालय & JOJO बेकरी',
  monogram: 'SA',
  districtShort: 'Ramghat, Chitrakoot',
  hindiLocation: 'रामघाट, चित्रकूट',
  address: 'Ramghat, Chitrakoot, Uttar Pradesh / Madhya Pradesh, India',
  phoneDisplay: '+91 70549 90955',
  phoneRaw: '7054990955',
  phoneHref: 'tel:+917054990955',
  whatsapp: '917054990955',
  pureVegEn: 'Pure Veg · Satvik · Fresh',
  pureVegHi: 'शुद्ध शाकाहारी • सात्विक • स्वादिष्ट • भरपेट',
  packingCharge: '₹20',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shree+Annapurna+Bhojnalaya+Ramghat+Chitrakoot',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Ramghat,%20Chitrakoot,%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
}

export const serviceBadges = {
  en: {
    dining: ['Pure Veg Bhojnalaya', 'Fresh Satvik Meals', 'Dine-in & Takeout', '₹20 Packing Charge Extra'],
    bakery: ['Customised Cakes', 'Fresh Bakery Items', 'Celebration Orders', 'Authentic Indian Sweets'],
    events: ['Weddings & Engagements', 'Meetings & Gatherings', 'Event Management', 'Bulk Catering Orders'],
    ordering: ['Direct WhatsApp Orders', 'Fresh Preparation', 'Call +91 70549 90955', 'Takeout Available'],
  },
  hi: {
    dining: ['शुद्ध शाकाहारी भोजनालय', 'शुद्ध एवं सात्विक भोजन', 'डाइन-इन एवं टेकआउट', '₹20 पैकिंग चार्ज अतिरिक्त'],
    bakery: ['कस्टमाइज़्ड केक', 'ताज़ी बेकरी आइटम', 'जन्मदिन व उत्सव ऑर्डर', 'स्वादिष्ट पारंपरिक मिठाई'],
    events: ['शादी एवं एंगेजमेंट', 'मीटिंग एवं समारोह', 'इवेंट मैनेजमेंट', 'कैटरिंग सुविधा उपलब्ध'],
    ordering: ['व्हाट्सएप पर सीधी बुकिंग', 'ताज़ा और स्वादिष्ट', 'कॉल: 7054990955', 'पार्सल सुविधा उपलब्ध'],
  },
}

// Signature visual highlight cards matching real menu & guest reviews
export const signatureHighlights = [
  {
    id: 'paneer-butter-masala',
    image: '/images/hero-curry.jpg',
    price: '₹300',
    tagEn: 'Pure Veg Special',
    tagHi: 'पनीर स्पेशल',
    titleEn: 'Paneer Butter Masala & Sabziyan',
    titleHi: 'पनीर बटर मसाला और सब्जियां',
    descEn:
      'Rich, fresh pure-veg curries crafted from our official Bhojan Menu — including Kadhai Paneer (₹280), Shahi Paneer (₹250), Paneer Lababdar (₹300) & Dal Makhani (₹250).',
    descHi:
      'हमारे शुद्ध शाकाहारी भोजन मेनू से स्वादिष्ट पनीर बटर मसाला, कड़ाही पनीर (₹280), शाही पनीर (₹250), पनीर लबाबदार (₹300) और दाल मखनी (₹250)।',
    metaEn: '19 Sabziyan & 3 Dal Varieties',
    metaHi: '19 सब्जियां एवं 3 दाल के विकल्प',
    action: 'menu',
  },
  {
    id: 'indian-sweets',
    image: '/images/indian-sweets.jpg',
    price: '₹30–₹200',
    tagEn: 'Guest Favourite',
    tagHi: 'ग्राहकों की पसंद',
    titleEn: 'Authentic Mithai & Fresh Sweets',
    titleHi: 'शुद्ध मिठाई, खीर और गुलाब जामुन',
    descEn:
      'Warm Gulab Jamun (₹30/pc) and creamy Kheer (₹50 bowl / ₹200 plate) — praised by guests for authentic taste and perfect sweetness.',
    descHi:
      'गरमा-गरम गुलाब जामुन (₹30/पीस) और मलाईदार खीर (₹50 कटोरी / ₹200 प्लेट) — असली स्वाद और संतुलित मिठास के साथ।',
    metaEn: 'Kheer & Gulab Jamun',
    metaHi: 'खीर और गुलाब जामुन',
    action: 'menu',
  },
  {
    id: 'jojo-custom-cakes',
    image: '/images/custom-cake.jpg',
    price: null,
    tagEn: 'JOJO Bakery',
    tagHi: 'JOJO बेकरी',
    titleEn: 'Customised Cakes & Bakery',
    titleHi: 'कस्टमाइज़्ड केक और बेकरी',
    descEn:
      'Handcrafted customised cakes for birthdays, anniversaries, and celebrations at JOJO Bakery — rated "Best customised cakes" by customers.',
    descHi:
      'जन्मदिन, सालगिरह और हर खास मौके के लिए JOJO बेकरी के ताज़े और सुंदर कस्टमाइज़्ड केक और बेकरी आइटम्स।',
    metaEn: 'Order on WhatsApp',
    metaHi: 'व्हाट्सएप पर ऑर्डर करें',
    action: 'whatsapp-cake',
  },
]

// Complete Official Menu transcribed from Shree Annapurna Bhojnalaya menu image (34 items)
export const menuItems = [
  // सब्जियां (19)
  { category: 'sabzi', nameHi: 'कड़ाही पनीर', nameEn: 'Kadhai Paneer', price: '₹280', featured: true },
  { category: 'sabzi', nameHi: 'शाही पनीर', nameEn: 'Shahi Paneer', price: '₹250', featured: true },
  { category: 'sabzi', nameHi: 'पनीर बटर मसाला', nameEn: 'Paneer Butter Masala', price: '₹300', featured: true },
  { category: 'sabzi', nameHi: 'मटर पनीर', nameEn: 'Matar Paneer', price: '₹250', featured: false },
  { category: 'sabzi', nameHi: 'चिली पनीर', nameEn: 'Chilli Paneer', price: '₹250', featured: false },
  { category: 'sabzi', nameHi: 'पनीर लबाबदार', nameEn: 'Paneer Lababdar', price: '₹300', featured: true },
  { category: 'sabzi', nameHi: 'पनीर दो प्याज़ा', nameEn: 'Paneer Do Pyaza', price: '₹300', featured: false },
  { category: 'sabzi', nameHi: 'वेज कोफ्ता', nameEn: 'Veg Kofta', price: '₹180', featured: false },
  { category: 'sabzi', nameHi: 'छोले', nameEn: 'Chole', price: '₹150', featured: false },
  { category: 'sabzi', nameHi: 'राजमा', nameEn: 'Rajma', price: '₹200', featured: false },
  { category: 'sabzi', nameHi: 'बेसन गट्टा', nameEn: 'Besan Gatta', price: '₹250', featured: false },
  { category: 'sabzi', nameHi: 'सीजनल सब्जी', nameEn: 'Seasonal Sabzi', price: '₹180', featured: false },
  { category: 'sabzi', nameHi: 'आलू जीरा', nameEn: 'Aloo Jeera', price: '₹180', featured: false },
  { category: 'sabzi', nameHi: 'दम आलू', nameEn: 'Dum Aloo', price: '₹180', featured: false },
  { category: 'sabzi', nameHi: 'मिक्स वेज', nameEn: 'Mix Veg', price: '₹180', featured: false },
  { category: 'sabzi', nameHi: 'कढ़ी पकोड़ा', nameEn: 'Kadhi Pakoda', price: '₹150', featured: false },
  { category: 'sabzi', nameHi: 'भिंडी मसाला', nameEn: 'Bhindi Masala', price: '₹160', featured: false },
  { category: 'sabzi', nameHi: 'सेव टमाटर', nameEn: 'Sev Tamatar', price: '₹150', featured: false },
  { category: 'sabzi', nameHi: 'आलू मटर गोभी', nameEn: 'Aloo Matar Gobhi', price: '₹180', featured: false },

  // दाल (3)
  { category: 'dal', nameHi: 'दाल फ्राई', nameEn: 'Dal Fry', price: '₹180', featured: false },
  { category: 'dal', nameHi: 'दाल तड़का', nameEn: 'Dal Tadka', price: '₹150', featured: false },
  { category: 'dal', nameHi: 'दाल मखनी', nameEn: 'Dal Makhani', price: '₹250', featured: true },

  // चावल (3)
  { category: 'rice', nameHi: 'जीरा राइस', nameEn: 'Jeera Rice', price: '₹180', featured: false },
  { category: 'rice', nameHi: 'प्लेन राइस', nameEn: 'Plain Rice', price: '₹160', featured: false },
  { category: 'rice', nameHi: 'फ्राइड राइस', nameEn: 'Fried Rice', price: '₹200', featured: false },

  // रोटी (2)
  { category: 'roti', nameHi: 'प्लेन तवा रोटी', nameEn: 'Plain Tawa Roti', price: '₹15', featured: false },
  { category: 'roti', nameHi: 'मिस्सी रोटी', nameEn: 'Missi Roti', price: '₹20', featured: false },

  // अन्य (4)
  { category: 'sides', nameHi: 'रायता', nameEn: 'Raita', price: '₹130', featured: false },
  { category: 'sides', nameHi: 'सलाद', nameEn: 'Salad', price: '₹60', featured: false },
  { category: 'sides', nameHi: 'पापड़', nameEn: 'Papad', price: '₹20', featured: false },
  { category: 'sides', nameHi: 'मसाला पापड़', nameEn: 'Masala Papad', price: '₹40', featured: false },

  // मिठाई (3)
  { category: 'mithai', nameHi: 'खीर (1 कटोरी)', nameEn: 'Kheer (1 Bowl)', price: '₹50', featured: true },
  { category: 'mithai', nameHi: 'खीर (1 प्लेट)', nameEn: 'Kheer (1 Plate)', price: '₹200', featured: false },
  { category: 'mithai', nameHi: 'गुलाब जामुन (1 पीस)', nameEn: 'Gulab Jamun (1 Pc)', price: '₹30', featured: true },
]

// Exact customer reviews provided by user
export const reviews = [
  {
    author: 'Prince katare',
    meta: '3 reviews',
    when: 'a week ago · New',
    rating: 5,
    quote: 'best food and services are also excellent 👌🏻👍🏻',
    tags: ['Food: 5/5', 'Excellent Service'],
  },
  {
    author: 'Om Gupta',
    meta: '2 reviews · 1 photo',
    when: 'a month ago',
    rating: 5,
    quote:
      'The food items are fresh, delicious, and beautifully prepared. The sweets are equally amazing, with authentic taste and perfect sweetness. Highly recommended! Do visit and enjoy the delicious taste. 😍',
    tags: ['Fresh Food', 'Authentic Sweets'],
  },
  {
    author: 'Saumya Gupta',
    meta: '1 review · 1 photo',
    when: 'a month ago',
    rating: 5,
    quote: 'Best customised cakes',
    tags: ['JOJO Bakery', 'Take out'],
  },
]

export const strings = {
  en: {
    nav: [
      { label: 'Highlights', href: '#highlights' },
      { label: 'Menu', href: '#menu' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Order', href: '#book' },
      { label: 'Visit', href: '#visit' },
    ],
    eyebrow: 'Ramghat, Chitrakoot',
    heroTitleTop: 'Shree Annapurna',
    heroTitleAccent: 'Bhojnalaya',
    heroTitleBottom: '& JOJO Bakery.',
    heroIntro:
      'Pure Veg • Satvik • Delicious. Enjoy wholesome Indian meals, rich paneer curries, fresh sweets, and JOJO Bakery’s customised cakes — order directly on WhatsApp.',
    orderWa: 'Order on WhatsApp',
    exploreMenu: 'View Bhojan Menu',
    callNow: 'Call 7054990955',
    pureVegBadge: 'Pure Veg · शुद्ध शाकाहारी',
    statOneVal: '34+',
    statOneLbl: 'Menu Dishes',
    statTwoVal: '₹20',
    statTwoLbl: 'Packing Charge Extra',
    statThreeVal: '5.0 ★',
    statThreeLbl: 'Top Rated Reviews',

    marqueeItems: [
      'Shree Annapurna Bhojnalaya & JOJO Bakery',
      'शुद्ध शाकाहारी • सात्विक • स्वादिष्ट • भरपेट',
      'Ramghat, Chitrakoot',
      'Paneer Butter Masala · ₹300',
      'Dal Makhani · ₹250',
      'Gulab Jamun · ₹30',
      'Kheer (1 Bowl) · ₹50',
      'Best Customised Cakes · JOJO Bakery',
      'Catering & Event Management',
      'WhatsApp: +91 70549 90955',
    ],

    highlightsEyebrow: 'Menu & Bakery Highlights',
    highlightsTitle: 'Pure Veg Meals, Sweets & Custom Cakes',
    highlightsSub:
      'From hearty satvik sabzis and dal-roti meals to authentic mithai and celebration cakes from JOJO Bakery.',
    seeMenu: 'See Menu',
    orderCakeWa: 'Order Cake on WhatsApp',
    cakeWaMsg:
      'Hello! I would like to enquire about a customised cake from JOJO Bakery (Shree Annapurna Bhojnalaya, Ramghat, Chitrakoot).',

    menuEyebrow: 'Official Bhojan Menu · भोजन मेनू',
    menuTitle: 'SHREE ANNAPURNA BHOJNALAYA',
    menuSubtitle: 'शुद्ध • सात्विक • स्वादिष्ट • भरपेट',
    menuLead:
      'Every dish and price below is transcribed directly from our official menu card at Ramghat, Chitrakoot. Tap any item to order via WhatsApp.',
    filters: [
      { id: 'all', label: 'All (34)' },
      { id: 'sabzi', label: 'Sabziyan (19)' },
      { id: 'dal', label: 'Dal (3)' },
      { id: 'rice', label: 'Rice (3)' },
      { id: 'roti', label: 'Roti (2)' },
      { id: 'sides', label: 'Sides (4)' },
      { id: 'mithai', label: 'Mithai (3)' },
    ],
    chefPick: 'Popular',
    packingNote: '₹20 Packing Charge Extra for takeaway orders.',
    cateringBannerTitle: 'Catering & Event Management Available',
    cateringBannerSub:
      'Weddings, Engagements, Meetings & Celebrations — call or WhatsApp +91 70549 90955.',

    experienceEyebrow: 'Dining, Bakery & Events',
    experienceTitle: 'Everything Under One Roof',
    experienceCards: [
      { title: 'Pure Veg Bhojnalaya', itemsKey: 'dining' },
      { title: 'JOJO Bakery', itemsKey: 'bakery' },
      { title: 'Catering & Events', itemsKey: 'events' },
      { title: 'Easy Ordering', itemsKey: 'ordering' },
    ],

    reviewsEyebrow: 'Customer Reviews',
    reviewsTitle: 'Loved for Food, Sweets & Cakes',
    reviewsSub: 'Real words from happy guests at Shree Annapurna Bhojnalaya & JOJO Bakery.',
    readMoreOnMaps: 'Open in Google Maps',

    bookEyebrow: 'WhatsApp Order & Enquiry',
    bookTitle: 'Order Food, Cakes or Catering',
    bookSub:
      'Fill in your details below — WhatsApp opens immediately with your order or enquiry ready for +91 70549 90955.',
    namePlaceholder: 'Your full name',
    orderTypeLabel: 'Order Type',
    orderTypes: ['Takeout / Food Order', 'Customised Cake (JOJO Bakery)', 'Dine-in / Table', 'Wedding / Event Catering'],
    dateLabel: 'Date',
    timeLabel: 'Preferred Time',
    notePlaceholder: 'Items needed (e.g. Kadhai Paneer, 4 Tawa Roti, 1kg Chocolate Cake)',
    sendWa: 'Send on WhatsApp',
    waIntro:
      'Hello Shree Annapurna Bhojnalaya & JOJO Bakery! I would like to place an order / enquiry.',
    waFields: ['Name', 'Order Type', 'Date', 'Time', 'Items / Note'],

    visitEyebrow: 'Visit & Contact',
    visitTitle: 'Find Us at Ramghat, Chitrakoot',
    addressLabel: 'Location',
    hoursLabel: 'Service & Note',
    hoursValue: 'Dine-in · Takeout · Catering & Events',
    packingInfo: '₹20 Packing Charge Extra for parcel orders',
    phoneLabel: 'Phone & WhatsApp',
    directionsBtn: 'Get Directions',
    callBtn: 'Call Now',

    footerNote:
      'Shree Annapurna Bhojnalaya & JOJO Bakery · Ramghat, Chitrakoot · Pure Veg • Satvik • Delicious',
  },
  hi: {
    nav: [
      { label: 'विशेषताएं', href: '#highlights' },
      { label: 'भोजन मेनू', href: '#menu' },
      { label: 'रिव्यू', href: '#reviews' },
      { label: 'ऑर्डर करें', href: '#book' },
      { label: 'संपर्क', href: '#visit' },
    ],
    eyebrow: 'रामघाट, चित्रकूट',
    heroTitleTop: 'श्री अन्नपूर्णा',
    heroTitleAccent: 'भोजनालय',
    heroTitleBottom: '& JOJO बेकरी।',
    heroIntro:
      'शुद्ध शाकाहारी • सात्विक • स्वादिष्ट • भरपेट। ताज़ी सब्जियां, दाल, रोटी, स्वादिष्ट मिठाई और JOJO बेकरी के कस्टमाइज़्ड केक — सीधे व्हाट्सएप पर ऑर्डर करें।',
    orderWa: 'व्हाट्सएप पर ऑर्डर करें',
    exploreMenu: 'भोजन मेनू देखें',
    callNow: 'कॉल: 7054990955',
    pureVegBadge: 'शुद्ध शाकाहारी · Pure Veg',
    statOneVal: '34+',
    statOneLbl: 'भोजन मेनू आइटम',
    statTwoVal: '₹20',
    statTwoLbl: 'पैकिंग चार्ज अतिरिक्त',
    statThreeVal: '5.0 ★',
    statThreeLbl: 'शानदार रिव्यू',

    marqueeItems: [
      'श्री अन्नपूर्णा भोजनालय & JOJO बेकरी',
      'शुद्ध शाकाहारी • सात्विक • स्वादिष्ट • भरपेट',
      'रामघाट, चित्रकूट',
      'पनीर बटर मसाला · ₹300',
      'दाल मखनी · ₹250',
      'गुलाब जामुन · ₹30',
      'खीर (1 कटोरी) · ₹50',
      'बेस्ट कस्टमाइज़्ड केक · JOJO बेकरी',
      'कैटरिंग एंड इवेंट मैनेजमेंट',
      'व्हाट्सएप: +91 70549 90955',
    ],

    highlightsEyebrow: 'मेनू और बेकरी विशेषताएं',
    highlightsTitle: 'शुद्ध भोजन, मिठाई और कस्टमाइज़्ड केक',
    highlightsSub:
      'सात्विक पनीर व दाल-रोटी से लेकर असली स्वाद वाली मिठाई और JOJO बेकरी के सुंदर केक तक।',
    seeMenu: 'मेनू देखें',
    orderCakeWa: 'केक ऑर्डर करें',
    cakeWaMsg:
      'नमस्ते! मुझे JOJO बेकरी (श्री अन्नपूर्णा भोजनालय, रामघाट, चित्रकूट) से कस्टमाइज़्ड केक के बारे में जानकारी चाहिए।',

    menuEyebrow: 'आधिकारिक भोजन मेनू',
    menuTitle: 'श्री अन्नपूर्णा भोजनालय',
    menuSubtitle: 'शुद्ध • सात्विक • स्वादिष्ट • भरपेट',
    menuLead:
      'नीचे दिए गए सभी आइटम और मूल्य हमारे रामघाट, चित्रकूट के आधिकारिक मेनू कार्ड से हैं। ऑर्डर करने के लिए किसी भी आइटम पर क्लिक करें।',
    filters: [
      { id: 'all', label: 'सभी (34)' },
      { id: 'sabzi', label: 'सब्जियां (19)' },
      { id: 'dal', label: 'दाल (3)' },
      { id: 'rice', label: 'चावल (3)' },
      { id: 'roti', label: 'रोटी (2)' },
      { id: 'sides', label: 'अन्य (4)' },
      { id: 'mithai', label: 'मिठाई (3)' },
    ],
    chefPick: 'लोकप्रिय',
    packingNote: 'पार्सल / पैकिंग के लिए ₹20 पैकिंग चार्ज अतिरिक्त।',
    cateringBannerTitle: 'कैटरिंग एंड इवेंट मैनेजमेंट सुविधा उपलब्ध',
    cateringBannerSub:
      'शादी, एंगेजमेंट, मीटिंग और सभी कार्यक्रमों के लिए संपर्क करें: 7054990955',

    experienceEyebrow: 'भोजन, बेकरी एवं कैटरिंग',
    experienceTitle: 'सब कुछ एक ही छत के नीचे',
    experienceCards: [
      { title: 'शुद्ध शाकाहारी भोजनालय', itemsKey: 'dining' },
      { title: 'JOJO बेकरी', itemsKey: 'bakery' },
      { title: 'कैटरिंग एवं इवेंट', itemsKey: 'events' },
      { title: 'आसान ऑर्डरिंग', itemsKey: 'ordering' },
    ],

    reviewsEyebrow: 'ग्राहकों के विचार',
    reviewsTitle: 'भोजन, मिठाई और केक के लिए प्रशंसित',
    reviewsSub: 'श्री अन्नपूर्णा भोजनालय & JOJO बेकरी के संतुष्ट ग्राहकों के वास्तविक रिव्यू।',
    readMoreOnMaps: 'Google Maps पर देखें',

    bookEyebrow: 'व्हाट्सएप ऑर्डर एवं पूछताछ',
    bookTitle: 'खाना, केक या कैटरिंग ऑर्डर करें',
    bookSub:
      'अपनी जानकारी भरें — आपका ऑर्डर संदेश व्हाट्सएप पर सीधे +91 70549 90955 के लिए खुल जाएगा।',
    namePlaceholder: 'आपका पूरा नाम',
    orderTypeLabel: 'ऑर्डर का प्रकार',
    orderTypes: ['पार्सल / भोजन ऑर्डर', 'कस्टमाइज़्ड केक (JOJO बेकरी)', 'डाइन-इन / टेबल', 'शादी / इवेंट कैटरिंग'],
    dateLabel: 'तारीख',
    timeLabel: 'समय',
    notePlaceholder: 'आइटम लिखें (जैसे: कड़ाही पनीर, 4 तवा रोटी, 1kg केक)',
    sendWa: 'व्हाट्सएप पर भेजें',
    waIntro:
      'नमस्ते श्री अन्नपूर्णा भोजनालय & JOJO बेकरी! मैं ऑर्डर / जानकारी के लिए संपर्क कर रहा हूँ।',
    waFields: ['नाम', 'ऑर्डर प्रकार', 'तारीख', 'समय', 'विवरण / आइटम'],

    visitEyebrow: 'पता और संपर्क',
    visitTitle: 'रामघाट, चित्रकूट में पधारें',
    addressLabel: 'पता',
    hoursLabel: 'सुविधा और नोट',
    hoursValue: 'डाइन-इन · टेकआउट · कैटरिंग एवं इवेंट',
    packingInfo: 'पार्सल पर ₹20 पैकिंग चार्ज अतिरिक्त',
    phoneLabel: 'फोन एवं व्हाट्सएप',
    directionsBtn: 'रास्ता देखें',
    callBtn: 'कॉल करें',

    footerNote:
      'श्री अन्नपूर्णा भोजनालय & JOJO बेकरी · रामघाट, चित्रकूट · शुद्ध • सात्विक • स्वादिष्ट • भरपेट',
  },
}
