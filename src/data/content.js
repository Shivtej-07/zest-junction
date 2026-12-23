// Real Google Maps & menu data for Zest Junction Indian Restaurant, Praha 10-Vršovice.

export const business = {
  name: 'Zest Junction',
  fullName: 'Zest Junction Indian Restaurant',
  tagline: 'Indian Restaurant · Praha 10-Vršovice',
  rating: 4.8,
  reviewCount: 77,
  priceRange: 'Kč 200–300',
  priceNoteEn: 'per person · reported by 40 guests',
  priceNoteCz: 'na osobu · dle 40 hostů',
  address: 'Moskevská 415/1, 101 00 Praha 10-Vršovice, Czechia',
  streetShort: 'Moskevská 415/1',
  districtShort: 'Praha 10-Vršovice',
  plusCode: '3FC2+PF Prague 10, Czechia',
  phoneDisplay: '+420 733 647 160',
  phoneHref: 'tel:+420733647160',
  whatsapp: '420733647160',
  hoursShortEn: 'Open · Closes 10 PM',
  hoursShortCz: 'Otevřeno · Do 22:00',
  orderUrl:
    'https://www.google.com/searchviewer/42?cvd=CLw_EicKJeICIjIgEhkiF9LX29IPEQoNL2cvMTFucjQ4c2p3XxgAOgMI8A0%3D&g2lbs=ALtlIY2-3wzt7mfYcDkWiwc7BqeinALz5LbxAGUsREXOOV_S0oHm0W6DhSA0_XDvc9flDladKSuD&hl=en-IN&gl=in&fo_m=MfohQo559jFvMUOzJVpjPL1YMfZ3bInYwBDuMfaXTPp5KXh-&utm_source=tactile&gei=Ua0ra5yiEISXwcsPtqTn4Qs&ei=Ua0ra5yiEISXwcsPtqTn4Qs&fo_s=OA&opi=79508299&ebb=1&cs=0&foub=mcpp',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Zest+Junction+Indian+Restaurant+Moskevsk%C3%A1+415%2F1+101+00+Praha+10-Vr%C5%A1ovice+Czechia',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Moskevsk%C3%A1%20415%2F1,%20101%2000%20Praha%2010-Vr%C5%A1ovice,%20Czechia&t=&z=16&ie=UTF8&iwloc=&output=embed',
}

export const serviceBadges = {
  en: {
    services: ['Dine-in', 'Takeaway', 'Delivery', 'No-contact delivery'],
    dining: ['Breakfast', 'Brunch', 'Lunch', 'Dinner', 'Catering', 'Dessert'],
    seating: ['Table service', 'Air-conditioned dining'],
    payments: ['Credit cards', 'Debit cards', 'NFC mobile payments'],
  },
  cz: {
    services: ['Posezení uvnitř', 'S sebou', 'Rozvoz', 'Bezkontaktní rozvoz'],
    dining: ['Snídaně', 'Brunch', 'Oběd', 'Večeře', 'Catering', 'Dezerty'],
    seating: ['Obsluha u stolu', 'Klimatizovaný interiér'],
    payments: ['Kreditní karty', 'Debetní karty', 'Bezkontaktní platby NFC'],
  },
}

// Highlighted dishes from Google Maps highlights & guest reviews
export const signatureHighlights = [
  {
    id: 'paneer-butter-masala',
    image: '/images/hero-curry.jpg',
    price: '199 Kč',
    tagEn: 'Guest Favourite',
    tagCz: 'Oblíbené hosty',
    titleEn: 'Paneer Butter Masala & Garlic Naan',
    titleCz: 'Paneer Butter Masala a Garlic Naan',
    descEn:
      'Velvety butter, tomato, cream and cashew sauce paired with blistered garlic naan. Highlighted across guest reviews.',
    descCz:
      'Sametová máslovo-rajčatová omáčka se smetanou a kešu, podávaná s česnekovým naanem. Nejčastěji chváleno hosty.',
    allergens: '7, 8',
    anchor: '#veg-menu',
  },
  {
    id: 'tandoori-platter',
    image: '/images/tandoori-platter.jpg',
    price: null,
    tagEn: 'Menu Highlight',
    tagCz: 'Tip z menu',
    titleEn: 'Zest Tandoori Platter',
    titleCz: 'Zest Tandoori Platter',
    descEn:
      'Our signature smoky platter charred to perfection with vibrant Indian spices and fresh mint chutney.',
    descCz:
      'Náš vyhlášený talíř z pece tandoor s vůní kouře, výrazným indickým kořením a čerstvým mátovým čatní.',
    allergens: null,
    anchor: '#order',
  },
  {
    id: 'honey-chilli-potato',
    image: '/images/honey-chilli-potato.jpg',
    price: null,
    tagEn: 'Recommended Starter',
    tagCz: 'Doporučený předkrm',
    titleEn: 'Honey Chilli Potato',
    titleCz: 'Honey Chilli Potato',
    descEn:
      'Crisp golden potatoes tossed in an addictive sweet-heat glaze, personally praised in 5-star diner reviews.',
    descCz:
      'Křupavé brambory v lahodné sladko-pikantní glazuře, opakovaně chválené v pětihvězdičkových recenzích.',
    allergens: null,
    anchor: '#order',
  },
]

// Exact 13 dishes transcribed from the Zest Junction Vegetarian Main Courses menu image
export const vegetarianMainCourses = [
  {
    name: 'JEERA ALOO',
    price: '159 Kč',
    priceNum: 159,
    en: 'Potatoes, cumin, garlic, coriander, Indian spices.',
    cz: 'Brambory, římský kmín, česnek, koriandr, indické koření.',
    allergens: null,
    category: 'classic',
    spice: 1,
    featured: false,
    veganFriendly: true,
  },
  {
    name: 'ALOO PALAK',
    price: '169 Kč',
    priceNum: 169,
    en: 'Potatoes, spinach, garlic, onion, ginger, Indian spices.',
    cz: 'Brambory, špenát, česnek, cibule, zázvor, indické koření.',
    allergens: null,
    category: 'classic',
    spice: 1,
    featured: false,
    veganFriendly: true,
  },
  {
    name: 'MIX VEG',
    price: '169 Kč',
    priceNum: 169,
    en: 'Mixed vegetables, onion, tomato, cream, ginger, garlic, Indian spices.',
    cz: 'Míchaná zelenina, cibule, rajčata, smetana, zázvor, česnek, indické koření.',
    allergens: '7',
    category: 'classic',
    spice: 1,
    featured: false,
    veganFriendly: false,
  },
  {
    name: 'CHANA MASALA',
    price: '169 Kč',
    priceNum: 169,
    en: 'Chickpeas, onion, tomato, ginger, garlic, Indian spices.',
    cz: 'Cizrna, cibule, rajčata, zázvor, česnek, indické koření.',
    allergens: null,
    category: 'classic',
    spice: 2,
    featured: false,
    veganFriendly: true,
  },
  {
    name: 'PANEER VINDALOO',
    price: '179 Kč',
    priceNum: 179,
    en: 'Paneer, onion, tomato, garlic, chilli, Indian spices.',
    cz: 'Indický sýr, cibule, rajčata, česnek, chilli, indické koření.',
    allergens: '7',
    category: 'paneer',
    spice: 3,
    featured: false,
    veganFriendly: false,
  },
  {
    name: 'BAINGAN BHARTA',
    price: '179 Kč',
    priceNum: 179,
    en: 'Eggplant, onion, tomato, garlic, ginger, coriander, Indian spices.',
    cz: 'Lilek, cibule, rajčata, česnek, zázvor, koriandr, indické koření.',
    allergens: null,
    category: 'classic',
    spice: 1,
    featured: false,
    veganFriendly: true,
  },
  {
    name: 'KADAI PANEER',
    price: '199 Kč',
    priceNum: 199,
    en: 'Paneer, onion, bell pepper, tomato, ginger, garlic, Indian spices.',
    cz: 'Indický sýr, cibule, paprika, rajčata, zázvor, česnek, indické koření.',
    allergens: '7',
    category: 'paneer',
    spice: 2,
    featured: false,
    veganFriendly: false,
  },
  {
    name: 'MATTER PANEER',
    price: '189 Kč',
    priceNum: 189,
    en: 'Paneer, green peas, tomato, onion, ginger, garlic, Indian spices.',
    cz: 'Indický sýr, zelený hrášek, rajčata, cibule, zázvor, česnek, indické koření.',
    allergens: '7',
    category: 'paneer',
    spice: 1,
    featured: false,
    veganFriendly: false,
  },
  {
    name: 'PALAK PANEER',
    price: '189 Kč',
    priceNum: 189,
    en: 'Paneer, spinach, cream, garlic, onion, ginger, Indian spices.',
    cz: 'Indický sýr, špenát, smetana, česnek, cibule, zázvor, indické koření.',
    allergens: '7',
    category: 'paneer',
    spice: 1,
    featured: false,
    veganFriendly: false,
  },
  {
    name: 'DAL MAKHANI',
    price: '189 Kč',
    priceNum: 189,
    en: 'Black lentils, kidney beans, butter, cream, tomato, garlic, Indian spices.',
    cz: 'Černá čočka, červené fazole, máslo, smetana, rajčata, česnek, indické koření.',
    allergens: '7',
    category: 'classic',
    spice: 1,
    featured: true,
    veganFriendly: false,
  },
  {
    name: 'PANEER BUTTER MASALA',
    price: '199 Kč',
    priceNum: 199,
    en: 'Paneer, butter, tomato, cream, onion, ginger, garlic, cashew, spices.',
    cz: 'Indický sýr, máslo, rajčata, smetana, cibule, zázvor, česnek, kešu ořechy, koření.',
    allergens: '7, 8',
    category: 'paneer',
    spice: 1,
    featured: true,
    veganFriendly: false,
  },
  {
    name: 'PANEER MAKHANI',
    price: '199 Kč',
    priceNum: 199,
    en: 'Paneer, tomato, butter, cream, cashew nuts, ginger, garlic, Indian spices.',
    cz: 'Indický sýr, rajčata, máslo, smetana, kešu ořechy, zázvor, česnek, indické koření.',
    allergens: '7, 8',
    category: 'paneer',
    spice: 1,
    featured: false,
    veganFriendly: false,
  },
  {
    name: 'SHAHI PANEER',
    price: '199 Kč',
    priceNum: 199,
    en: 'Paneer, cream, cashew nuts, tomato, onion, ginger, garlic, Indian spices.',
    cz: 'Indický sýr, smetana, kešu ořechy, rajčata, cibule, zázvor, česnek, indické koření.',
    allergens: '7, 8',
    category: 'paneer',
    spice: 0,
    featured: true,
    veganFriendly: false,
  },
]

// Exact Google Maps review topic mentions
export const reviewTopics = [
  { label: 'food', count: 9 },
  { label: 'butter masala', count: 3 },
  { label: 'tasty food', count: 3 },
  { label: 'ambiance', count: 3 },
  { label: 'indian food', count: 3 },
  { label: 'garlic naan', count: 2 },
  { label: 'air conditioner', count: 2 },
]

// Exact real guest reviews from the listing
export const reviews = [
  {
    author: 'Devender Kumar',
    meta: '5 reviews · 1 photo',
    when: '5 months ago',
    rating: 5,
    quote:
      'Absolutely delicious indian food. This restaurant open newly but the food was so amazing. I tried as stater Honey chilli potato and main dish Panner butter masala and garlic naan. The flavours were authentic, rich and perfectly balanced. Highly recommended - I will definitely be come back',
    ownerReply:
      'Thank you so much Devender! We’re thrilled you enjoyed the Honey Chilli Potato, Paneer Butter Masala and Garlic Naan. It means a lot to us that you found the flavors authentic, rich and perfectly balanced.',
    ownerWhen: '4 months ago',
    dishes: ['Honey Chilli Potato', 'Paneer Butter Masala', 'Garlic Naan'],
  },
  {
    author: 'Hugo Kaut',
    meta: '1 review · 1 photo',
    when: '4 months ago',
    rating: 5,
    quote:
      'Deliciousss food and nice atmosphere. Best meal I’ve had in Prague',
    ownerReply: null,
    dishes: ['Atmosphere', 'Prague Favourite'],
  },
  {
    author: 'גלעדי משפחת',
    meta: '3 reviews · New',
    when: '2 weeks ago',
    rating: 5,
    quote:
      'A well decorated place with good vibes and good food. The service was great, the portions were just the right amount and everything was tasty. We hope to retuen abd we definitely recommend',
    ownerReply: null,
    dishes: ['Great Service', 'Well Decorated'],
    dir: 'rtl-name',
  },
]

export const strings = {
  en: {
    nav: [
      { label: 'Highlights', href: '#highlights' },
      { label: 'Menu', href: '#veg-menu' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Reserve', href: '#book' },
      { label: 'Visit', href: '#visit' },
    ],
    eyebrow: 'Moskevská 415/1 · Praha 10-Vršovice',
    heroTitleTop: 'Authentic Indian',
    heroTitleAccent: 'Flavour',
    heroTitleBottom: 'Crafted in Prague.',
    heroIntro:
      'Rich, aromatic curries, sizzling tandoori platters and blistered garlic naan — rated 4.8 out of 5 across 77 Google reviews. Dine in our air-conditioned dining room, take away, or order online.',
    orderOnline: 'Order Online',
    reserveBtn: 'Reserve a Table',
    exploreMenu: 'Explore Menu',
    openNow: 'Open · Closes 10 PM',
    ratingLabel: '77 Google reviews',
    priceLabel: 'Kč 200–300 per person',

    marqueeItems: [
      '4.8 ★ Google Rating (77 Reviews)',
      'Paneer Butter Masala · 199 Kč',
      'Zest Tandoori Platter',
      'Garlic Naan & Curry Dishes',
      'Honey Chilli Potato',
      'Dal Makhani · 189 Kč',
      'Moskevská 415/1, Praha 10-Vršovice',
      'Open Daily · Closes 10 PM',
      'Kč 200–300 per person',
      'Dine-in · Takeaway · No-contact Delivery',
    ],

    highlightsEyebrow: 'Menu & Highlights',
    highlightsTitle: 'Signature Plates Worth Crossing Prague For',
    highlightsSub:
      'Inspired by the dishes guests praise most — from creamy butter masala and crisp garlic naan to smoky tandoori plates.',

    menuEyebrow: 'From Our Official Menu',
    menuTitle: 'VEGETARIAN MAIN COURSES',
    menuSubtitle: 'Vegetariánská hlavní jídla',
    menuLead:
      'Every dish below is taken directly from our restaurant menu card in Praha 10-Vršovice, served with authentic Indian spices and fresh ingredients.',
    filters: [
      { id: 'all', label: 'All (13)' },
      { id: 'paneer', label: 'Paneer Specials (7)' },
      { id: 'classic', label: 'Classic Veg & Dal (6)' },
      { id: 'spicy', label: 'Medium & Spicy' },
      { id: 'dairyfree', label: 'No Dairy Listed' },
    ],
    allergenPrefix: 'Allergens',
    chefPick: 'Popular',
    spiceLabel: 'Spice',
    menuFootNote:
      'Allergens: 7 = Milk & dairy products · 8 = Tree nuts (cashew). Also ask about our Zest Tandoori Platter, Garlic Naan & Honey Chilli Potato.',

    experienceEyebrow: 'Dining & Services',
    experienceTitle: 'Warm Hospitality, Any Way You Dine',
    experienceCards: [
      { title: 'Service Options', itemsKey: 'services' },
      { title: 'All-Day Dining', itemsKey: 'dining' },
      { title: 'Comfort & Seating', itemsKey: 'seating' },
      { title: 'Easy Payments', itemsKey: 'payments' },
    ],

    reviewsEyebrow: 'Guest Voices',
    reviewsTitle: 'Rated 4.8 Stars by 77 Diners',
    reviewsSub:
      'Real words and most-mentioned highlights from Google Maps reviews.',
    ownerResponseLabel: 'Response from the owner',
    topicsTitle: 'Most Mentioned in Reviews',
    readMoreOnMaps: 'View all 77 reviews on Google',

    bookEyebrow: 'Table Reservation',
    bookTitle: 'Reserve Your Table on WhatsApp',
    bookSub:
      'Select your date, time and party size below — WhatsApp opens immediately with your reservation ready for +420 733 647 160.',
    namePlaceholder: 'Your full name',
    dateLabel: 'Date',
    timeLabel: 'Time',
    guestsLabel: 'Guests',
    guestWord: 'guests',
    notePlaceholder: 'Special note (e.g. spice level, birthday, high chair)',
    sendWa: 'Confirm via WhatsApp',
    waIntro:
      'Hello! I would like to reserve a table at Zest Junction Indian Restaurant (Praha 10-Vršovice).',
    waFields: ['Name', 'Date', 'Time', 'Guests', 'Note'],

    visitEyebrow: 'Visit & Contact',
    visitTitle: 'Find Us in Vršovice',
    addressLabel: 'Address',
    plusCodeLabel: 'Plus Code',
    hoursLabel: 'Hours',
    hoursValue: 'Open daily · Closes 10 PM',
    phoneLabel: 'Phone',
    priceTitle: 'Average Spend',
    directionsBtn: 'Get Directions',
    callBtn: 'Call Restaurant',

    footerNote:
      'Zest Junction Indian Restaurant · Moskevská 415/1, 101 00 Praha 10-Vršovice, Czechia',
  },
  cz: {
    nav: [
      { label: 'Tipy', href: '#highlights' },
      { label: 'Menu', href: '#veg-menu' },
      { label: 'Recenze', href: '#reviews' },
      { label: 'Rezervace', href: '#book' },
      { label: 'Kontakt', href: '#visit' },
    ],
    eyebrow: 'Moskevská 415/1 · Praha 10-Vršovice',
    heroTitleTop: 'Autentická indická',
    heroTitleAccent: 'chuť',
    heroTitleBottom: 'v srdci Prahy.',
    heroIntro:
      'Bohatá aromatická kari, syčivé tandoori talíře a čerstvý česnekový naan — hodnocení 4,8 z 5 podle 77 recenzí na Googlu. Klimatizovaný interiér, jídlo s sebou i online objednávky.',
    orderOnline: 'Objednat online',
    reserveBtn: 'Rezervovat stůl',
    exploreMenu: 'Prohlédnout menu',
    openNow: 'Otevřeno · Do 22:00',
    ratingLabel: '77 recenzí na Googlu',
    priceLabel: '200–300 Kč na osobu',

    marqueeItems: [
      '4,8 ★ Hodnocení Google (77 recenzí)',
      'Paneer Butter Masala · 199 Kč',
      'Zest Tandoori Platter',
      'Garlic Naan a kari pokrmy',
      'Honey Chilli Potato',
      'Dal Makhani · 189 Kč',
      'Moskevská 415/1, Praha 10-Vršovice',
      'Otevřeno denně · Do 22:00',
      '200–300 Kč na osobu',
      'Na místě · S sebou · Bezkontaktní rozvoz',
    ],

    highlightsEyebrow: 'Menu a speciality',
    highlightsTitle: 'Oblíbené pokrmy, které stojí za cestu',
    highlightsSub:
      'Inspirováno jídly, která hosté nejvíce chválí — od krémového butter masala a česnekového naanu po kouřové tandoori.',

    menuEyebrow: 'Z našeho oficiálního menu',
    menuTitle: 'VEGETARIÁNSKÁ HLAVNÍ JÍDLA',
    menuSubtitle: 'Vegetarian Main Courses',
    menuLead:
      'Každé jídlo níže pochází přímo z našeho jídelního lístku v Praze 10-Vršovicích, připravováno z čerstvých surovin a pravého indického koření.',
    filters: [
      { id: 'all', label: 'Vše (13)' },
      { id: 'paneer', label: 'Paneer speciality (7)' },
      { id: 'classic', label: 'Klasická zelenina a dal (6)' },
      { id: 'spicy', label: 'Středně a více pálivé' },
      { id: 'dairyfree', label: 'Bez uvedeného mléka' },
    ],
    allergenPrefix: 'Alergeny',
    chefPick: 'Oblíbené',
    spiceLabel: 'Pálivost',
    menuFootNote:
      'Alergeny: 7 = Mléko a mléčné výrobky · 8 = Skořápkové plody (kešu). Zeptejte se také na Zest Tandoori Platter, Garlic Naan a Honey Chilli Potato.',

    experienceEyebrow: 'Služby a pohodlí',
    experienceTitle: 'Vřelá pohostinnost po celý den',
    experienceCards: [
      { title: 'Možnosti služeb', itemsKey: 'services' },
      { title: 'Celodenní nabídka', itemsKey: 'dining' },
      { title: 'Interiér a sezení', itemsKey: 'seating' },
      { title: 'Snadné platby', itemsKey: 'payments' },
    ],

    reviewsEyebrow: 'Hlasy hostů',
    reviewsTitle: '4,8 hvězdičky od 77 hostů',
    reviewsSub:
      'Skutečná hodnocení a nejčastěji zmiňovaná témata z Map Google.',
    ownerResponseLabel: 'Odpověď majitele',
    topicsTitle: 'Nejčastěji zmiňováno v recenzích',
    readMoreOnMaps: 'Zobrazit všech 77 recenzí na Googlu',

    bookEyebrow: 'Rezervace stolu',
    bookTitle: 'Rezervujte přes WhatsApp',
    bookSub:
      'Vyberte datum, čas a počet osob — WhatsApp se okamžitě otevře s připravenou zprávou pro +420 733 647 160.',
    namePlaceholder: 'Vaše celé jméno',
    dateLabel: 'Datum',
    timeLabel: 'Čas',
    guestsLabel: 'Hosté',
    guestWord: 'osob',
    notePlaceholder: 'Poznámka (např. ostrost, oslava, dětská židlička)',
    sendWa: 'Potvrdit přes WhatsApp',
    waIntro:
      'Dobrý den! Rád(a) bych rezervoval(a) stůl v Zest Junction Indian Restaurant (Praha 10-Vršovice).',
    waFields: ['Jméno', 'Datum', 'Čas', 'Počet osob', 'Poznámka'],

    visitEyebrow: 'Kde nás najdete',
    visitTitle: 'Navštivte nás ve Vršovicích',
    addressLabel: 'Adresa',
    plusCodeLabel: 'Plus Code',
    hoursLabel: 'Otevírací doba',
    hoursValue: 'Otevřeno denně · Do 22:00',
    phoneLabel: 'Telefon',
    priceTitle: 'Průměrná útrata',
    directionsBtn: 'Trasa v Mapách',
    callBtn: 'Zavolat do restaurace',

    footerNote:
      'Zest Junction Indian Restaurant · Moskevská 415/1, 101 00 Praha 10-Vršovice, Česko',
  },
}
