export interface BreakfastItem {
  id: string;
  name: string;
  /** Gatwick airport price, June 2026 menu. */
  price: string;
  priceNum: number;
  /** Lowest figure where the egg choice changes it (poached). */
  calories: number;
  /** Shown when the egg choice changes the calories. */
  kcalNote?: string;
  description: string;
  image: string;
  dietary?: 'veg' | 'vegan';
}

// Source: Nando's Gatwick breakfast menu PDF "21339 Gatwick Breakfast_Update_FA", printed
// 16 June 2026 (VAT update), read on 2026-12-05. Airport prices, higher than high street.
export const BREAKFAST_MENU_SOURCE = {
  label: "Nando's Gatwick breakfast menu, printed 16 June 2026",
  checked: '5 December 2026',
};

export const BREAKFAST_BRANCHES = [
  {
    name: 'London Gatwick Airport (South Terminal, airside)',
    hours: 'Opens 4:00 AM · breakfast reported around 4:55 to 10:30 AM',
    notes: 'Breakfast times have changed over the years, so check the official branch page before you travel.',
  },
];

// Ids are kept from the old list so existing dish page URLs keep working.
export const BREAKFAST_ITEMS: BreakfastItem[] = [
  {
    id: 'the-works',
    name: 'The Big Breakfast',
    price: '£15.95',
    priceNum: 15.95,
    calories: 1067,
    kcalNote: 'Poached 1,067 kcal, fried 1,197 kcal, scrambled 1,123 kcal',
    description: 'Flame grilled chicken sausage with eggs your way, grilled tomatoes, mushrooms, baked beans and two hash browns, finished with PERi-Salt and chives.',
    image: '/images/breakfast/the-works.webp',
  },
  {
    id: 'vegetarian-breakfast',
    name: 'The Big Veggie Breakfast',
    price: '£15.95',
    priceNum: 15.95,
    calories: 1112,
    kcalNote: 'Poached 1,112 kcal, fried 1,277 kcal, scrambled 1,173 kcal',
    description: 'Grilled halloumi with eggs your way, grilled tomatoes, mushrooms, avocado, baked beans and two hash browns, finished with PERi-Salt and chives.',
    image: '/images/breakfast/vegetarian-breakfast.webp',
    dietary: 'veg',
  },
  {
    id: 'the-daybreaker',
    name: 'The Daybreaker',
    price: '£14.50',
    priceNum: 14.5,
    calories: 1035,
    description: 'Chicken sausage stacked with a fried egg and two hash browns in a Portuguese roll with Churrasco PERinaise and PERi-tomato relish.',
    image: '/images/breakfast/the-daybreaker.webp',
  },
  {
    id: 'sausage-egg-roll',
    name: 'Sausage & Fried Egg Roll',
    price: '£10.25',
    priceNum: 10.25,
    calories: 626,
    description: 'Chicken sausage grilled in your chosen spice with a fried egg in a Portuguese roll with lightly spiced yoghurt mayo.',
    image: '/images/breakfast/sausage-egg-roll.webp',
  },
  {
    id: 'veggie-roll',
    name: 'Veggie Breakfast Roll',
    price: '£10.25',
    priceNum: 10.25,
    calories: 648,
    description: 'Grilled halloumi, tomato, smashed avocado and chilli jam in a Portuguese roll with lightly spiced yoghurt mayo.',
    image: '/images/breakfast/veggie-roll.webp',
    dietary: 'veg',
  },
  {
    id: 'chicken-benedict',
    name: 'Chicken Benedict',
    price: '£15.95',
    priceNum: 15.95,
    calories: 585,
    kcalNote: 'Without chicken: 482 kcal, £11.25',
    description: 'Pulled chicken, two poached eggs and wilted spinach on an English muffin with chilli jam, PERi-Hollandaise, PERi-Salt and chives.',
    image: '/images/breakfast/chicken-benedict.webp',
  },
  {
    id: 'sunrise-egg-wrap',
    name: 'Sunrise Egg Wrap',
    price: '£10.50',
    priceNum: 10.5,
    calories: 595,
    description: 'Scrambled eggs with melted cheddar, spinach, semi dried tomatoes and chilli jam in a wrap.',
    image: '/images/breakfast/sunrise-egg-wrap.webp',
    dietary: 'veg',
  },
  {
    id: 'buttermilk-pancakes',
    name: 'Buttermilk Pancakes',
    price: '£10.50',
    priceNum: 10.5,
    calories: 489,
    kcalNote: 'Add honey 133 kcal or maple syrup 108 kcal',
    description: 'A stack of three pancakes with banana, blueberries and honey or maple syrup on the side.',
    image: '/images/breakfast/buttermilk-pancakes.webp',
    dietary: 'veg',
  },
  {
    id: 'pastel-de-nata',
    name: 'Pastel de Nata',
    price: '£2.95',
    priceNum: 2.95,
    calories: 224,
    kcalNote: 'Box of 4 for £9.00',
    description: 'A Portuguese custard tart in flaky pastry, baked in the restaurant each day.',
    image: '/images/breakfast/pastel-de-nata.webp',
    dietary: 'veg',
  },
  {
    id: 'all-butter-croissant',
    name: 'All-Butter Croissant',
    price: '£4.50',
    priceNum: 4.5,
    calories: 303,
    kcalNote: 'Add honey 133 kcal or jam 95 kcal',
    description: 'A butter croissant served with butter, honey or strawberry or blackcurrant jam.',
    image: '/images/breakfast/all-butter-croissant.webp',
    dietary: 'veg',
  },
];

// Other dishes on the same menu (no photo or dish page of their own).
export const BREAKFAST_MORE = [
  { name: 'Sausage Breakfast Roll', price: '£8.95', kcal: '505 kcal', group: 'Breakfast rolls' },
  { name: 'PERi-Powered Avo Toast', price: '£14.00', kcal: '425 kcal', group: 'Classics' },
  { name: 'Eggs on Toast', price: '£10.25', kcal: '600 to 690 kcal', group: 'Classics' },
  { name: 'Banana & Blueberry Porridge (made with Oatly)', price: '£6.75', kcal: '417 kcal', group: 'Classics' },
  { name: 'Toast (two slices)', price: '£4.50', kcal: '444 kcal', group: 'Classics' },
  { name: 'Chocolate Twist', price: '£4.50', kcal: '309 kcal', group: 'Sweet treats' },
  { name: 'Hash Browns with chilli jam', price: '£4.50', kcal: '306 kcal', group: 'Extras' },
  { name: 'Grilled Halloumi Cheese', price: '£2.95', kcal: '266 kcal', group: 'Extras' },
  { name: 'Baked Beans', price: '£2.60', kcal: '74 kcal', group: 'Extras' },
  { name: 'Mushrooms', price: '£2.75', kcal: '187 kcal', group: 'Extras' },
  { name: 'Grilled Tomato', price: '£2.75', kcal: '54 kcal', group: 'Extras' },
  { name: '1/2 Avocado', price: '£2.50', kcal: '171 kcal', group: 'Extras' },
  { name: 'Nandinos breakfast (main and drink)', price: '£6.95', kcal: 'From 300 kcal', group: 'Kids' },
  { name: 'Latte', price: '£4.45', kcal: '83 kcal (oat 113)', group: 'Hot drinks' },
  { name: 'Americano', price: '£4.25', kcal: '0 kcal', group: 'Hot drinks' },
  { name: 'Everyday Brew tea', price: '£4.25', kcal: '16 kcal', group: 'Hot drinks' },
  { name: 'Hot Chocolate', price: '£4.45', kcal: '185 kcal', group: 'Hot drinks' },
  { name: 'Orange Juice (295ml)', price: '£4.50', kcal: '124 kcal', group: 'Cold drinks' },
];

// Nando's UK 2025 festive menu (launched 18 Nov 2025, limited time). Names only:
// prices and recipes were not captured, so none are shown.
export const FESTIVE_2025_ITEMS = [
  { name: 'The Total Sleigh', type: 'Festive burger' },
  { name: 'Bubble & Squeak Croquettes', type: 'Festive starter' },
  { name: 'Warm Chocolate Orange Brownie', type: 'Festive dessert' },
];

// Bottles sold in restaurants, as listed on Nando's own order menu (Manchester Printworks
// collection, checked 2026-12-04). Calories are the figures Nando's shows next to each bottle.
export const COOK_AT_HOME_ITEMS = [
  { name: 'Lemon & Herb PERi-PERi Sauce (125g)', price: '£2.25', calories: 8 },
  { name: 'Medium PERi-PERi Sauce (125g)', price: '£2.25', calories: 9 },
  { name: 'Hot PERi-PERi Sauce (125g)', price: '£2.25', calories: 9 },
  { name: 'Garlic PERi-PERi Sauce (125g)', price: '£2.25', calories: 10 },
  { name: 'PERinaise Mild (265g)', price: '£1.90', calories: 46 },
  { name: 'PERi-PERi Salt (70g)', price: '£2.50', calories: 114 },
];

// Each hack lists MENU_ITEMS ids (repeat an id for two portions); the page adds up
// live prices and kcal, so totals stay in step with menu.ts.
export interface SecretMenuHack {
  title: string;
  items: string[];
  tip: string;
}

export const SECRET_MENU_HACKS: SecretMenuHack[] = [
  {
    title: 'Rice Stuffed Chicken Burrito',
    items: ['grilled-chicken-wrap', 'spicy-rice', 'cheddar-cheese-extra', 'garlic-perinaise-dip'],
    tip: 'Spoon the Spicy Rice, Cheddar and Garlic PERinaise inside the wrap at your table.',
  },
  {
    title: 'Garlic Cheese Loaded Fries',
    items: ['peri-salted-chips', 'cheddar-cheese-extra', 'cheddar-cheese-extra', 'garlic-perinaise-dip'],
    tip: 'Lay the Cheddar over hot chips, then finish with Garlic PERinaise.',
  },
  {
    title: 'Sweet and Spicy Pineapple Sunset',
    items: ['sunset-burger', 'grilled-pineapple', 'chilli-jam'],
    tip: 'Sweet pineapple and Chilli Jam work well with Hot or Extra Hot chicken.',
  },
  {
    title: 'High Protein Gym Plate',
    items: ['chicken-butterfly', 'grilled-chicken-breast-extra', 'long-stem-broccoli'],
    tip: 'About 90g of protein with very few carbs.',
  },
  {
    title: 'Gravy and Cheese Chip Bowl',
    items: ['peri-salted-chips', 'peri-chicken-gravy', 'cheddar-cheese-extra'],
    tip: 'Pour the gravy over the Cheddar so it melts into the chips.',
  },
  {
    title: 'Avocado Halloumi Fino',
    items: ['fino-pitta', 'half-avocado'],
    tip: 'Slice the avocado into the pitta with the halloumi and chicken.',
  },
  {
    title: 'Pastel de Nata Soft Swirl Bowl',
    items: ['one-pastel-de-nata', 'bottomless-soft-swirl'],
    tip: 'Break the tart into the frozen yoghurt. The bottomless tub is for eating in.',
  },
];

export const ALLERGEN_NAMES = [
  'Celery',
  'Cereals containing Gluten',
  'Crustaceans',
  'Eggs',
  'Fish',
  'Lupin',
  'Milk',
  'Molluscs',
  'Mustard',
  'Nuts',
  'Peanuts',
  'Sesame',
  'Soya',
  'Sulphites',
];

export interface AllergenRow {
  category: string;
  item: string;
  contains: string;
  mayContain: string;
}

export const ALLERGEN_ROWS: AllergenRow[] = [
  { category: 'Chicken Mains', item: '1/4, 1/2, Whole Chicken, Butterfly, Thighs & Wings', contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  { category: 'Chicken Mains', item: 'Pulled Chicken', contains: 'None', mayContain: 'Milk' },
  { category: 'Chicken Mains', item: 'Chicken Livers & Portuguese Roll', contains: 'Gluten (Wheat)', mayContain: 'Milk, Soya' },
  { category: 'Burgers, Pittas & Wraps', item: 'Grilled / Double Chicken Burger', contains: 'Gluten, Eggs, Celery', mayContain: 'Soya, Milk' },
  { category: 'Burgers, Pittas & Wraps', item: 'Grilled / Double Chicken Pitta', contains: 'Gluten, Milk, Eggs', mayContain: 'Soya' },
  { category: 'Burgers, Pittas & Wraps', item: 'Grilled / Double Chicken Wrap', contains: 'Gluten', mayContain: 'Milk' },
  { category: 'Burgers, Pittas & Wraps', item: 'Fino Pitta / Sunset Burger', contains: 'Gluten, Milk, Eggs', mayContain: 'Soya, Mustard' },
  { category: 'Burgers, Pittas & Wraps', item: 'Beanie Burger / Wrap / Pitta', contains: 'Gluten, Milk, Eggs, Soya', mayContain: 'Sesame' },
  { category: 'Burgers, Pittas & Wraps', item: 'The Great Imitator Wrap (PERi-Plant)', contains: 'Gluten (Wheat)', mayContain: 'Soya, Milk' },
  { category: 'Nandinos (Kids)', item: 'Cucumber Sticks', contains: 'None', mayContain: 'None' },
  { category: 'Nandinos (Kids)', item: 'Nandinos Spicy Rice', contains: 'None', mayContain: 'Almonds, Cashews, Pistachios, Peanuts, Sesame, Milk' },
  { category: 'Nandinos (Kids)', item: 'Nandino Mac & Cheese', contains: 'Milk, Gluten, Mustard', mayContain: 'Soya' },
  { category: 'Nandinos (Kids)', item: 'Nandino Little Pitta', contains: 'Gluten, Milk, Celery', mayContain: 'Soya' },
  { category: 'Nandinos (Kids)', item: 'Nandino Burger', contains: 'Gluten, Eggs, Celery', mayContain: 'Soya' },
  { category: 'Sides', item: 'Chips & PERi-Salted Chips', contains: 'None', mayContain: 'None (shared fryers)' },
  { category: 'Sides', item: 'Spicy Rice', contains: 'None', mayContain: 'Nuts, Peanuts, Sesame, Milk' },
  { category: 'Sides', item: 'Rainbow Slaw', contains: 'Mustard', mayContain: 'Milk' },
  { category: 'Sides', item: 'Coleslaw', contains: 'Eggs, Mustard', mayContain: 'None' },
  { category: 'Sides', item: 'Corn on the Cob / Creamy Mash / Loaded Chips', contains: 'Milk', mayContain: 'None' },
  { category: 'Sides', item: 'Garlic Bread', contains: 'Gluten', mayContain: 'Soya' },
  { category: 'Sides', item: 'PERi-Mac & Cheese', contains: 'Milk, Gluten, Mustard', mayContain: 'None' },
  { category: 'Sides', item: 'Hearty Grains', contains: 'Gluten (Barley, Wheat, Spelt)', mayContain: 'Milk' },
  { category: 'Sides', item: 'Macho Peas / Tenderstem® Broccoli / Tomato Salad / Charred Corn', contains: 'None', mayContain: 'Milk' },
  { category: 'Extras & Sauces', item: 'Garlic PERinaise, Churrasco PERinaise, Chilli Jam, PERi-Honey, Drizzle', contains: 'None', mayContain: 'None' },
  { category: 'Extras & Sauces', item: 'PERinaise (Standard)', contains: 'Eggs, Celery', mayContain: 'Mustard' },
  { category: 'Extras & Sauces', item: 'Cheddar Cheese / Grilled Halloumi', contains: 'Milk', mayContain: 'None' },
  { category: 'Extras & Sauces', item: '1/2 Avocado', contains: 'Sulphites (<10 ppm)', mayContain: 'None' },
  { category: 'Extras & Sauces', item: 'Bottled Sauces (Lemon & Herb to Extra Hot)', contains: 'None', mayContain: 'Citrus peel shellac (Lemon & Herb / Extra Hot)' },
  { category: 'Desserts & Drinks', item: 'Choc-A-Lot Cake / Gooey Caramel Cheesecake', contains: 'Milk, Eggs, Gluten, Soya', mayContain: 'Nuts' },
  { category: 'Desserts & Drinks', item: 'Pastel de Nata', contains: 'Milk, Eggs, Gluten', mayContain: 'Soya, Nuts' },
  { category: 'Desserts & Drinks', item: 'Bottomless Soft Swirl', contains: 'Milk', mayContain: 'None' },
  { category: 'Desserts & Drinks', item: 'Mango Gelado', contains: 'None (dairy-free recipe)', mayContain: 'Milk, Eggs, Nuts' },
  { category: 'Desserts & Drinks', item: 'Sagres / Freedom Pils / Beavertown / Camden Pale Ale', contains: 'Gluten (Barley, Wheat)', mayContain: 'None' },
  { category: 'Desserts & Drinks', item: 'Sxollie Cider & All Spier / Levity Wines', contains: 'Sulphites', mayContain: 'None' },
];

export interface ItemAllergenEntry {
  contains: string;
  mayContain: string;
}

export const ITEM_ALLERGENS: Record<string, ItemAllergenEntry> = {
  // Snack Menu
  'loaded-snack-box': { contains: 'Eggs, Mustard (in dip)', mayContain: 'Gluten, Milk, Soya (shared prep)' },
  'snack-3-wings': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'snack-quarter-leg': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },

  // Starters & Appeteasers
  'dare-to-share': { contains: 'Varies by 3 chosen starters', mayContain: 'Check individual starter entries' },
  'cheesy-garlic-pitta': { contains: 'Gluten (Wheat), Milk', mayContain: 'Soya' },
  'halloumi-sticks-dip': { contains: 'Milk', mayContain: 'Gluten, Soya (shared fryer)' },
  'houmous-peri-drizzle': { contains: 'Sesame, Gluten (Pitta)', mayContain: 'Milk, Soya (shared prep)' },
  'sweet-potato-wedges': { contains: 'None', mayContain: 'Shared fryer traces' },
  'spicy-mixed-olives': { contains: 'None', mayContain: 'May contain olive stones' },
  'peri-peri-nuts': { contains: 'Tree Nuts (Almonds, Cashews, Macadamia)', mayContain: 'Peanuts, Sesame, Milk' },
  'halloumi-sticks-peri-honey': { contains: 'Milk', mayContain: 'Shared fryer; check PERi-Honey batch' },

  // PERi-PERi Chicken
  '3-extra-saucy-wings': { contains: 'Eggs, Milk, Mustard', mayContain: 'Gluten, Soya (shared grills)' },
  '5-extra-saucy-wings': { contains: 'Eggs, Milk, Mustard', mayContain: 'Gluten, Soya (shared grills)' },
  '10-extra-saucy-wings': { contains: 'Eggs, Milk, Mustard', mayContain: 'Gluten, Soya (shared grills)' },
  'nandos-x-fanta-wings': { contains: 'Check in-store', mayContain: 'Limited-edition glaze; verify on-site allergen guide' },
  '4-boneless-chicken-thighs': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'chicken-butterfly': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'wings-roulette': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  '10-chicken-wings': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  '3-chicken-wings': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'half-chicken': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'quarter-chicken': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'whole-chicken': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'chicken-livers-roll': { contains: 'Gluten (Wheat)', mayContain: 'Milk, Soya' },
  '5-chicken-wings': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },

  // Burgers, Pittas & Wraps
  'cheesy-chickle-burger': { contains: 'Gluten, Milk, Eggs', mayContain: 'Soya, Mustard, Celery' },
  'fino-pitta': { contains: 'Gluten, Milk, Eggs', mayContain: 'Soya, Mustard' },
  'sunset-burger': { contains: 'Gluten, Milk, Eggs', mayContain: 'Soya, Mustard' },
  'butterfly-burger': { contains: 'Gluten, Eggs', mayContain: 'Milk, Soya' },
  'garlic-churrasco-burger': { contains: 'Gluten, Eggs', mayContain: 'Milk, Soya' },
  'grilled-chicken-wrap': { contains: 'Gluten', mayContain: 'Milk, Soya' },
  'double-chicken-wrap': { contains: 'Gluten', mayContain: 'Milk, Soya' },
  'grilled-chicken-burger': { contains: 'Gluten, Eggs, Celery', mayContain: 'Soya, Milk' },
  'double-chicken-burger': { contains: 'Gluten, Eggs, Celery', mayContain: 'Soya, Milk' },
  'grilled-chicken-pitta': { contains: 'Gluten, Milk, Eggs', mayContain: 'Soya' },
  'double-chicken-pitta': { contains: 'Gluten, Milk, Eggs', mayContain: 'Soya' },
  'super-caesar-wrap': { contains: 'Gluten, Milk, Eggs', mayContain: 'Mustard, Soya' },
  'the-robbo-scotland': { contains: 'Gluten (Wheat), Milk', mayContain: 'Eggs, Soya (Scotland regional special: verify in store)' },

  // Salads & Bowls
  'spicy-rice-bowl': { contains: 'Sesame (base bowl)', mayContain: 'Milk if Halloumi added; Nuts, Peanuts' },
  'caesar-salad': { contains: 'Gluten, Milk, Eggs, Mustard', mayContain: 'Soya (contains no fish)' },
  'mediterranean-salad': { contains: 'Milk (Feta)', mayContain: 'Gluten, Soya (shared prep)' },
  'sol-bowl': { contains: 'Eggs, Mustard, Sulphites', mayContain: 'Milk, Gluten, Sesame' },
  'hearty-bowl': { contains: 'Gluten, Sulphites', mayContain: 'Milk, Soya' },
  'the-big-caesar': { contains: 'Gluten, Milk, Eggs, Mustard', mayContain: 'Soya' },

  // Sharing Platters
  'all-in-platter': { contains: 'Chicken: None / Sides vary', mayContain: 'Milk, Soya, Gluten (shared grills); check side choices' },
  'full-platter': { contains: 'Chicken: None / Sides vary', mayContain: 'Milk, Soya, Gluten (shared grills); check side choices' },
  'boneless-platter': { contains: 'Chicken: None / Sides vary', mayContain: 'Milk, Soya, Gluten (shared grills); check side choices' },
  'family-platter': { contains: 'Chicken: None / Sides vary', mayContain: 'Milk, Soya, Gluten (shared grills); check side choices' },
  'xl-wing-platter': { contains: 'Chicken: None / Sides vary', mayContain: 'Milk, Soya, Gluten (shared grills); check side choices' },

  // Veggie & Vegan Menu
  'mushroom-halloumi-pitta': { contains: 'Gluten (Wheat), Milk', mayContain: 'Soya, Sesame (shared prep)' },
  'great-imitator-wrap': { contains: 'Gluten (Wheat), Soya', mayContain: 'Milk (shared grill prep)' },
  'beanie-burger': { contains: 'Gluten, Milk, Eggs, Soya, Mustard', mayContain: 'Sesame' },
  'beanie-wrap': { contains: 'Gluten, Milk, Eggs, Soya', mayContain: 'Sesame' },
  'beanie-pitta': { contains: 'Gluten, Milk, Eggs, Soya', mayContain: 'Sesame' },
  'spiced-chickpea-pitta': { contains: 'Gluten (Wheat), Sesame', mayContain: 'Soya, Milk (shared prep)' },
  'spiced-chickpea-wrap': { contains: 'Gluten (Wheat), Sesame', mayContain: 'Soya, Milk (shared prep)' },
  'spiced-chickpea-burger': { contains: 'Gluten (Wheat), Sesame', mayContain: 'Soya, Milk (shared prep)' },
  'the-big-cheese': { contains: 'Gluten, Milk, Sulphites', mayContain: 'Soya, Eggs' },
  'spiced-chickpea-bowl': { contains: 'Gluten (Grains), Sesame', mayContain: 'Milk, Soya (verify dressing in-store)' },

  // Nandinos (Kids Menu)
  'nandino-burger': { contains: 'Gluten, Eggs, Celery', mayContain: 'Soya, Milk' },
  'nandino-3-wings': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'nandino-chicken-breast': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'nandino-mac-cheese': { contains: 'Milk, Gluten, Mustard', mayContain: 'Soya' },
  'nandino-little-pitta': { contains: 'Gluten, Milk, Celery', mayContain: 'Soya' },
  'nandino-soft-swirl': { contains: 'Milk', mayContain: 'None' },
  'pip-apple-juice': { contains: 'None', mayContain: 'None' },
  'pip-pineapple-mango': { contains: 'None', mayContain: 'None' },

  // Sides
  'fully-loaded-chips': { contains: 'Milk', mayContain: 'Shared fryer traces; verify PERi-Tamer glaze' },
  'peri-mac-cheese': { contains: 'Milk, Gluten, Mustard', mayContain: 'None' },
  'portuguese-tomato-salad': { contains: 'None', mayContain: 'Milk (shared prep)' },
  'charred-corn': { contains: 'None', mayContain: 'Milk (shared grill)' },
  'peri-salted-chips': { contains: 'None', mayContain: 'Shared fryer traces' },
  'chips': { contains: 'None', mayContain: 'Shared fryer traces' },
  'garlic-bread': { contains: 'Gluten (Wheat)', mayContain: 'Soya' },
  'spicy-rice': { contains: 'None', mayContain: 'Nuts, Peanuts, Sesame, Milk' },
  'coleslaw': { contains: 'Eggs, Mustard', mayContain: 'None' },
  'creamy-mash': { contains: 'Milk', mayContain: 'None' },
  'corn-on-the-cob': { contains: 'Milk (served with butter)', mayContain: 'None (order without butter to avoid milk)' },
  'long-stem-broccoli': { contains: 'None', mayContain: 'Milk (shared prep)' },
  'rainbow-slaw': { contains: 'Mustard', mayContain: 'Milk' },
  'macho-peas': { contains: 'None', mayContain: 'Milk (shared prep)' },
  'hearty-grains': { contains: 'Gluten (Barley, Wheat, Spelt)', mayContain: 'Milk' },
  'spicy-rice-ni': { contains: 'None', mayContain: 'Nuts, Peanuts, Sesame, Milk' },
  'coleslaw-ni': { contains: 'Eggs, Mustard', mayContain: 'None' },

  // Dips, Extras & Breads
  'churrasco-perinaise': { contains: 'None', mayContain: 'None' },
  'grilled-halloumi-extra': { contains: 'Milk', mayContain: 'Shared grill traces' },
  'perinaise-dip': { contains: 'Eggs, Celery', mayContain: 'Mustard' },
  'garlic-perinaise-dip': { contains: 'None', mayContain: 'None' },
  'peri-chicken-gravy': { contains: 'None (GF recipe)', mayContain: 'Verify on-site kitchen matrix' },
  'chilli-jam': { contains: 'None', mayContain: 'None' },
  'cheddar-cheese-extra': { contains: 'Milk', mayContain: 'None' },
  '2-boneless-thighs-extra': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'grilled-chicken-breast-extra': { contains: 'None', mayContain: 'Milk, Soya, Gluten (shared grills)' },
  'grilled-pineapple': { contains: 'None', mayContain: 'Shared grill traces' },
  'half-avocado': { contains: 'Sulphites (<10 ppm)', mayContain: 'None' },
  'grilled-mushroom': { contains: 'None', mayContain: 'Shared grill traces' },
  'peri-peri-drizzle': { contains: 'None', mayContain: 'None' },
  'beanie-patty-extra': { contains: 'Milk, Eggs, Soya', mayContain: 'Sesame, Gluten (shared grills)' },
  'peri-plant-fillet-extra': { contains: 'Gluten (Wheat), Soya', mayContain: 'Milk (shared grill)' },
  'toasted-pitta': { contains: 'Gluten (Wheat)', mayContain: 'Soya, Sesame' },
  'tortilla-wrap': { contains: 'Gluten (Wheat)', mayContain: 'Soya, Milk' },
  'portuguese-roll': { contains: 'Gluten (Wheat)', mayContain: 'Milk, Eggs, Soya, Sesame, Sulphites' },
  'peri-honey': { contains: 'Milk', mayContain: 'Verify current batch in-store' },

  // Desserts & Gelado
  'bottomless-soft-swirl': { contains: 'Milk', mayContain: 'None' },
  'choc-a-lot-cake': { contains: 'Milk, Eggs, Gluten, Soya', mayContain: 'Tree Nuts' },
  'gooey-caramel-cheesecake': { contains: 'Milk, Eggs, Gluten, Soya', mayContain: 'Tree Nuts' },
  'one-pastel-de-nata': { contains: 'Milk, Eggs, Gluten', mayContain: 'Soya, Tree Nuts' },
  'four-pastel-de-natas': { contains: 'Milk, Eggs, Gluten', mayContain: 'Soya, Tree Nuts' },
  'warm-chocolate-pud': { contains: 'Gluten, Milk, Eggs', mayContain: 'Soya, Tree Nuts (verify seasonal return)' },
  'vanilla-gelado': { contains: 'Milk', mayContain: 'Eggs, Soya, Tree Nuts (check batch)' },
  'mango-gelado': { contains: 'None (dairy-free recipe)', mayContain: 'Milk, Eggs, Tree Nuts' },
  'chocolate-gelado': { contains: 'Milk (or check dairy-free batch)', mayContain: 'Soya, Tree Nuts' },
  'coconut-gelado': { contains: 'Check in-store', mayContain: 'Milk, Soya, Tree Nuts traces' },
  'ultimate-chocolate-brownie': { contains: 'Gluten, Eggs, Milk, Soya', mayContain: 'Tree Nuts' },

  // Drinks, Craft Beers & Wine
  'bottomless-coca-cola': { contains: 'None', mayContain: 'None' },
  'bottomless-diet-coke': { contains: 'None', mayContain: 'None' },
  'bottomless-coke-zero': { contains: 'None', mayContain: 'None' },
  'bottomless-fanta-zero': { contains: 'None', mayContain: 'None' },
  'bottomless-sprite-zero': { contains: 'None', mayContain: 'None' },
  'strawberry-dragon-fruit-quencher': { contains: 'None', mayContain: 'None' },
  'tropical-quencher': { contains: 'None', mayContain: 'None' },
  'cloudy-lemonade': { contains: 'None', mayContain: 'None' },
  'still-water': { contains: 'None', mayContain: 'None' },
  'sparkling-water': { contains: 'None', mayContain: 'None' },
  'rubro-peach-iced-tea': { contains: 'None', mayContain: 'None' },
  'rubro-berry-iced-tea': { contains: 'None', mayContain: 'None' },
  'rubro-lemon-iced-tea': { contains: 'None', mayContain: 'None' },
  'karma-gingerella': { contains: 'None', mayContain: 'None' },
  'la-brewery-kombucha': { contains: 'None', mayContain: 'Check bottle label' },
  'momo-elderflower-kombucha': { contains: 'None', mayContain: 'None' },
  'bottomless-fanta-ni': { contains: 'None', mayContain: 'None' },
  'irn-bru-scotland': { contains: 'None', mayContain: 'None' },
  'blacks-kinsale-440': { contains: 'Gluten (Barley, Wheat)', mayContain: 'Check bottle label' },
  'blacks-kinsale-330': { contains: 'Gluten (Barley, Wheat)', mayContain: 'Check bottle label' },
  'sagres-beer': { contains: 'Gluten (Barley)', mayContain: 'None' },
  'sxollie-cider': { contains: 'Sulphites', mayContain: 'None' },
  'freedom-pils': { contains: 'Gluten (Barley)', mayContain: 'None' },
  'beavertown-lazer-crush': { contains: 'Gluten (Barley, Wheat)', mayContain: 'None' },
  'five-points-xpa': { contains: 'Gluten (Barley, Wheat)', mayContain: 'None' },
  'spier-chardonnay': { contains: 'Sulphites', mayContain: 'None' },
  'spier-sauvignon-blanc': { contains: 'Sulphites', mayContain: 'None' },
  'creative-block-2': { contains: 'Sulphites', mayContain: 'None' },
  'spier-merlot': { contains: 'Sulphites', mayContain: 'None' },
  'spier-cabernet-sauvignon': { contains: 'Sulphites', mayContain: 'None' },
  'creative-block-5': { contains: 'Sulphites', mayContain: 'None' },
  'levity-rose': { contains: 'Sulphites', mayContain: 'None' },
  'spier-rose': { contains: 'Sulphites', mayContain: 'None' },
};

export function getItemAllergenEntry(id: string, fallback?: string): ItemAllergenEntry {
  return (
    ITEM_ALLERGENS[id] || {
      contains: fallback || 'Check in-store',
      mayContain: 'Shared UK kitchen traces',
    }
  );
}

export interface NutritionMacroSet {
  protein: number;
  fat: number;
  carbs: number;
  fibre: number;
  salt: number;
}

// Verified macro figures (protein, fat, carbs, fibre, salt in grams) for key UK items not already stored in MENU_ITEMS.macros
export const CALC_EXTRA_MACROS: Record<string, NutritionMacroSet> = {
  'peri-salted-chips': { protein: 6.6, fat: 18.0, carbs: 68.9, fibre: 7.3, salt: 1.9 },
  'spicy-rice': { protein: 3.8, fat: 6.0, carbs: 42.2, fibre: 3.9, salt: 1.7 },
  'coleslaw': { protein: 1.3, fat: 23.7, carbs: 11.4, fibre: 0.8, salt: 0.5 },
  'creamy-mash': { protein: 3.2, fat: 15.2, carbs: 32.8, fibre: 2.2, salt: 1.2 },
  'garlic-bread': { protein: 5.9, fat: 15.5, carbs: 50.1, fibre: 2.4, salt: 1.0 },
  'corn-on-the-cob': { protein: 4.5, fat: 7.6, carbs: 18.9, fibre: 2.5, salt: 0.3 },
  'charred-corn': { protein: 4.9, fat: 12.6, carbs: 27.4, fibre: 2.5, salt: 0.8 },
  'long-stem-broccoli': { protein: 2.1, fat: 1.5, carbs: 3.7, fibre: 1.8, salt: 0.2 },
  'rainbow-slaw': { protein: 1.9, fat: 9.8, carbs: 6.6, fibre: 2.0, salt: 0.5 },
  'the-big-cheese': { protein: 28.0, fat: 45.4, carbs: 64.0, fibre: 3.5, salt: 3.5 },
  'nandino-mac-cheese': { protein: 15.5, fat: 10.3, carbs: 38.8, fibre: 1.5, salt: 0.9 },
  'nandino-soft-swirl': { protein: 5.3, fat: 8.9, carbs: 21.3, fibre: 0.0, salt: 0.0 },
  'bottomless-soft-swirl': { protein: 5.3, fat: 8.9, carbs: 21.3, fibre: 0.0, salt: 0.0 },
  'one-pastel-de-nata': { protein: 3.1, fat: 11.2, carbs: 26.4, fibre: 1.0, salt: 0.2 },
  'four-pastel-de-natas': { protein: 12.4, fat: 44.8, carbs: 105.6, fibre: 4.0, salt: 1.0 },
  'choc-a-lot-cake': { protein: 5.3, fat: 16.3, carbs: 63.0, fibre: 2.5, salt: 1.3 },
  'gooey-caramel-cheesecake': { protein: 7.9, fat: 36.6, carbs: 38.7, fibre: 1.0, salt: 0.3 },
  'vanilla-gelado': { protein: 2.5, fat: 7.5, carbs: 19.7, fibre: 0.0, salt: 0.1 },
  'mango-gelado': { protein: 0.0, fat: 0.0, carbs: 23.3, fibre: 0.5, salt: 0.0 },
  'cheddar-cheese-extra': { protein: 7.0, fat: 10.0, carbs: 0.0, fibre: 0.0, salt: 0.5 },
  'grilled-chicken-breast-extra': { protein: 28.7, fat: 2.5, carbs: 0.1, fibre: 0.6, salt: 0.6 },
  'beanie-patty-extra': { protein: 13.3, fat: 12.7, carbs: 19.6, fibre: 4.5, salt: 0.9 },
  'bottomless-coca-cola': { protein: 0.0, fat: 0.0, carbs: 31.8, fibre: 0.0, salt: 0.0 },
  'bottomless-diet-coke': { protein: 0.0, fat: 0.0, carbs: 0.0, fibre: 0.0, salt: 0.0 },
  'bottomless-coke-zero': { protein: 0.0, fat: 0.0, carbs: 0.0, fibre: 0.0, salt: 0.0 },
  'bottomless-fanta-zero': { protein: 0.0, fat: 0.0, carbs: 1.5, fibre: 0.0, salt: 0.0 },
  'bottomless-sprite-zero': { protein: 0.0, fat: 0.0, carbs: 0.0, fibre: 0.0, salt: 0.0 },
  'cloudy-lemonade': { protein: 0.0, fat: 0.0, carbs: 12.9, fibre: 0.0, salt: 0.0 },
  'still-water': { protein: 0.0, fat: 0.0, carbs: 0.0, fibre: 0.0, salt: 0.0 },
  'sparkling-water': { protein: 0.0, fat: 0.0, carbs: 0.0, fibre: 0.0, salt: 0.0 },
  'rubro-peach-iced-tea': { protein: 0.0, fat: 0.0, carbs: 14.7, fibre: 0.0, salt: 0.0 },
  'rubro-berry-iced-tea': { protein: 0.0, fat: 0.0, carbs: 14.7, fibre: 0.0, salt: 0.0 },
  'rubro-lemon-iced-tea': { protein: 0.0, fat: 0.0, carbs: 14.7, fibre: 0.0, salt: 0.0 },
  'sagres-beer': { protein: 0.8, fat: 0.0, carbs: 10.2, fibre: 0.0, salt: 0.0 },
  'sxollie-cider': { protein: 0.0, fat: 0.0, carbs: 30.3, fibre: 0.0, salt: 0.0 },
};

export const HALAL_REGIONS = [
  {
    region: 'London & Greater London',
    branches: [
      { name: 'Baker Street', address: '113 Baker St, London W1U 6RS' },
      { name: 'Kilburn', address: '308 Kilburn High Rd, London NW6 2DG' },
      { name: 'Whitechapel', address: '9 to 25 Mile End Rd, London E1 4TW' },
      { name: 'Wembley (London Designer Outlet)', address: 'Unit 101, Wembley HA9 0PA' },
      { name: 'Stratford', address: '1A Romford Rd, London E15 4LJ' },
    ],
  },
  {
    region: 'Midlands & Central England',
    branches: [
      { name: 'Birmingham, Broad Street', address: 'Five Ways Leisure Centre, Birmingham B15 1DA' },
      { name: 'Leicester, Granby Street', address: '50 Granby St, Leicester LE1 1DH' },
      { name: 'Nottingham, Cornerhouse', address: 'Unit G9, Forman St, Nottingham NG1 4DB' },
    ],
  },
  {
    region: 'Northern England',
    branches: [
      { name: 'Manchester, Oxford Road', address: 'The Quad, Manchester M1 5QS' },
      { name: 'Bradford, Centenary Square', address: 'Unit E, Bradford BD1 1SD' },
      { name: 'Huddersfield', address: '1 to 9 John William St, Huddersfield HD1 1BR' },
    ],
  },
  {
    region: 'Scotland & Wales',
    branches: [
      { name: 'Glasgow, Springfield Quay', address: 'Paisley Rd West, Glasgow G5 8NP' },
      { name: 'Cardiff, Old Brewery Quarter', address: 'St Mary St, Cardiff CF10 1FG' },
    ],
  },
];

export const UK_LOCATION_REGIONS = [
  {
    region: 'Greater London',
    branches: ['Soho', 'Stratford', 'Camden', 'Covent Garden', "King's Cross", 'Canary Wharf', 'Oxford Street', 'The O2 Arena', 'Walthamstow', 'Romford', 'Goodmayes', 'Baker Street', 'Kilburn', 'Whitechapel', 'Wembley'],
  },
  {
    region: 'Scotland',
    branches: ['Edinburgh (Fountain Park)', 'Edinburgh (Princes Street)', 'Glasgow (Silverburn)', 'Glasgow (Sauchiehall St)', 'Glasgow (Springfield Quay)', 'Stirling', 'Falkirk', 'Livingston', 'Kilmarnock', 'Inverness'],
  },
  {
    region: 'North West & Manchester',
    branches: ['Trafford Centre', 'Manchester Oxford Road', 'Rochdale', 'Speke', 'Crewe', 'Widnes', 'Carlisle', 'Wigan', 'Burnley', 'Lancaster', 'Blackpool'],
  },
  {
    region: 'Midlands & Warwickshire',
    branches: ['Birmingham Broad Street', 'Star City Birmingham', 'Telford', 'Hereford', 'Walsall', 'Leicester Granby St', 'Nottingham Cornerhouse', 'Lincoln', 'Mansfield', 'Rugby'],
  },
  {
    region: 'Yorkshire & North East',
    branches: ['Bradford Centenary Square', 'Huddersfield', 'Meadowhall Sheffield', 'Halifax', 'Teesside Park', 'Middlesbrough', 'Darlington', 'Durham'],
  },
  {
    region: 'South East, East & South England',
    branches: ['London Gatwick South (Breakfast)', 'Cobham Services M25', 'Eastbourne', 'Worthing', 'Southend', 'Chelmsford', 'Braintree', 'Maidenhead', 'Cheltenham', 'Banbury', 'Shrewsbury', 'Yeovil', 'Fareham', 'Sittingbourne', 'Stafford'],
  },
  {
    region: 'Wales & Northern Ireland',
    branches: ['Cardiff Old Brewery Quarter', 'Bridgend', 'Wrexham', 'Belfast', 'Lisburn', 'Antrim', 'Coleraine', 'Rushmere'],
  },
];
