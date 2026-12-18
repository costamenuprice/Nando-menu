import { MENU_CATEGORIES } from './menu';

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; badge?: string }[];
}

export const SITE_INFO = {
  brandName: "Nando's Menu UK",
  shortName: "Nando's Menu",
  domain: 'https://nandomenu.co.uk',
  year: 2026,
  currency: '£',
  email: 'nandosmenu38@gmail.com',
  officialSite: 'https://www.nandos.co.uk',
  disclaimer:
    "Independent Nando's UK menu, price, calorie, and allergen guide. Not officially affiliated with Nando's; food orders are handled only via official Nando's UK channels.",
};

export const HEADER_NAV: NavItem[] = [
  {
    label: 'Home',
    href: '/',
    children: MENU_CATEGORIES.map((category) => ({
      label: category.shortTitle,
      href: category.route,
    })),
  },
  { label: 'Christmas Menu', href: '/christmas-festive-menu/' },
  { label: 'Nutrition Calculator', href: '/nutrition-calculator/' },
  { label: 'Locations', href: '/locations/' },
  {
    label: 'Guides',
    href: '/nandos-nutrition/',
    children: [
      { label: 'Nando\'s Nutrition & Meal Finder', href: '/nandos-nutrition/' },
      { label: 'Allergen Guide', href: '/allergen-menu/' },
      { label: 'Spice Levels Explained', href: '/nandos-spice-levels/' },
      { label: 'Gluten-Free Picks', href: '/nandos-gluten-free-menu/' },
      { label: 'Breakfast Menu', href: '/breakfast-menu/' },
      { label: 'Is Nando\'s Halal?', href: '/is-nandos-halal/' },
      { label: 'Takeaway Guide', href: '/nandos-takeaway-menu/' },
      { label: 'Opening Hours', href: '/nandos-opening-hours/' },
      { label: 'Secret Menu Hacks', href: '/nandos-secret-menu/' },
    ],
  },
  { label: 'About', href: '/about-nandos-menu-uk/' },
  {
    label: 'Contact',
    href: '/contact-us/',
    children: [
      { label: 'Contact & Updates', href: '/contact-us/' },
      { label: 'Privacy Policy', href: '/privacy-policy/' },
      { label: 'Terms of Use', href: '/terms-and-conditions/' },
      { label: 'Disclaimer', href: '/disclaimer/' },
      { label: 'Credits & Sources', href: '/credits/' },
    ],
  },
];

export const FOOTER_MENU_LINKS = MENU_CATEGORIES.map((category) => ({
  label: category.shortTitle,
  href: category.route,
}));

export const FOOTER_COLUMNS = [
  {
    title: 'Tools',
    links: [
      { label: 'Calorie Calculator', href: '/nutrition-calculator/' },
      { label: 'Nando\'s Nutrition', href: '/nandos-nutrition/' },
      { label: 'Allergen Menu', href: '/allergen-menu/' },
      { label: 'Find a Branch', href: '/locations/' },
      { label: 'Opening Hours', href: '/nandos-opening-hours/' },
      { label: 'Is Nando\'s Halal?', href: '/is-nandos-halal/' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'Christmas Menu', href: '/christmas-festive-menu/' },
      { label: 'Spice Levels', href: '/nandos-spice-levels/' },
      { label: 'Gluten-Free', href: '/nandos-gluten-free-menu/' },
      { label: 'Breakfast Menu', href: '/breakfast-menu/' },
      { label: 'Takeaway', href: '/nandos-takeaway-menu/' },
      { label: 'Secret Menu', href: '/nandos-secret-menu/' },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms of Use', href: '/terms-and-conditions/' },
  { label: 'DMCA Notice', href: '/dmca-policy/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
  { label: 'Credits', href: '/credits/' },
];

// The six levels on Nando's official UK PERi-ometer, in the order Nando's lists them
// (checked 2026-12-04). Nando's publishes no calories per baste and no Scoville numbers,
// so none are stored here. `level` is a relative 0-4 heat bar; null = not published (PERi-Tamer).
export interface HeatLevel {
  id: string;
  name: string;
  level: number | null;
  heat: string;
  color: string;
  profile: string;
}

export const HEAT_LEVELS: HeatLevel[] = [
  {
    id: 'plain',
    name: 'Plain...ish',
    level: 0,
    heat: 'No added heat',
    color: '#7A716A',
    profile: 'No chilli basted on, but the chicken is still marinated, so it is not completely plain.',
  },
  {
    id: 'lemon-herb',
    name: 'Lemon & Herb',
    level: 1,
    heat: 'Mild',
    color: '#C7920E',
    profile: 'Mostly lemon and herb flavour with very little chilli.',
  },
  {
    id: 'peri-tamer',
    name: 'PERi-Tamer',
    level: null,
    heat: 'Not published',
    color: '#B4690E',
    profile: "Nando's calls it its secret spice and does not publish its recipe or heat. Ask staff if unsure.",
  },
  {
    id: 'medium',
    name: 'Medium',
    level: 2,
    heat: 'Middle',
    color: '#E06D1B',
    profile: 'The middle of the scale: a noticeable chilli kick that most people can handle.',
  },
  {
    id: 'hot',
    name: 'Hot',
    level: 3,
    heat: 'Hot',
    color: '#C8102E',
    profile: 'Clear chilli heat that builds as you eat.',
  },
  {
    id: 'extra-hot',
    name: 'Extra Hot',
    level: 4,
    heat: 'Hottest standard level',
    color: '#7F1D1D',
    profile: 'The top of the everyday PERi-ometer: strong, lasting heat.',
  },
];

export const HOMEPAGE_FAQS = [
  {
    question: "Is Nando's halal?",
    answer:
      "Not every branch. Selected UK restaurants serve halal chicken (Nando's official list has more than 100), and the rest do not. Halal branches include Baker Street, Kilburn, Whitechapel, Wembley, Stratford, Birmingham Broad Street, Leicester, Nottingham, Manchester Oxford Road, Bradford, Huddersfield, Glasgow Springfield Quay and Cardiff. Check nandos.co.uk/halal before you go.",
  },
  {
    question: 'What are typical opening and closing times?',
    answer:
      'Standard high street restaurants open around 11:30 AM and close between 10:00 PM and 11:00 PM Sunday to Thursday, often staying open until 11:30 PM on Fridays and Saturdays. Gatwick South Terminal opens at 4:00 AM and is the only UK branch serving a breakfast menu.',
  },
  {
    question: 'Which meals work best for high-protein or macro tracking?',
    answer:
      'Lean grilled cuts give the strongest protein-to-calorie ratio: Chicken Butterfly delivers 59.3g protein at 332 kcal, 1/4 Chicken gives 39.3g protein at 289 kcal, and 4 Boneless Thighs provide 85.5g protein at 706 kcal. Pair them with Tenderstem® Broccoli (32 kcal) or Regular Spicy Rice (246 kcal).',
  },
  {
    question: 'Are there gluten-free meals for Coeliac diners?',
    answer:
      'All plain bone-in chicken cuts, Chicken Butterfly, Wings, PERi-Salted Chips, Spicy Rice, Macho Peas, and Corn on the Cob contain no gluten ingredients in their recipes. Because grills and fryers are shared, inform the restaurant manager before ordering so extra prep precautions can be taken.',
  },
  {
    question: 'How does the 20% NHS & Emergency Services discount work?',
    answer:
      'Rather than using third-party discount cards, NHS, Police, Fire, Ambulance, and Armed Forces staff can claim 20% off (up to £4.00 maximum saving per visit) directly at the till by showing valid photo work ID or an MOD90 card.',
  },
  {
    question: 'Are delivery app prices higher than dine-in or Click & Collect?',
    answer:
      'Yes. Click & Collect through official channels matches standard eat-in menu prices, while third-party apps such as Deliveroo, Uber Eats, and Just Eat typically apply slightly higher item pricing plus delivery and service fees. Bottomless drinks and frozen yoghurt are eat-in only.',
  },
  {
    question: 'What vegan and plant-based options are on the menu?',
    answer:
      'Plant-based mains include The Great Imitator Wrap made with pea-protein strips, Spiced Chickpea burgers/pittas/wraps/bowls, and Hearty Bowl. Vegan sides and starters include Houmous with PERi-PERi Drizzle, Spicy Mixed Olives, PERi-Salted Chips, Spicy Rice, Tenderstem® Broccoli, Rainbow Slaw, Garlic PERinaise, and Mango Gelado.',
  },
];
