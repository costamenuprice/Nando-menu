// Nutrition calculator page copy. Same owner rules as category-copy: paragraphs max 55 words,
// sentences 10 to 15 words, no dashes. Dish figures must match menu.ts and guides.ts.
import type { CategoryCopy } from './category-copy';

export const CALCULATOR_COPY: CategoryCopy = {
  intro: [
    "Want to know the calories in your meal before you order at Nando's? Our Nando's nutrition calculator adds up chicken, burgers, sides, dips, desserts and drinks. You see calories, protein, carbs, fat, fibre and salt change with every dish.",
    "Pick a dish, choose a size where offered, and add it to your meal. The calculator also shows an estimated cost, so you can compare food and budget. Use it as a Nando's calorie calculator or a macro counter today.",
  ],
  guideTitle: "How to Use the Nando's Nutrition Calculator",
  guideIntro:
    "This Nando's calculator helps UK diners plan a meal before reaching the restaurant counter. Search for a dish, filter by category or diet, then press the add button. Your totals appear in the meal panel, and they update each time you change something.",
  rows: [
    {
      h: "Nando's Calorie Calculator: See Your Meal Total",
      img: 'half-chicken',
      p: [
        'A [1/2 Chicken](/peri-peri-chicken/half-chicken/) has 579 kcal before you add any side dishes. Add Spicy Rice and broccoli, and the calculator shows 857 kcal in total. The panel also converts that energy into kilojoules for anyone who prefers them.',
        'A bar compares your total with the 2,000 kcal adult reference intake. Your own needs may differ, so treat the percentage as a simple guide.',
      ],
    },
    {
      h: "Nando's Macro Calculator: Protein, Carbs and Fat",
      img: 'chicken-butterfly',
      p: [
        'The [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/) gives about 59.3g of protein for 332 kcal on its own. With Spicy Rice and broccoli, the meal reaches about 65.2g of protein and 610 kcal.',
        'A colour bar shows how much energy comes from protein, carbs and fat. Fibre and salt totals sit above it, so you can watch those figures too.',
      ],
    },
    {
      h: "Calories in Nando's Sides, Dips and Drinks",
      img: 'spicy-rice',
      p: [
        'Sides can change your total more than people expect when they order quickly. Spicy Rice has 246 kcal, while regular PERi Salted Chips have 498 kcal. Broccoli is much lighter at 32 kcal, according to our current menu data.',
        'Add every dip and drink as well, because small extras still count towards your meal. Browse the [sides menu](/sides-menu/) if you want to compare more options first.',
        'Choose drinks with care, because sugary options add energy without much protein. Clear the tray between plans so old items never confuse your new totals.',
      ],
    },
    {
      h: "Nando's Prices and Calories Side by Side",
      img: 'sunset-burger',
      p: [
        'Each dish shows a price in pounds, and the meal panel adds them together. A Sunset Burger costs £10.50 on its own and has 723 kcal. The calculator adds separate dish prices, so a meal deal with sides may cost less.',
        "Treat it as a quick price list beside your calories, not a final bill. Our [menu with prices](/) shows the wider range, and your branch confirms Nando's prices.",
        'Other branches and delivery apps may charge differently, so compare before you pay.',
      ],
    },
    {
      h: "Nando's Chicken Calories: 1/4, 1/2, Whole and Wings",
      img: 'whole-chicken',
      p: [
        'A [1/4 Chicken](/peri-peri-chicken/quarter-chicken/) has 289 kcal and 39.3g of protein on its own. The [Whole Chicken](/peri-peri-chicken/whole-chicken/) has 1,159 kcal and 157.3g of protein, so sharing changes everything.',
        'Wings climb quickly as the portion grows, so choose the count before you add. Three wings show 236 kcal in the calculator, while ten wings show 786 kcal. Split the total by the number of people if your table shares.',
      ],
    },
    {
      h: "Nando's Burger, Wrap and Pitta Calories",
      img: 'grilled-chicken-burger',
      p: [
        'The Grilled Chicken Burger has 448 kcal and 34.8g of protein before any sides. A Grilled Chicken Pitta shows 508 kcal, and the Grilled Chicken Wrap shows 514 kcal. The larger Fino Pitta reaches 838 kcal with 62.5g of protein.',
        'Bread adds most of the carbs here, so compare that figure as well. See every option on the [burgers, pittas and wraps menu](/burgers-pittas-wraps/) before you decide.',
      ],
    },
    {
      h: "Calories in Nando's Starters and Sharing Plates",
      img: 'halloumi-sticks-dip',
      p: [
        'Starters can add plenty of energy before your main meal even reaches the table. Halloumi Sticks and Dip show 458 kcal, 32g of fat and 2.4g of salt. Houmous with PERi PERi Drizzle shows 792 kcal and 14g of fibre.',
        'Spicy Mixed Olives look light at 138 kcal, yet they carry 4.6g of salt. Check the [starters menu](/starter-menu/) and divide shared plates fairly between everyone eating.',
      ],
    },
    {
      h: "Nando's Salad, Bowl and Veggie Calories",
      img: 'hearty-bowl',
      p: [
        'The Hearty Bowl is vegan and shows 432 kcal with 11.4g of fibre. The Mediterranean Salad is vegetarian, with 350 kcal and a price of £9.50. A Beanie Wrap shows 644 kcal and 13g of fibre in our data.',
        'Salad does not always mean low fat, so open the figures and check. Use the [vegan and veggie menu](/vegan-menu/) to compare more meat free choices.',
      ],
    },
    {
      h: "Nando's Dessert Calories and Extra Protein",
      img: 'one-pastel-de-nata',
      p: [
        'One Pastel de Nata costs £2.50 and adds 224 kcal to your meal. Gooey Caramel Cheesecake adds 464 kcal, so include dessert before judging your total.',
        'A pot of PERinaise adds 159 kcal, which people often forget while counting. An extra grilled chicken breast adds 28.7g of protein for 138 kcal. It costs £4.25, and the calculator includes that price in your estimate.',
      ],
    },
  ],
  tipsTitle: 'Six Tips for Accurate Meal Totals',
  tipsIntro:
    'A few simple habits will help you get more useful numbers from this calculator. Try these tips before your next visit, especially if you track food every day.',
  tips: [
    {
      h: 'Start With a Sample Meal',
      p: 'The sample meal buttons load meals, including a high protein plate and a lighter one. Change any dish afterwards, or clear the tray and begin again from nothing.',
    },
    {
      h: 'Filter Dishes by Your Goal',
      p: 'Use the filters for vegan, vegetarian, high protein or dishes under 400 kcal. Always confirm dietary needs with staff, because kitchens share grills, fryers and preparation space.',
    },
    {
      h: 'Open Each Dish\'s Nutrition Facts',
      p: 'Press the nutrition button on any dish to see its figures and allergen notes. The meal panel lists allergens each dish contains, but check possible traces separately too.',
    },
    {
      h: 'Print or Save Your Meal',
      p: 'Use the print button to keep a copy of your chosen dishes and totals. You can also save that page as a file from your browser print window.',
    },
    {
      h: 'Clear the Sample Meal First',
      p: 'The page opens with a sample chicken meal, so your totals never start at zero. Press the clear button before you build your own order from the beginning.',
    },
    {
      h: 'Pick the Right Size Before Adding',
      p: 'Some dishes have a size menu on the card, such as sides for sharing. Choose the right size first, because calories and price can change quite a lot.',
    },
  ],
  faqs: [
    {
      question: "How accurate is the Nando's calorie calculator?",
      answer:
        'Most prices and calories were checked on 4 December 2026 at one branch outside London. Some dishes were not on that menu, and certain gram figures are estimates from calories. Confirm anything important with Nando\'s before you order, especially for medical diets.',
    },
    {
      question: 'Does the spice level change the calories?',
      answer:
        'You can record a spice level, but it does not change the totals. Read our [spice levels guide](/nandos-spice-levels/) to compare the PERi PERi choices before you pick one.',
    },
    {
      question: 'Can I use it as a macro calculator for the gym?',
      answer:
        'Yes, it totals protein, carbs, fat, fibre and salt for every dish you add. Grilled chicken dishes usually give the most protein, so start with those and compare sides.',
    },
    {
      question: 'Does the calculator show allergens?',
      answer:
        'The meal panel lists allergens your chosen dishes contain, using our menu data. It cannot replace staff advice, so read the [allergen menu](/allergen-menu/) and ask.',
    },
    {
      question: 'Is this calculator made by Nando\'s?',
      answer:
        "No, this is an independent UK guide with no connection to Nando's. Please use the official Nando's website or app for the latest information from the company.",
    },
    {
      question: 'Which dishes work for a lighter meal?',
      answer:
        'A 1/4 Chicken with broccoli and corn on the cob totals about 463 kcal. That plate gives about 45.9g of protein, though your sauces and drinks add extra energy.',
    },
    {
      question: "How many calories are in a Nando's 1/2 Chicken?",
      answer:
        'A 1/2 Chicken alone has 579 kcal, 78.7g protein and 29.1g fat. Sides, sauces and drinks are extra, so add them in the calculator to see everything.',
    },
    {
      question: "Which Nando's side has the fewest calories?",
      answer:
        'Tenderstem Broccoli is a very light choice at 32 kcal for a regular portion. Rainbow Slaw has 132 kcal, while Corn on the Cob has 142 kcal.',
    },
    {
      question: 'How much salt is too much in one meal?',
      answer:
        'NHS advice says adults should eat no more than 6g of salt daily. A Whole Chicken alone shows 3.4g, so watch your salt total when you add sides.',
    },
    {
      question: 'Do I need an account to use the calculator?',
      answer:
        'No account or app is needed, and it is free in your browser. Your meal is not saved, so print the summary if you want to keep it.',
    },
    {
      question: 'Can vegans use the Nando\'s calorie calculator?',
      answer:
        'Yes, press the vegan filter to see dishes marked vegan in our UK menu data. Kitchens share equipment, so tell staff about your diet and check allergens before ordering.',
    },
    {
      question: 'Does the calculator work on a mobile phone?',
      answer:
        'It works on phones, and a small bar at the bottom shows totals. Tap that bar to jump to the full meal panel with macros and allergens.',
    },
  ],
  conclusion:
    "The Nando's nutrition calculator gives you calories, macros and estimated cost in one simple place. Build your meal, adjust the sides and compare totals before you visit a UK restaurant. For deeper tables, try our [Nando's nutrition page](/nandos-nutrition/) and then check your local branch.",
};
