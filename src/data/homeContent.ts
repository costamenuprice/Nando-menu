// Home page copy only. Rules (owner): paragraphs max 55 words, sentences 10 to 15 words, no dashes.
// Prices are "on its own" prices from the 4 December 2026 order menu check (see CLAUDE.md).

export const HOME_INTRO = [
  "Looking for the Nando's menu with prices before you head out to eat? This page lists chicken, burgers, platters, sides, desserts and drinks in one place. Each dish card shows a price in pounds and the calories. You can search, filter and sort the list to find your meal fast.",
  "Most people want to know three things: the cost, the calories and the choices. Our Nando's menu UK guide answers all three in plain and simple words. Prices were checked in December 2026 for a restaurant outside London. Your local branch may charge a little more, so check before ordering.",
];

export const HOME_CATEGORY_TEXT: Record<string, string> = {
  snack:
    "The Nando's snack menu is for days when you want a smaller bite. It includes the Loaded Snack Box, three grilled wings and a chicken leg. These snacks were missing from the branch menu we checked in December. Branches differ, so confirm the price and calories at your local restaurant.",
  starter:
    "The Nando's starters menu gives you small plates to share before the main food. Halloumi Sticks, Cheesy Garlic Pitta, Houmous and Sweet Potato Wedges cost £5.50 each. Spicy Mixed Olives and PERi-PERi Nuts are a little cheaper at £4.50 each. Dare to Share gives you any three starters for £12.95 in total.",
  chicken:
    "The Nando's chicken menu is where most meals start, with chicken grilled over flames. A 1/4 Chicken costs £6.75 and a 1/2 Chicken costs £9.75 on its own. The Whole Chicken is £17.25, while the Chicken Butterfly is £10.50. Wings begin at £5.95 for three, and you pick the spice level.",
  burgers:
    "The Nando's burgers menu also covers pittas and wraps with grilled chicken. The Grilled Chicken Burger, Pitta and Wrap cost £8.95 each on their own. Double chicken versions are £12.95, and the Butterfly Burger is £13.25 alone. The Sunset Burger and Fino Pitta both cost £10.50 on the same menu.",
  salads:
    "The Nando's salads menu offers lighter meals with greens, grains, rice and fresh toppings. The Caesar Salad and Mediterranean Salad cost £9.50 each on our price list. The Spicy Rice Bowl is £9.95, with 600 kcal before extras. Sol Bowl and Hearty Bowl start at £9.95 in the Lunch Fix section.",
  platters:
    "The Nando's platters menu is made for sharing when two or more people eat together. The Full Platter and XL Wing Platter cost £29.95 each with sides. The Boneless Platter is £31.25 and suits people who do not like bones. The Family Platter costs £59.95 and feeds four to six people.",
  veggie:
    "The Nando's vegan menu and veggie range give you plenty of choice without chicken. The Great Imitator Wrap is vegan and costs £8.95 on its own. Beanie Burger, Beanie Wrap and Beanie Pitta are vegetarian and also £8.95. The Big Cheese is a grilled halloumi option priced at £9.95 on its own.",
  nandinos:
    "The Nando's kids menu is called Nandinos and is meant for children under ten. Every Nandinos main costs £6.95 at the branch we checked in December. Choices include a burger, wings, chicken breast, Little Pitta and Mac and Cheese. Pip Organic juices are listed separately at £2.50 for each carton.",
  sides:
    "The Nando's sides menu helps you turn one main dish into a filling meal. Most regular sides cost £4.50, including chips, Spicy Rice, coleslaw and corn. PERi-Mac and Cheese is £5.50, while Charred Corn costs £5.25 each. Long stem broccoli is the lightest side listed here, with only 32 kcal.",
  dips:
    "The Nando's sauces menu covers dipping pots, bottles and extra food for your plate. PERinaise, Garlic PERinaise, Chilli Jam and PERi-Honey cost £1.25 per pot. Grilled pineapple is £1.00, and two slices of grilled halloumi are £2.50. Sauce bottles to take home cost £2.25 each in the restaurants we checked.",
  desserts:
    "The Nando's desserts menu ends your meal with cakes, tarts and a frozen treat. One Pastel de Nata costs £2.50, and a box of four is £9.00. Choc-A-Lot Cake, Gooey Caramel Cheesecake and the brownie are £5.95 each. Mango Gelado costs £3.95 and has only 93 kcal in each serving.",
  drinks:
    "The Nando's drinks menu includes soft drinks, iced teas, juices, water, beer and wine. RUBRO iced teas cost £3.95 each and have about 51 kcal per bottle. Still and sparkling water are £3.75, and the Tropical Quencher is £4.25. Bottomless drinks and alcohol prices vary, so check your branch first.",
};

export const HOME_FAQS = [
  {
    question: "How much is a half chicken at Nando's?",
    answer:
      "A 1/2 Chicken costs £9.75 on its own at the branch we checked. It has 579 kcal in Plain...ish spice, and any sides cost extra.",
  },
  {
    question: "How much is the Nando's Family Platter?",
    answer:
      "The Family Platter costs £59.95 and is meant for four to six people. That works out at roughly £10 to £15 for each person at the table.",
  },
  {
    question: "What is the cheapest filling meal at Nando's?",
    answer:
      "A 1/4 Chicken at £6.75 with one regular side at £4.50 costs £11.25. Nando's also shows its own meal price with sides, so compare both at the till.",
  },
  {
    question: "Is Nando's halal?",
    answer:
      "Not every branch serves halal chicken, so you should check your own restaurant first. The official Nando's list has more than 100 halal restaurants across the country.",
  },
  {
    question: "Does Nando's have gluten free food?",
    answer:
      "Several grilled chicken dishes and sides are listed without gluten ingredients in our menu data. Grills and fryers are shared, so tell the staff about coeliac disease before ordering.",
  },
  {
    question: "What can vegans eat at Nando's?",
    answer:
      "Vegans can pick The Great Imitator Wrap, Hearty Bowl, Spicy Rice Bowl and several sides. Check any sauce or extra topping, because some contain egg, milk or cheese.",
  },
  {
    question: "How does the Nando's NHS discount work?",
    answer:
      "NHS and emergency services workers get 20% off up to £20 of food each day. Order at the till, show valid ID, and you save £4 at most.",
  },
  {
    question: "Does Nando's have a student discount?",
    answer:
      "The Nando's help centre says its student discount is not running at the moment. Check the help centre or app again later, because new offers can appear.",
  },
  {
    question: "How do you earn Chillies with Nando's Rewards?",
    answer:
      "You get one Chilli each day you spend £7 or more with Nando's directly. Eating in, collection and Nando's own delivery all count, but third party apps do not.",
  },
  {
    question: "Does Nando's serve breakfast in the UK?",
    answer:
      "Only the Nando's at Gatwick South Terminal serves a breakfast menu, located after airport security. Other restaurants follow the standard menu, so plan on lunch or dinner dishes there.",
  },
  {
    question: "Which Nando's chicken order has the fewest calories?",
    answer:
      "Three Chicken Wings have about 236 kcal in our data, before any sides or sauces. A 1/4 Chicken has about 289 kcal and gives you a little more food.",
  },
];

export const HOME_CONCLUSION = [
  "The Nando's menu has something for solo diners, families, vegetarians and big groups alike. Start with your budget, choose a main, then add sides that match your hunger. Use the price list and calorie figures on this page to compare choices before ordering.",
  "Prices can change and may differ between branches, so check your local menu too. Tell staff about allergies, ask about halal chicken and pick a spice level you enjoy. A simple plan makes your next visit quick, tasty and easy on your wallet.",
];
