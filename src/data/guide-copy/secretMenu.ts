import type { CategoryCopy } from '../category-copy';

// Secret menu guide copy. Totals add up MENU_ITEMS prices and kcal (checked 2026-12-05);
// the hack cards on the page work the same totals out live from SECRET_MENU_HACKS.
export const SECRET_MENU_COPY: CategoryCopy = {
  intro: [
    "Curious about the Nando's secret menu in the UK and what to order? There is no official secret menu, but you can mix regular dishes into new meals. This guide shows seven builds with real Nando's prices and calories for each.",
    'Every build uses dishes from the standard UK menu at your branch. Prices are each dish on its own at a branch outside London. Some extras, like Cheddar, were not on the menu we checked, so ask first.',
  ],
  guideTitle: "Seven Nando's Secret Menu Hacks with Prices",
  guideIntro:
    "Each row explains one build, what to order and what the total costs. Totals add up the listed Nando's prices, so your bill may differ by branch. Calories come from the same menu data we use across this site.",
  rows: [
    {
      h: 'Rice Stuffed Chicken Burrito',
      img: 'grilled-chicken-wrap',
      p: [
        'Order a [Grilled Chicken Wrap](/burgers-pittas-wraps/grilled-chicken-wrap/) with Spicy Rice, Cheddar and Garlic PERinaise. Open the wrap and spoon the rice inside with the cheese and dip. It eats like a burrito and fills you up more than the wrap alone.',
        'The wrap costs £8.95 and a regular Spicy Rice adds £4.50. Cheddar adds £1.00 and Garlic PERinaise adds £1.25, so the total is £15.70. The whole build comes to about 1,015 kcal, so it is a big meal.',
      ],
    },
    {
      h: 'Garlic Cheese Loaded Fries',
      img: 'peri-salted-chips',
      p: [
        'Order [PERi-Salted Chips](/sides-menu/peri-salted-chips/) with two Cheddar slices and a Garlic PERinaise pot. Lay the cheese over the hot chips so it softens a little. Finish with the garlic dip and a splash of PERi-PERi sauce.',
        'The chips cost £4.50, two Cheddar slices cost £2.00 and the dip costs £1.25. That brings the total to £7.75 for a snack big enough to share. The build comes to about 832 kcal in all, so share it.',
      ],
    },
    {
      h: 'Sweet and Spicy Pineapple Sunset',
      img: 'sunset-burger',
      p: [
        'Order the [Sunset Burger](/burgers-pittas-wraps/sunset-burger/) and add Grilled Pineapple and Chilli Jam. The sweet pineapple works well against Hot or Extra Hot chicken. Chilli Jam adds a sticky kick that suits the rest of the burger.',
        'The Sunset Burger costs £10.50 on its own and comes to 723 kcal. Pineapple adds £1.00 and Chilli Jam adds £1.25, so you pay £12.75. The finished burger comes to about 823 kcal with both extras.',
      ],
    },
    {
      h: 'High Protein Gym Plate',
      img: 'chicken-butterfly',
      p: [
        'Order a [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/), an extra Grilled Chicken Breast and Tenderstem Broccoli. This plate gives about 90g of protein for roughly 502 kcal. It suits gym goers who want lean protein with very few carbs.',
        'The Butterfly costs £10.50 and the extra chicken breast adds £4.25. Broccoli adds £4.50, so the plate costs £19.25 in total. Choose Lemon and Herb or Medium for flavour without too much heat.',
      ],
    },
    {
      h: 'Gravy and Cheese Chip Bowl',
      img: 'peri-chicken-gravy',
      p: [
        'Order PERi-Salted Chips with [PERi-Chicken Gravy](/sauces/peri-chicken-gravy/) and a slice of Cheddar. Pour the warm gravy over the cheese so it melts into the chips. It is a simple comfort bowl that eats a little like poutine.',
        'The chips cost £4.50, the gravy costs £2.25 and the Cheddar adds £1.00. That makes £7.75 for the full bowl at a standard UK branch. It comes to about 616 kcal, so it works well as a shared side.',
      ],
    },
    {
      h: 'Avocado Halloumi Fino',
      img: 'fino-pitta',
      p: [
        'Order the [Fino Pitta](/burgers-pittas-wraps/fino-pitta/) and add a 1/2 Avocado on the side. The pitta already holds chicken thighs, grilled halloumi and red onion relish. Slice the avocado inside for a cool and creamy finish.',
        'The Fino Pitta costs £10.50 and the avocado adds £2.25, so you pay £12.75. The pitta comes to 838 kcal and the avocado adds another 149 kcal. That makes about 987 kcal for the whole build in total.',
      ],
    },
    {
      h: 'Pastel de Nata Soft Swirl Bowl',
      img: 'one-pastel-de-nata',
      p: [
        'Order a [Pastel de Nata](/desserts-menu/one-pastel-de-nata/) and a Bottomless Soft Swirl Tub. Break the custard tart into the cold frozen yoghurt with your spoon. You get crisp pastry, soft custard and cold swirl in every bite.',
        'One Pastel de Nata costs £2.50 and the Soft Swirl Tub costs £3.75. The total is £6.25 and the dessert comes to about 413 kcal. The bottomless tub is for eating in, so enjoy this one at the table.',
      ],
    },
  ],
  tipsTitle: "Six Tips for Ordering Nando's Hacks",
  tipsIntro:
    'These tips make each hack easier to order and kinder on the kitchen team. They work at any UK branch that serves the regular menu.',
  tips: [
    { h: 'Order Each Part by Name', p: 'Ask for each dish and extra by its menu name at the counter. Then build the hack yourself once the food reaches your table.' },
    { h: 'Use PERi-PERi Sauce', p: 'A splash of Hot or Garlic PERi-PERi sauce can change any build. A 125g bottle costs £2.25 if you want some at home.' },
    { h: 'Check Extras Are Available', p: 'Cheddar and Grilled Mushroom were not on the menu we checked this month. Ask your branch before you plan a hack around either one.' },
    { h: 'Match Sweet with Heat', p: 'Sweet extras like pineapple and Chilli Jam pair well with hotter chicken. Read our [spice levels guide](/nandos-spice-levels/) to choose the right heat for you.' },
    { h: 'Keep an Eye on Calories', p: 'Some hacks pass 1,000 kcal once you add dips and cheese. Check the total with our [nutrition calculator](/nutrition-calculator/) before you order.' },
    { h: 'Be Kind at Busy Times', p: 'Simple orders are easier for the kitchen when the restaurant is full. Save the bigger builds for quieter times if you can.' },
  ],
  faqs: [
    {
      question: "Does Nando's have a real secret menu?",
      answer: "Nando's does not publish an official secret menu in the UK. The hacks on this page mix regular dishes, sides and extras. You order each part by name and build the meal yourself.",
    },
    {
      question: "What is the best Nando's secret menu hack?",
      answer: 'The answer depends on what you want from your meal. The High Protein Gym Plate gives about 90g of protein for £19.25. The Garlic Cheese Loaded Fries cost £7.75 and suit sharing with friends.',
    },
    {
      question: "Can I ask Nando's to put rice in my wrap?",
      answer: 'You can order a wrap and a regular Spicy Rice side together. The kitchen may not add the rice for you, so add it at the table. The two items cost £13.45 together at a standard UK branch.',
    },
    {
      question: "What is the cheapest Nando's hack?",
      answer: 'The Pastel de Nata Soft Swirl Bowl costs £6.25 at a standard branch. The Loaded Fries and the Gravy Chip Bowl cost £7.75 each. All three use regular items from the Nando\'s UK menu.',
    },
    {
      question: "Is the Nando's protein plate good for the gym?",
      answer: 'The Chicken Butterfly with extra breast and broccoli gives about 90g of protein. It comes to roughly 502 kcal and costs £19.25 in total. Use our [nutrition calculator](/nutrition-calculator/) to build more lean, high protein meals from the menu.',
    },
    {
      question: "Do Nando's hacks cost more than normal dishes?",
      answer: 'Each hack costs the sum of the dishes and extras you order. Extras like Cheddar and Grilled Pineapple cost £1.00 each on our list. Dips like Garlic PERinaise and Chilli Jam cost £1.25 each.',
    },
    {
      question: "Can I order Nando's secret menu hacks for takeaway?",
      answer: 'You can order the same parts for collection and build the meal at home. The Soft Swirl is for eating in, so skip that one for takeaway. See our [takeaway menu](/nandos-takeaway-menu/) for collection prices and ordering tips.',
    },
  ],
  conclusion:
    "The Nando's secret menu is really a set of smart ways to combine regular dishes. Every hack here uses UK menu items with real Nando's prices and calories. Start with the Loaded Fries for £7.75 or the Gym Plate for £19.25. Check your branch for extras, then build your favourite at the table.",
};
