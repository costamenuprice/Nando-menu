import type { CategoryCopy } from '../category-copy';

// Breakfast guide copy. Prices and kcal from the Gatwick breakfast menu printed 16 June 2026
// (BREAKFAST_ITEMS / BREAKFAST_MORE in guides.ts). Row images are breakfast dish ids.
export const BREAKFAST_COPY: CategoryCopy = {
  intro: [
    "Looking for the Nando's breakfast menu in the UK with prices? Nando's serves breakfast at one UK branch, Gatwick Airport South Terminal. This page lists each breakfast dish with prices and calories from June 2026.",
    'The restaurant is airside, so you can only reach it after airport security. Airport prices are higher than the high street, and a 1/2 Chicken costs £10.75 there. Check the branch page before you fly, because times can change.',
  ],
  guideTitle: "Nando's Breakfast Menu with Prices UK",
  guideIntro:
    'Each row covers one part of the Gatwick breakfast menu, from big plates to pastries. All prices and calories come from the menu printed for the branch in June 2026. Tap a dish to see its own page with calories and dietary tags.',
  rows: [
    {
      h: "Where Can You Get Nando's Breakfast in the UK?",
      img: 'the-works',
      p: [
        "Nando's breakfast is served at Gatwick Airport South Terminal, airside after security. Nando's describes it as the only place in the UK and Ireland serving breakfast. An older Cobham Services breakfast menu exists, but that branch now opens at 11:30.",
        'The Gatwick branch opens at 4:00 in the morning for early flights. Breakfast has been reported from around 4:55 until 10:30 each day. Check the official branch page on the day, because these times can change.',
      ],
    },
    {
      h: "How Much Is The Big Breakfast at Nando's?",
      img: 'vegetarian-breakfast',
      p: [
        '[The Big Breakfast](/breakfast-menu/the-works/) costs £15.95 at the Gatwick South Terminal branch. It brings chicken sausage, eggs, tomatoes, mushrooms, beans and two hash browns. It comes to 1,067 kcal with poached eggs and 1,197 kcal with fried eggs.',
        '[The Big Veggie Breakfast](/breakfast-menu/vegetarian-breakfast/) also costs £15.95 and swaps the sausage for halloumi. It adds avocado too and comes to 1,112 kcal with poached eggs. Choose poached eggs on either plate to keep the calories lowest.',
      ],
    },
    {
      h: "Nando's Breakfast Rolls and The Daybreaker",
      img: 'the-daybreaker',
      p: [
        'The breakfast rolls use the Portuguese roll with a lightly spiced yoghurt mayo. The Sausage Breakfast Roll costs £8.95 and comes to 505 kcal. The Sausage and Fried Egg Roll costs £10.25 and comes to 626 kcal.',
        '[The Daybreaker](/breakfast-menu/the-daybreaker/) costs £14.50 and is the biggest roll at 1,035 kcal. It stacks chicken sausage, a fried egg and two hash browns with two sauces. The Veggie Breakfast Roll costs £10.25 and comes to 648 kcal.',
      ],
    },
    {
      h: 'Chicken Benedict and the Sunrise Egg Wrap',
      img: 'chicken-benedict',
      p: [
        '[Chicken Benedict](/breakfast-menu/chicken-benedict/) costs £15.95 at Gatwick and comes to 585 kcal. Pulled chicken and two poached eggs sit on an English muffin with PERi-Hollandaise. Without the chicken it costs £11.25 and comes to 482 kcal.',
        'The [Sunrise Egg Wrap](/breakfast-menu/sunrise-egg-wrap/) costs £10.50 and comes to 595 kcal. It wraps scrambled eggs with cheddar, spinach, tomatoes and chilli jam. Add hash browns for £4.50 if you want a bigger meal before your flight.',
      ],
    },
    {
      h: "Lighter Nando's Breakfast Choices Under 500 kcal",
      img: 'all-butter-croissant',
      p: [
        'A [Pastel de Nata](/breakfast-menu/pastel-de-nata/) costs £2.95 and comes to 224 kcal. The All Butter Croissant costs £4.50 and comes to 303 kcal before any spread. The Chocolate Twist also costs £4.50 and comes to 309 kcal.',
        'Banana and Blueberry Porridge costs £6.75 and is made with dairy free Oatly. It comes to 417 kcal before you add honey, syrup or jam. PERi-Powered Avo Toast costs £14.00 and comes to 425 kcal.',
      ],
    },
    {
      h: 'Buttermilk Pancakes and Sweet Breakfast Options',
      img: 'buttermilk-pancakes',
      p: [
        '[Buttermilk Pancakes](/breakfast-menu/buttermilk-pancakes/) cost £10.50 for a stack of three at Gatwick. They come with banana and blueberries and total 489 kcal on their own. Honey adds 133 kcal, while maple syrup adds 108 kcal.',
        'A box of four Pastel de Natas costs £9.00 and suits sharing at the gate. Hot Chocolate costs £4.45 and comes to 185 kcal per cup. A Latte also costs £4.45 and comes to 83 kcal with regular milk.',
      ],
    },
    {
      h: "Vegetarian Breakfast Options at Nando's",
      img: 'veggie-roll',
      p: [
        'The [Veggie Breakfast Roll](/breakfast-menu/veggie-roll/) costs £10.25 and holds halloumi, tomato, avocado and chilli jam. It comes to 648 kcal, which is lighter than the big plates. The Big Veggie Breakfast, Sunrise Egg Wrap and pancakes are vegetarian as well.',
        'The porridge uses Oatly, and the menu marks honey as vegetarian, not plant based. Meat and veggie foods are cooked in one busy kitchen at the branch. Nando\'s cannot promise they stay apart, so ask if this matters.',
      ],
    },
    {
      h: 'Why Are Nando\'s Breakfast Prices Higher at Gatwick?',
      img: 'sausage-egg-roll',
      p: [
        'The Gatwick menu shows higher prices than our standard UK branch list. A 1/2 Chicken costs £10.75 there, compared with £9.75 at our standard branch. Regular sides cost £5.25 at Gatwick, against £4.50 on our standard list.',
        'The same menu lists a 1/4 Chicken at £6.95 and a chicken burger at £10.25. So PERi-PERi chicken is on offer alongside the breakfast dishes. Use our full [menu with prices](/) to compare with a high street branch.',
      ],
    },
  ],
  tipsTitle: "Six Tips for Breakfast at Nando's Gatwick",
  tipsIntro:
    'These tips help you plan an early meal before your flight. They come from the menu itself and from the branch details we hold.',
  tips: [
    { h: 'Check Times Before You Fly', p: 'The branch opens at 4:00, but breakfast hours have changed before. Check the official branch page on the day you travel.' },
    { h: 'Allow Time After Security', p: 'The restaurant is airside, so you must pass security first. Leave enough time to order and eat before boarding starts.' },
    { h: 'Pick Poached Eggs', p: 'Poached eggs keep the two big plates lowest in calories. The Big Breakfast drops from 1,197 kcal fried to 1,067 kcal poached.' },
    { h: 'Share a Box of Natas', p: 'Four Pastel de Natas cost £9.00 together in a box. They make an easy shared treat while you wait at the gate.' },
    { h: 'Ask for Oat Milk', p: 'The menu says hot drinks can be made with oat milk on request. An oat Latte comes to 113 kcal instead of 83 kcal.' },
    { h: 'Tell the Team About Allergies', p: 'Speak to a manager about any allergy before you order at the till. The menu has a QR code that links to allergen information.' },
  ],
  faqs: [
    {
      question: "Does Nando's do breakfast in the UK?",
      answer: "Yes, but only at Gatwick Airport South Terminal, airside after security. Nando's describes it as the only place in the UK and Ireland with breakfast. High street branches open later in the day and serve the main menu.",
    },
    {
      question: "What time is Nando's breakfast at Gatwick?",
      answer: 'The Gatwick branch opens at 4:00 in the morning for early flyers. Breakfast service has been reported from around 4:55 until 10:30. Check the official branch page before you travel, as times can change.',
    },
    {
      question: "How much is a Nando's breakfast?",
      answer: 'Prices run from £2.95 for a Pastel de Nata to £15.95 for The Big Breakfast. Breakfast rolls cost between £8.95 and £10.25 on the June 2026 menu. These are airport prices, so they sit above high street prices.',
    },
    {
      question: "What is in the Nando's Big Breakfast?",
      answer: 'The Big Breakfast has chicken sausage, eggs, tomatoes, mushrooms, beans and two hash browns. It costs £15.95 and comes to 1,067 kcal with poached eggs. Choosing fried eggs instead raises the total to 1,197 kcal.',
    },
    {
      question: "Is there a vegetarian Nando's breakfast?",
      answer: 'Yes, The Big Veggie Breakfast swaps the sausage for grilled halloumi and avocado. It costs £15.95 and comes to 1,112 kcal with poached eggs. The Veggie Breakfast Roll is cheaper at £10.25 for 648 kcal.',
    },
    {
      question: "Does Nando's have a kids breakfast?",
      answer: 'Yes, the Nandinos breakfast costs £6.95 for a main and a drink. Children choose two pancakes or an egg on toast as their main. Drinks include orange juice, milk or a Pip Organic carton.',
    },
    {
      question: "Can I get PERi-PERi chicken at Nando's breakfast?",
      answer: 'The Gatwick breakfast menu also lists PERi-PERi chicken and the Grilled Chicken Burger. A 1/2 Chicken costs £10.75 there and comes to 579 kcal. Ask the team if you want chicken early in the morning.',
    },
    {
      question: "Can you eat Nando's breakfast without flying?",
      answer: 'The branch is airside, so you need to pass airport security to reach it. That normally means you need a boarding pass for a flight that day. People who are not flying usually cannot get to the restaurant.',
    },
  ],
  conclusion:
    "Nando's breakfast in the UK is served only at Gatwick Airport South Terminal. Prices on the June 2026 menu run from £2.95 up to £15.95. Pick The Big Breakfast for a full plate or a nata for a quick bite. Check the branch times before you fly, then enjoy your meal.",
};
