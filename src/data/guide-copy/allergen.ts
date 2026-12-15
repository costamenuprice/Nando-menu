import type { CategoryCopy } from '../category-copy';

// Allergen guide copy. Facts come from ITEM_ALLERGENS and MENU_ITEMS (checked 2026-12-05).
export const ALLERGEN_COPY: CategoryCopy = {
  intro: [
    "Need the Nando's allergen menu for the UK before you eat out? This page lists each dish with its allergens and the traces it may carry. Use the filter to hide dishes with gluten, milk, eggs, nuts and more.",
    'Our tables cover fourteen UK allergens across twelve menu categories. Nando\'s kitchens share grills, fryers and tools, so no dish is free of every trace. Always tell the team about an allergy before you order.',
  ],
  guideTitle: "How to Read the Nando's Allergen Menu",
  guideIntro:
    'The rows below explain the main allergens on the Nando\'s menu, dish by dish. Each one names safer choices and dishes to avoid, with real UK prices. Use them with the tables above and the allergen guide in your branch.',
  rows: [
    {
      h: "What Do Contains and May Contain Mean?",
      img: 'half-chicken',
      p: [
        'The Contains column lists allergens that are part of the recipe itself. The May Contain column lists traces that can come from shared grills or fryers. A dish with nothing under Contains can still carry a trace risk.',
        'The [1/2 Chicken](/peri-peri-chicken/half-chicken/) shows no recipe allergens in our data and costs £9.75. Its May Contain note lists milk, soya and gluten from shared grills. The same pattern applies to every plain flame grilled chicken cut.',
      ],
    },
    {
      h: "Which Nando's Dishes Contain Gluten?",
      img: 'grilled-chicken-wrap',
      p: [
        'Every burger bun, pitta, wrap and roll in our data contains gluten. The [Grilled Chicken Wrap](/burgers-pittas-wraps/grilled-chicken-wrap/) costs £8.95 and contains gluten from the tortilla. Garlic Bread, Hearty Grains and most desserts contain gluten as well.',
        'Plain chicken, chips, Spicy Rice and Macho Peas have no gluten ingredients in our data. Read our [gluten free menu](/nandos-gluten-free-menu/) for prices and safer swaps. Tell the team about coeliac disease before you choose your food.',
      ],
    },
    {
      h: "Which Nando's Dishes Contain Milk?",
      img: 'halloumi-sticks-dip',
      p: [
        '[Halloumi Sticks and Dip](/starter-menu/halloumi-sticks-dip/) cost £5.50 and contain milk from the cheese. Cheddar, Creamy Mash and PERi-Mac and Cheese contain milk as well. Corn on the Cob comes with butter, so ask for it plain.',
        'Dairy free diners can choose plain chicken, chips, Macho Peas and Spicy Rice. Mango Gelado costs £3.95 and uses a dairy free recipe in our data. The Bottomless Soft Swirl contains milk, so it does not suit a dairy free diet.',
      ],
    },
    {
      h: "Which Dishes Contain Eggs, Mustard or Celery?",
      img: 'coleslaw',
      p: [
        'A regular [Coleslaw](/sides-menu/coleslaw/) costs £4.50 and contains both eggs and mustard. The standard PERinaise contains eggs and celery, while Garlic PERinaise lists neither. Rainbow Slaw contains mustard but no eggs in our allergen data.',
        'The Grilled Chicken Burger costs £8.95 and contains gluten, eggs and celery. The Nandino Burger on the kids menu lists the same three allergens. Order plain chicken with simple sides if you need to avoid all three.',
      ],
    },
    {
      h: "Does Nando's Food Contain Nuts or Sesame?",
      img: 'peri-peri-nuts',
      p: [
        '[PERi-PERi Nuts](/starter-menu/peri-peri-nuts/) cost £4.50 and contain almonds, cashews and macadamia nuts. Spicy Rice may contain nuts, peanuts and sesame from the kitchen. Most cakes and the Pastel de Nata list tree nuts as a possible trace.',
        'Houmous with PERi-PERi Drizzle contains sesame and comes with pitta that has gluten. The Spiced Chickpea range also contains sesame in our allergen data. Chips, Macho Peas and plain chicken list no nuts or sesame in their recipes.',
      ],
    },
    {
      h: "Which Nando's Veggie and Vegan Dishes Contain Soya?",
      img: 'great-imitator-wrap',
      p: [
        '[The Great Imitator Wrap](/vegan-menu/great-imitator-wrap/) costs £8.95 and contains both gluten and soya. The Beanie Burger, Wrap and Pitta contain soya, eggs and milk as well. Plant based does not always mean free from the main allergens.',
        'Vegan diners can still enjoy plain sides like chips, Spicy Rice and Macho Peas. The Spicy Rice Bowl costs £9.95 and is a vegan dish in our menu data. See our [vegan menu](/vegan-menu/) for every plant based price and calorie figure.',
      ],
    },
    {
      h: "Where Are Sulphites on the Nando's Menu?",
      img: 'half-avocado',
      p: [
        'A [1/2 Avocado](/sauces/half-avocado/) costs £2.25 and contains sulphites below ten parts per million. Every wine on the drinks list contains sulphites, and so does Sxollie Cider. The Hearty Bowl and Sol Bowl also list sulphites in our data.',
        'Soft drinks, water and the iced teas list no allergens in our table. Beers like Sagres and Freedom Pils contain barley, which is a gluten cereal. Check the [drinks menu](/drinks-menu/) for every drink price and calorie figure.',
      ],
    },
    {
      h: "Allergens in Nando's Kids Meals",
      img: 'nandino-chicken-breast',
      p: [
        'The [Nandino Chicken Breast Fillet](/kids-menu/nandino-chicken-breast/) costs £6.95 and lists no recipe allergens. The Nandino 3 Chicken Wings also list none, with grill traces as the only risk. Both make simple, safer choices for children who have food allergies.',
        "Nandino Mac and Cheese contains milk, gluten and mustard in our allergen data. The Nandino Little Pitta contains gluten, milk and celery in its recipe. Always tell the team about a child's allergy before you order their meal.",
      ],
    },
  ],
  tipsTitle: 'Six Tips for Eating Out with Allergies',
  tipsIntro:
    'These tips help you use our tables safely at any UK branch. They support the advice of the restaurant team rather than replace it.',
  tips: [
    { h: 'Speak Up Before You Order', p: 'Tell the team about every allergy before you choose your food. They can check the branch allergen guide for the latest recipes.' },
    { h: 'Use the Filter Above', p: 'Pick an allergen in the filter to hide every dish that contains it. Then read the May Contain column to see the trace risks.' },
    { h: 'Start with Plain Chicken', p: 'Plain flame grilled chicken lists no recipe allergens in our allergen data. It gives the simplest base for most allergy friendly meals.' },
    { h: 'Ask About Shared Fryers', p: 'Chips, halloumi and other fried foods may share the same fryer. Ask how the fryers are used if small traces matter to you.' },
    { h: 'Check Every Extra', p: 'Dips, cheese and bread can add allergens to an otherwise safe dish. Check each extra on the [sauces page](/sauces/) before you add it.' },
    { h: 'Check Again Each Visit', p: 'Recipes and suppliers can change, so a safe choice may change too. Read the allergen guide again every time you visit a branch.' },
  ],
  faqs: [
    {
      question: "Where can I find the official Nando's allergen guide?",
      answer: "Ask the team at your branch to show you the allergen guide. Nando's also shares allergen information on its own official website. Our tables are an independent guide and do not replace the official one.",
    },
    {
      question: "Which Nando's dishes have no allergens?",
      answer: 'Plain flame grilled chicken, chips, Spicy Rice and Macho Peas list no recipe allergens. Most soft drinks and water also list none in our table. Shared grills and fryers still mean small traces are possible.',
    },
    {
      question: "Is Nando's PERi-PERi sauce allergen free?",
      answer: 'Our data lists no recipe allergens in the PERi-PERi bastings and bottled sauces. The Lemon and Herb and Extra Hot bottles may contain citrus peel shellac. A 125g bottle costs £2.25 at a standard UK branch.',
    },
    {
      question: "Does Nando's use nuts in its food?",
      answer: 'PERi-PERi Nuts contain almonds, cashews and macadamia nuts in our data. Spicy Rice may contain nuts and peanuts from the kitchen. Tell the team about a nut allergy before you order anything.',
    },
    {
      question: "Is Nando's PERinaise safe for an egg allergy?",
      answer: 'The standard PERinaise contains eggs and celery in our allergen data. Garlic PERinaise lists no eggs and is a vegan dip on our list. Each of these dips costs £1.25 at a standard UK branch.',
    },
    {
      question: "Is Nando's halloumi gluten free?",
      answer: 'Grilled Halloumi slices contain milk but no gluten in our allergen data. Halloumi Sticks are fried and may meet gluten in a shared fryer. Ask the team how your branch cooks them before you order.',
    },
    {
      question: "Can Nando's guarantee a meal is allergen free?",
      answer: 'No branch can promise a dish is free of every allergen trace. Grills, fryers and tools are shared across many dishes in the kitchen. Speak to the team so they can advise you on the safest choice.',
    },
    {
      question: 'How many allergens does this allergen menu track?',
      answer: 'Our tables track the fourteen allergens that UK food law asks restaurants to declare. They cover twelve menu categories, from starters right through to drinks. Use the filter at the top to hide the allergens you avoid.',
    },
  ],
  conclusion:
    "The Nando's allergen menu is easier to use once you know the main patterns. Plain chicken and simple sides carry the fewest recipe allergens in our data. Bread, cheese, dips and desserts add most of the gluten, milk and eggs. Use our tables to plan, then confirm your choice with the team before you order.",
};
