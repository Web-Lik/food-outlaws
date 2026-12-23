/* ============================================================================
   FOOD OUTLAWS (@atfols) — DONNÉES DE LA PAGE
   Tout le texte modifiable est ici : marque, duel, carte, tacos à composer.
   Prix = carte officielle du restaurant (posters). Jamais les prix Glovo.

   IMAGES EN ATTENTE (pas encore fournies, non référencées pour éviter les
   images cassées) : merguez-ai.jpg, bowl-ai.jpg, sides-ai.jpg, flan-ai.jpg,
   stel-ai.jpg et l'affiche « guilty sides ». Voir README.md.
   ========================================================================== */

/* ----------------------------------------------------------------------------
   MARQUE & CONTACT
   - whatsapp : numéro sans « + » ni espaces pour wa.me (212 + numéro sans 0)
   - phoneHref : lien tel: avec le « + » pour les appels
   -------------------------------------------------------------------------- */
export const BRAND = {
  name: 'Food Outlaws',
  city: 'Fès',
  addressLine1: '20 Lot Ouafae 5',
  addressLine2: 'Route de Sefrou, Fès',
  phoneDisplay: '(212) 05357-42546',
  phoneHref: 'tel:+212535742546',
  whatsapp: '212535742546',
  instagram: 'https://www.instagram.com/atfols/',
  instagramLabel: '@atfols',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Food%20Outlaws%2C%2020%20Lot%20Ouafae%205%2C%20Route%20de%20Sefrou%2C%20F%C3%A8s',
  ratingValue: '4,1/5',
  ratingCount: '317 avis Google',
  /* Lien WhatsApp avec message pré-rempli */
  wa(message) {
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(message)}`;
  },
};

/* ----------------------------------------------------------------------------
   DUEL — TEAM EL BANDIDO OU TEAM EL PATRÓN ?
   Photos retouchées (IA) des deux best-sellers.
   -------------------------------------------------------------------------- */
export const DUEL = {
  bandido: {
    id: 'bandido',
    name: 'El Bandido',
    price: 43,
    bread: 'Pain ciabatta',
    photo: './images/el-bandido.jpg',
    position: '50% 42%',
    alt: 'El Bandido coupé en deux : pain ciabatta garni de poulet frit épicé, de dinde fumée et de sauce fromagère coulante, servi avec des frites.',
    ingredients: [
      'Pain ciabatta',
      'Poulet frit épicé',
      'Dinde fumée',
      'Sauce fromagère',
      'Sauce smoky maison',
      'Cornichons',
    ],
    orderMessage:
      'Salut Food Outlaws ! Team El Bandido pour moi : je veux un El Bandido (43 DH).',
  },
  patron: {
    id: 'patron',
    name: 'El Patrón',
    price: 44,
    bread: 'Pain ciabatta',
    photo: './images/el-patron.jpg',
    position: '50% 46%',
    alt: 'El Patrón : pain ciabatta garni de kebab de poulet, de dinde fumée, de sauce fromagère et de jalapeños, avec des potatoes et des sauces.',
    ingredients: [
      'Pain ciabatta',
      'Kebab poulet',
      'Dinde fumée',
      'Sauce fromagère',
      'Sauce kebab maison',
      'Iceberg',
      'Jalapeños',
      'Cornichons',
    ],
    orderMessage:
      'Salut Food Outlaws ! Team El Patrón pour moi : je veux un El Patrón (44 DH).',
  },
};

/* ----------------------------------------------------------------------------
   WRAPS & SANDWICHS (poster)
   -------------------------------------------------------------------------- */
export const WRAPS = {
  option: 14,
  poster: './images/poster-wraps.png',
  posterAlt:
    "Affiche du restaurant : wraps et sandwichs. El Crispo 35 DH, El Beebo 40 DH, El Bandido 43 DH, El Patrón 44 DH, option frites et boisson +14 DH.",
  items: [
    {
      name: 'El Crispo',
      price: 35,
      desc: 'Tortilla, poulet frit épicé, sauce blanche, sauce fromagère, oignons, tomates, salade, cornichons.',
      tag: '',
    },
    {
      name: 'El Beebo',
      price: 40,
      desc: 'Tortilla, viande hachée de bœuf, sauce blanche, sauce fromagère, oignons, tomates, salade, cornichons.',
      tag: '',
    },
    {
      name: 'El Bandido',
      price: 43,
      desc: 'Pain ciabatta, poulet frit épicé, dinde fumée, sauce fromagère, sauce smoky maison, cornichons.',
      tag: 'Best-seller',
    },
    {
      name: 'El Patrón',
      price: 44,
      desc: 'Pain ciabatta, kebab poulet, dinde fumée, sauce fromagère, sauce kebab maison, iceberg, jalapeños, cornichons.',
      tag: 'Best-seller',
    },
  ],
};

/* ----------------------------------------------------------------------------
   TACOS 450 GR (poster) — triés par prix croissant
   -------------------------------------------------------------------------- */
export const TACOS_450 = {
  optionMenu: 14,
  optionCheese: 8,
  poster: './images/poster-tacos-450.png',
  posterAlt:
    "Affiche du restaurant : tacos 450 gr. Original 35 DH, Mixta 42 DH, Texano 41 DH, El Diablo 48 DH, El Suizo 41 DH, El Oriental 39 DH, El Kentucky 49 DH.",
  items: [
    {
      name: 'Original',
      price: 35,
      desc: 'Escalope de poulet, dinde fumée.',
    },
    {
      name: 'El Oriental',
      price: 39,
      desc: 'Trio saucisses, dinde, poulet, merguez.',
    },
    {
      name: 'El Suizo',
      price: 41,
      desc: 'Nuggets, cordon bleu, sélection de fromages.',
    },
    {
      name: 'Texano',
      price: 41,
      desc: 'Nuggets, potatoes, onion rings.',
    },
    {
      name: 'Mixta',
      price: 42,
      desc: 'Poulet, viande hachée, jambon.',
    },
    {
      name: 'El Diablo',
      price: 48,
      desc: 'Kebab poulet, jambon, sauce au fromage, cornichons, jalapeños, sauces froides.',
      photo: './images/el-diablo.jpg',
      position: '50% 45%',
      photoAlt:
        'Tacos El Diablo coupé, tenu à la main : viande, fromage fondu coulant, cornichons et sauce.',
    },
    {
      name: 'El Kentucky',
      price: 49,
      desc: 'Spicy fried chicken, jambon, sauce au fromage, cornichons, sauces froides au choix.',
      photo: './images/el-kentucky.jpg',
      position: '50% 40%',
      photoAlt:
        'Tacos El Kentucky coupé : poulet frit épicé croustillant, fromage fondu et cornichons, avec des potatoes en arrière-plan.',
    },
  ],
};

/* ----------------------------------------------------------------------------
   FRENCH TACOS À COMPOSER (poster)
   sizes : index de prix 0 = S, 1 = M, 2 = L, 3 = XL
   meats : prices = [S, M, L, XL]
   -------------------------------------------------------------------------- */
export const TACOS_SIZES = [
  { id: 'S', weight: '250 gr', meats: 1, label: '1 viande' },
  { id: 'M', weight: '350 gr', meats: 1, label: '1 viande' },
  { id: 'L', weight: '650 gr', meats: 2, label: '2 viandes' },
  { id: 'XL', weight: '950 gr', meats: 3, label: '3 viandes' },
];

export const TACOS_MEATS = [
  { name: 'Blanc poulet', prices: [25, 30, 54, 82] },
  { name: 'Chicken nuggets', prices: [25, 30, 54, 82] },
  { name: 'Cordon bleu', prices: [25, 30, 54, 82] },
  { name: 'Kefta volaille', prices: [25, 30, 54, 82] },
  { name: 'Kefta bovine', prices: [27, 36, 56, 86] },
  { name: 'Trio saucisses', prices: [27, 36, 56, 86] },
  { name: 'Viandes mixtes', prices: [27, 36, 56, 86] },
  { name: 'Kebab poulet', prices: [27, 36, 56, 86] },
];

export const TACOS_SAUCES = [
  'Algérienne',
  'Tunisienne',
  'Marocaine',
  'Samouraï',
  'Harissa',
  'Biggy burger',
  'Andalouse',
  'Buffalo tasty',
  'Blanche',
  'Barbecue',
  'Tartare',
  'Pita-kebab',
  'Cheezy easy',
];

export const TACOS_EXTRAS = [
  { name: 'Dinde fumée', price: 5 },
  { name: 'Portion viande', price: 13 },
  { name: 'Cornichon', price: 4 },
  { name: 'Jalapeño', price: 4 },
  { name: 'Onion rings', price: 5 },
  { name: 'Gouda', price: 8 },
  { name: 'Kiri', price: 3 },
];

/* Règles du composeur */
export const TACOS_RULES = {
  includedSauces: 1 /* première sauce incluse */,
  extraSauce: 3 /* chaque sauce en plus : +3 DH */,
  menuOption: 14 /* frites et boisson */,
  poster: './images/poster-french-tacos.png',
  posterAlt:
    "Affiche du restaurant : french tacos à composer. Tailles S 250 gr, M 350 gr, L 650 gr, XL 950 gr, viandes, 13 sauces et suppléments.",
};

/* ----------------------------------------------------------------------------
   GUILTY SIDES (poster à venir : guilty sides)
   -------------------------------------------------------------------------- */
export const SIDES = [
  {
    name: 'Onion rings',
    tiers: [
      { qty: '6 pcs', price: 14 },
      { qty: '12 pcs', price: 26 },
      { qty: '18 pcs', price: 37 },
    ],
  },
  {
    name: 'Camembert croq',
    tiers: [
      { qty: '4 pcs', price: 25 },
      { qty: '8 pcs', price: 44 },
      { qty: '12 pcs', price: 64 },
    ],
  },
  {
    name: 'Crispy chicken tenders',
    tiers: [
      { qty: '3 pcs', price: 37 },
      { qty: '6 pcs', price: 67 },
      { qty: '9 pcs', price: 97 },
    ],
  },
  {
    name: 'Thin-cut fries',
    tiers: [
      { qty: 'Medium', price: 11 },
      { qty: 'Large', price: 18 },
      { qty: 'X-Large', price: 27 },
    ],
  },
  {
    name: 'Mozza sticks / Chicken nuggets',
    tiers: [
      { qty: '4 pcs', price: 22 },
      { qty: '8 pcs', price: 40 },
      { qty: '12 pcs', price: 56 },
    ],
  },
  {
    name: 'Potato wedges',
    tiers: [
      { qty: 'Medium', price: 13 },
      { qty: 'Large', price: 23 },
      { qty: 'X-Large', price: 34 },
    ],
  },
];

/* ----------------------------------------------------------------------------
   LOADED FRIES (poster)
   -------------------------------------------------------------------------- */
export const LOADED = {
  note: 'Trio saucisses, dinde fumée, onion rings, sauce fromagère et sauces froides au choix.',
  poster: './images/poster-loaded-fries.png',
  posterAlt:
    "Affiche du restaurant : loaded fries. Chicken Fry Original 55/95 DH, Beef Loaded 59/99 DH, Sausage Melt 59/99 DH, Nuggets Volcano 49/85 DH, Double Beef & Sausage 59/99 DH, Crunchy Mix 49/85 DH.",
  items: [
    { name: 'Chicken Fry Original', l: 55, xl: 95 },
    { name: 'Beef Loaded', l: 59, xl: 99 },
    { name: 'Sausage Melt', l: 59, xl: 99 },
    { name: 'Nuggets Volcano', l: 49, xl: 85 },
    { name: 'Double Beef & Sausage', l: 59, xl: 99 },
    { name: 'Crunchy Mix', l: 49, xl: 85 },
  ],
};

/* ----------------------------------------------------------------------------
   STEL CHICKEN
   -------------------------------------------------------------------------- */
export const STEL = {
  takeaway: 180,
  dineIn: 210,
  includes: [
    '11 chicken tenders',
    'Grande frite salée ou épicée',
    '4 sauces 100 ml',
    'Coca-Cola 1,5 L offerte',
  ],
};

/* ----------------------------------------------------------------------------
   BOWLS, DESSERTS & BOISSONS (pas de prix pour bowls et desserts)
   -------------------------------------------------------------------------- */
export const BOWLS = {
  title: 'Bowls',
  line: 'Bowl L ou XL',
  desc: 'Poulet, bœuf ou saucisses.',
  note: 'Prix en restaurant',
};

export const DESSERTS = {
  title: 'Desserts',
  items: ['Cheesecake', 'Flan vénézuélien'],
  note: 'Prix en restaurant',
};

export const DRINKS = {
  title: 'Boissons',
  price: 15,
  note: 'Canettes 25 cl',
  items: [
    'Coca',
    'Zero',
    'Sprite',
    'Fanta Citron',
    'Fanta Orange',
    "Pom's Pomme",
    'Hawaï Tropical',
  ],
};

/* ----------------------------------------------------------------------------
   MESSAGES WHATSAPP PRÉ-REMPLIS
   -------------------------------------------------------------------------- */
export const WA_MESSAGES = {
  order: 'Salut Food Outlaws ! Je voudrais passer une commande.',
  stel: `Salut Food Outlaws ! Je voudrais réserver un Stel Chicken (${STEL.takeaway} DH à emporter / ${STEL.dineIn} DH sur place).`,
};
