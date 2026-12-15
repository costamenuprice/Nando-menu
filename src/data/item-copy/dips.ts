import type { ItemCopy } from './types';

// Dips and extras (/sauces/). Churrasco PERinaise, Cheddar Cheese and Grilled Mushroom were not on
// the checked menu, so their pages say the price is unconfirmed.
const EXTRA_HEAD = ['Extra', 'Price', 'Calories'];

export const DIPS_COPY: Record<string, ItemCopy> = {
  'churrasco-perinaise': {
    h1: "Nando's Churrasco PERinaise Price and Calories",
    keyword: "Nando's Churrasco PERinaise",
    secondary: [],
    intro:
      "Dip fans often ask about the smoky barbecue version of the classic creamy mayo. Nando's Churrasco PERinaise is listed at £1.00 a pot in our menu data. It was missing from the menu we checked, so confirm it locally first. Our data shows 173 kcal, and our [Nando's price list](/) shows confirmed dips.",
    sections: [
      {
        h: 'Churrasco Dip Price and Availability',
        p: [
          'Our December 2026 check of a collection menu outside London did not list this dip. Some branches may still stock this smoky pot, so search the app first.',
          'Our older figure makes it cheaper than the standard creamy dips on that menu. The table compares it with two confirmed dips from the same branch.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Churrasco PERinaise', '£1.00', '173 kcal'],
            ['[PERinaise](/sauces/perinaise-dip/)', '£1.25', '159 kcal'],
            ['[Garlic PERinaise](/sauces/garlic-perinaise-dip/)', '£1.25', '176 kcal'],
          ],
        },
      },
      {
        h: 'What the Churrasco Dip Tastes Like',
        p: [
          'It blends smoky barbecue flavour and herbs into a creamy PERi-PERi mayo base. Our data describes the recipe as fully plant based, unlike the original dip.',
          'The smoky taste works well with chips, wings and flame grilled thighs. It brings flavour rather than strong heat, so mild eaters can enjoy it too.',
        ],
      },
      {
        h: 'Churrasco Dip Allergens and Diet',
        p: [
          'Our data lists this smoky dip as vegan and gluten free as served. No ingredient allergens are flagged in our allergen data for the pot.',
          'Because the dip is unconfirmed, the recipe may have changed since our data. Ask staff for the current sheet and see our [allergen menu](/allergen-menu/) before ordering.',
        ],
      },
      {
        h: 'Confirmed Dips to Try Instead',
        p: [
          'If your branch no longer stocks it, the [Garlic PERinaise](/sauces/garlic-perinaise-dip/) is also plant based. That garlic pot was confirmed on the December menu we checked.',
          'The original creamy dip is another option, though it contains eggs. Both confirmed dips cost a little more than the older smoky dip figure we hold.',
        ],
      },
      {
        h: 'Who the Churrasco Dip Suits',
        p: [
          'It suits vegans and anyone who likes smoky barbecue flavours with their chips. It also adds richness to plain grilled chicken without adding extra chilli heat.',
          'Check availability in the app before you plan an order around this pot. Our [dips and extras](/sauces/) page lists every dip and add on with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Churrasco PERinaise still sold?',
        a: 'We did not find it on the December 2026 collection menu we checked. Some branches may still sell it, so look in the app before you order.',
      },
      {
        q: 'Is the churrasco dip vegan?',
        a: 'Yes, our data describes the smoky dip as fully plant based. It is also marked gluten free, though recipes can change over time.',
      },
      {
        q: 'Is the churrasco dip spicy?',
        a: 'It has a PERi-PERi base but leans smoky rather than hot. Most mild eaters should find it comfortable with chips or wings.',
      },
      {
        q: 'What does churrasco mean?',
        a: 'Churrasco is a Portuguese and Brazilian word for grilled meat. Here it points to the smoky barbecue flavour in the creamy dip.',
      },
    ],
  },

  'grilled-halloumi-extra': {
    h1: "Nando's Grilled Halloumi Extra Price and Calories",
    keyword: "Nando's Grilled Halloumi Cheese",
    secondary: [],
    intro:
      "Cheese lovers often want to add halloumi to a burger, wrap or salad. Nando's Grilled Halloumi Cheese costs £2.50 as an extra at a standard branch. You get two thick slices of squeaky grilled halloumi, at 267 kcal. Every other add on sits on our [full Nando's menu](/) page with its price.",
    sections: [
      {
        h: 'Halloumi Extra Price',
        p: [
          'We confirmed this halloumi price on the collection menu we checked in December 2026. It is one of the dearer cheese extras, but you get two full slices.',
          'Branches in London and at travel hubs may charge a little more than this. The table compares the halloumi with two other popular add ons.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Grilled Halloumi Cheese (2 slices)', '£2.50', '267 kcal'],
            ['[1/2 Avocado](/sauces/half-avocado/)', '£2.25', '149 kcal'],
            ['[Grilled Pineapple](/sauces/grilled-pineapple/)', '£1.00', '39 kcal'],
          ],
        },
      },
      {
        h: 'What You Get With Two Slices',
        p: [
          'Two thick slices of halloumi are grilled until golden and slightly crisp outside. The cheese keeps its shape on the grill and squeaks when you bite it.',
          'It adds a salty, savoury layer to chicken burgers, pittas and wraps. Many diners also lay the slices over a salad or a bowl for extra filling.',
        ],
      },
      {
        h: 'Halloumi Calories and Protein',
        p: [
          'Two slices add a fair number of calories, so plan your meal around them. Halloumi is a firm cheese, so it adds protein as well as fat.',
          'We do not hold a full macro breakdown for this extra yet. Swapping one side for halloumi slices can keep your meal total more balanced.',
        ],
      },
      {
        h: 'Halloumi Allergens and Diet',
        p: [
          'Our allergen data lists milk as the main allergen in the grilled slices. Shared grill traces are possible, so tell staff if allergies are serious.',
          'Our dietary data marks the slices as vegetarian and gluten free as served. Read our [allergen menu](/allergen-menu/) before adding cheese to any meal in branch.',
        ],
      },
      {
        h: 'Best Dishes to Add Halloumi To',
        p: [
          'It pairs well with a chicken breast burger, a beanie wrap or a grain bowl. The salty cheese balances hot sauces, making extra hot dishes easier to enjoy.',
          'Vegetarians often add it to [The Big Cheese](/vegan-menu/the-big-cheese/) or a veggie pitta. Our [dips and extras](/sauces/) page lists every add on with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many slices of halloumi do I get?',
        a: 'The extra comes with two thick slices of grilled halloumi cheese. That is enough to top one burger, one wrap or a small salad.',
      },
      {
        q: 'Is the halloumi vegetarian?',
        a: 'Yes, our dietary data marks the grilled slices as vegetarian. Ask staff about the rennet used if that matters to you.',
      },
      {
        q: 'Is the halloumi gluten free?',
        a: 'Yes, our data marks it gluten free as served on its own. Shared grills mean traces of other allergens are still possible.',
      },
      {
        q: 'Can I order halloumi on its own?',
        a: 'Our data lists it as an extra to add to a dish. Ask staff whether your branch serves it as a standalone order.',
      },
    ],
  },

  'perinaise-dip': {
    h1: "Nando's PERinaise Dip Price and Calories",
    keyword: "Nando's PERinaise",
    secondary: [],
    intro:
      "Most diners know this creamy dip from chips, wings and chicken burgers. A pot of Nando's PERinaise costs £1.25 at a standard branch outside London. It is a creamy PERi-PERi spiced mayonnaise in a small dipping pot, at 159 kcal. Our [Nando's UK menu prices](/) page lists every other dip and extra.",
    sections: [
      {
        h: 'Creamy Dip Price',
        p: [
          'We confirmed this dip price on the collection menu we checked in December 2026. It costs the same as the garlic version, the chilli jam and the drizzle.',
          'It is one of the cheapest ways to add flavour to any meal. The table compares the classic pot with the two other creamy dips we list.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['PERinaise', '£1.25', '159 kcal'],
            ['[Garlic PERinaise](/sauces/garlic-perinaise-dip/)', '£1.25', '176 kcal'],
            ['[Churrasco PERinaise (unconfirmed)](/sauces/churrasco-perinaise/)', '£1.00', '173 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Creamy Dip',
        p: [
          'It is a creamy mayonnaise blended with PERi-PERi spices for a gentle warmth. The spice level is mild, so most people can enjoy it with ease.',
          'Diners dunk chips in it, spread it in burgers or pair it with wings. Some branches also use it inside certain burgers and pittas as standard.',
        ],
      },
      {
        h: 'Dip Allergens and Diet',
        p: [
          'Our allergen data lists eggs and celery as ingredients in this creamy dip. Mustard traces are also possible, so check if you have that allergy.',
          'Our dietary data marks the pot as vegetarian and gluten free as served. Vegans should choose the plant based garlic version, which contains no egg on our data.',
        ],
      },
      {
        h: 'Classic or Garlic PERinaise',
        p: [
          'The [Garlic PERinaise](/sauces/garlic-perinaise-dip/) costs the same and adds roasted garlic flavour. It has 17 kcal more per pot and suits vegans better than the classic.',
          'Choose the classic dip for a familiar creamy, lightly spiced taste with chips. Choose garlic if you love a stronger flavour with your chicken and sides.',
        ],
      },
      {
        h: 'Who the Creamy Dip Suits',
        p: [
          'It suits anyone who wants creamy flavour without much chilli heat. Children often enjoy it with fries, though it does contain a gentle PERi-PERi spice.',
          'Check our [allergen menu](/allergen-menu/) first if eggs or celery are a concern for you. Our [dips and extras](/sauces/) page lists every dip with prices and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is PERinaise?',
        a: 'It is a creamy mayonnaise mixed with PERi-PERi spices for gentle warmth. It is a popular dip for chips, wings and burgers.',
      },
      {
        q: 'Is the creamy dip spicy?',
        a: 'It has a gentle warmth from the spices rather than strong heat. Most people who usually avoid hot food still enjoy it with chips.',
      },
      {
        q: 'Is the creamy dip vegan?',
        a: 'No, our allergen data lists eggs in the classic recipe. The garlic version is fully plant based according to our menu data.',
      },
      {
        q: 'Can I buy a bottle to take home?',
        a: 'Our data covers the dipping pot sold in branch only. Supermarket bottles are a separate product, so check those labels.',
      },
    ],
  },

  'garlic-perinaise-dip': {
    h1: "Nando's Garlic PERinaise Price and Calories",
    keyword: "Nando's Garlic PERinaise",
    secondary: [],
    intro:
      "Garlic fans often want a richer dip than the classic creamy mayo. A pot of Nando's Garlic PERinaise costs £1.25 at a standard branch outside London. It is a plant based roasted garlic and PERi-PERi creamy dip, at 176 kcal. Our [Nando's menu and prices](/) page lists every other dip to compare.",
    sections: [
      {
        h: 'Garlic Dip Price',
        p: [
          'This garlic pot price comes from the collection menu we reviewed in December 2026. It costs exactly the same as the classic creamy dip on that menu.',
          'Branches in London, airports and stations may charge a little more for dips. The table compares the garlic pot with two other dips we list.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Garlic PERinaise', '£1.25', '176 kcal'],
            ['[PERinaise](/sauces/perinaise-dip/)', '£1.25', '159 kcal'],
            ['[Chilli Jam](/sauces/chilli-jam/)', '£1.25', '61 kcal'],
          ],
        },
      },
      {
        h: 'What the Garlic Dip Tastes Like',
        p: [
          'Roasted garlic gives this dip a deeper, more savoury flavour than the classic pot. PERi-PERi spice adds a mild warmth without making it properly hot.',
          'It is great with chips, garlic bread, wings and flame grilled thighs. Many diners order one pot of each creamy dip to share at the table.',
        ],
      },
      {
        h: 'Garlic Dip Allergens and Diet',
        p: [
          'Our data describes the garlic pot as plant based, vegan and gluten free. No ingredient allergens are flagged for this dip in our allergen data.',
          'Recipes can change, so always check the latest allergen information with staff in branch first. Our [allergen menu](/allergen-menu/) lists allergens for every dip and side we cover.',
        ],
      },
      {
        h: 'Garlic Dip Calories',
        p: [
          'The garlic pot has slightly more calories than the classic creamy dip. A creamy dip adds up quickly if you order several pots with chips.',
          'The chilli jam is a much lighter option at well under half the calories. Sharing one pot between two people also keeps the total down nicely.',
        ],
      },
      {
        h: 'Who the Garlic Dip Suits',
        p: [
          'It suits vegans who want a creamy dip, as the classic pot contains egg. Garlic lovers will enjoy it with almost every side on the menu.',
          'It also adds flavour to plain chicken for anyone avoiding hotter bastings. Our [dips and extras](/sauces/) page compares every dip on price and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Garlic PERinaise vegan?',
        a: 'Yes, our data describes the garlic dip as plant based. It is also marked gluten free in our dietary data for the pot.',
      },
      {
        q: 'Is the garlic dip spicy?',
        a: 'It has a mild PERi-PERi warmth with a strong garlic flavour. Most people find it gentle enough to enjoy with chips or wings.',
      },
      {
        q: 'Which creamy dip has fewer calories?',
        a: 'The classic creamy dip has 17 kcal fewer per pot on our data. Both creamy dips are much richer than the sweet chilli jam pot.',
      },
      {
        q: 'Does the garlic dip contain egg?',
        a: 'No, our data lists it as plant based, so it should contain no egg. Ask staff to confirm the current recipe in branch before ordering it.',
      },
    ],
  },

  'peri-chicken-gravy': {
    h1: "Nando's PERi-Chicken Gravy Price and Calories",
    keyword: "Nando's PERi-Chicken Gravy",
    secondary: [],
    intro:
      "Mash and chip fans often ask whether there is a gravy for their sides. Nando's PERi-Chicken Gravy costs £2.25 at a standard branch outside London. It is a rich savoury chicken gravy with a gentle PERi-PERi kick, at 39 kcal. Our [Nando's food menu](/) page lists every other dip and extra.",
    sections: [
      {
        h: 'Gravy Price',
        p: [
          'We confirmed the gravy price on the collection menu we checked in December 2026. It costs more than the small dip pots but less than most protein extras.',
          'Prices may be slightly higher in London and at travel hub branches. The table compares the gravy with two other sauces and extras we list.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['PERi-Chicken Gravy', '£2.25', '39 kcal'],
            ['[PERinaise](/sauces/perinaise-dip/)', '£1.25', '159 kcal'],
            ['[PERi-PERi Drizzle](/sauces/peri-peri-drizzle/)', '£1.25', '97 kcal'],
          ],
        },
      },
      {
        h: 'What the Gravy Tastes Like',
        p: [
          'It is a rich, savoury chicken gravy with a gentle, warming PERi-PERi kick. The heat is mild, so it adds comfort more than fire to your plate.',
          'Diners pour it over creamy mash, chips or a chicken breast. It works especially well on cold days when you want a warmer, saucier meal.',
        ],
      },
      {
        h: 'Lightest Sauce on the Menu',
        p: [
          'The gravy is far lighter than any of the creamy dips on our data. That makes it a smart choice if you want sauce without many extra calories.',
          'We do not hold a full macro breakdown for the gravy yet. Pairing it with mash rather than chips keeps the meal a little lighter overall.',
        ],
      },
      {
        h: 'Gravy Allergens',
        p: [
          'Our allergen data describes a gluten free recipe for this chicken gravy. Our data also says to check the kitchen allergen matrix in branch first.',
          'The gravy is made with chicken, so it is not suitable for vegetarians. Ask staff for the latest details and see our [allergen menu](/allergen-menu/) too.',
        ],
      },
      {
        h: 'Best Sides for the Gravy',
        p: [
          'It is a natural match for [Creamy Mash](/sides-menu/creamy-mash/) and a quarter chicken. Chips smothered in gravy are a comforting choice for hungry diners on cold days.',
          'Pour some over a grilled chicken breast for extra moisture and savoury flavour. Our [dips and extras](/sauces/) page lists every sauce and add on with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the PERi gravy gluten free?',
        a: 'Our allergen data describes a gluten free recipe for the gravy. Check the kitchen allergen matrix in branch to be sure.',
      },
      {
        q: 'Is the gravy vegetarian?',
        a: 'No, it is a chicken gravy, so it is not vegetarian. Vegetarians could try a creamy dip or the sweet chilli jam instead.',
      },
      {
        q: 'Is the gravy spicy?',
        a: 'It has a gentle, warming PERi-PERi kick rather than strong heat. Most diners who usually avoid spice should still enjoy it on mash.',
      },
      {
        q: 'What is the gravy best with?',
        a: 'Creamy mash and chips are the most natural partners for it. Some diners pour it over grilled chicken breast as well.',
      },
    ],
  },

  'chilli-jam': {
    h1: "Nando's Chilli Jam Price and Calories",
    keyword: "Nando's Chilli Jam",
    secondary: [],
    intro:
      "Diners who like sweet heat often ask about the sticky red pot beside the dips. Nando's Chilli Jam costs £1.25 at a standard branch outside London. It is a sweet and tangy red pepper and chilli preserve, at 61 kcal. Our [Nando's menu prices](/) page lists every other dip to compare.",
    sections: [
      {
        h: 'Jam Pot Price',
        p: [
          'We confirmed this jam pot price on the collection menu we checked in December 2026. It costs the same as the creamy dips and the drizzle on that menu.',
          'That makes it an easy way to add sweet heat to any meal. The table compares the jam with two other sweet or spicy pots.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Chilli Jam', '£1.25', '61 kcal'],
            ['[PERi-Honey](/sauces/peri-honey/)', '£1.25', '132 kcal'],
            ['[PERinaise](/sauces/perinaise-dip/)', '£1.25', '159 kcal'],
          ],
        },
      },
      {
        h: 'What the Jam Tastes Like',
        p: [
          'It blends sweet red pepper and chilli into a sticky, tangy preserve. The sweetness comes first, followed by a gentle and warming chilli kick.',
          'It works well with halloumi, chips and chicken burgers for a lovely sweet contrast. Some diners also spoon it onto grilled thighs for a sticky, sweet glaze.',
        ],
      },
      {
        h: 'Light Dip Choice',
        p: [
          'The jam has far fewer calories than any of the creamy mayo dips. It still contains sugar, so a single pot is plenty for most meals.',
          'We do not hold a full macro breakdown for this preserve yet. Swapping a creamy dip for the jam is an easy way to save calories.',
        ],
      },
      {
        h: 'Jam Allergens and Diet',
        p: [
          'Our data lists the sticky preserve as vegan and gluten free as served. No ingredient allergens are flagged for the pot in our allergen data.',
          'Recipes may change, so check the latest information with staff in branch. Our [allergen menu](/allergen-menu/) covers every dip and extra we hold in more detail.',
        ],
      },
      {
        h: 'Who the Jam Suits',
        p: [
          'It suits vegans and anyone who likes sweet and spicy flavours together on one plate. It also suits calorie counters who still want a dip with their chips.',
          'Try it with [Halloumi Sticks](/starter-menu/halloumi-sticks-dip/) or a veggie burger for a sweet contrast. Our [dips and extras](/sauces/) page lists every pot with its price.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the chilli jam spicy?',
        a: 'It is sweet first with a gentle chilli kick afterwards. Most diners find it much milder than the hotter PERi-PERi sauces on offer.',
      },
      {
        q: 'Is the chilli jam vegan?',
        a: 'Yes, our dietary data marks the jam as vegan and gluten free. Check with staff in case the recipe has changed recently.',
      },
      {
        q: 'What goes well with chilli jam?',
        a: 'Halloumi, chips and chicken burgers all pair well with the sweet heat. Some diners also add it to grilled chicken thighs as a glaze.',
      },
      {
        q: 'Is the jam lighter than the creamy dips?',
        a: 'Yes, it has well under half the calories of the creamy mayo dips. It still contains sugar, so one pot is usually plenty.',
      },
    ],
  },

  'cheddar-cheese-extra': {
    h1: "Nando's Cheddar Cheese Extra Price and Calories",
    keyword: "Nando's Cheddar Cheese",
    secondary: [],
    intro:
      "Burger fans often want to add a slice of melted cheese to their order. Nando's Cheddar Cheese is listed at £1.00 as an extra in our menu data. It was not on the menu we checked, so confirm it at your branch. Our data shows 79 kcal, and our [Nando's menu with prices](/) lists confirmed extras.",
    sections: [
      {
        h: 'Cheddar Slice Price and Availability',
        p: [
          'Our December 2026 check of a collection menu outside London did not list this slice. Some branches may still offer it, so check the app before ordering.',
          'Our older figure makes it one of the cheapest extras on the menu. The table compares the slice with two other add ons that we did confirm.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Cheddar Cheese', '£1.00', '79 kcal'],
            ['[Grilled Halloumi Cheese (2 slices)](/sauces/grilled-halloumi-extra/)', '£2.50', '267 kcal'],
            ['[Grilled Pineapple](/sauces/grilled-pineapple/)', '£1.00', '39 kcal'],
          ],
        },
      },
      {
        h: 'What the Cheddar Slice Adds',
        p: [
          'It is a mature cheddar slice that melts over a burger, pitta or loaded chips. The cheese adds a sharp, creamy flavour that balances hotter PERi-PERi bastings.',
          'A single slice is small, so it adds taste without making the meal heavy. Many diners pair it with grilled pineapple for a sweet and savoury burger.',
        ],
      },
      {
        h: 'Cheddar Allergens and Diet',
        p: [
          'Our allergen data lists milk as the only allergen in the cheddar slice. Our dietary data marks it as vegetarian and gluten free on its own.',
          'Because the slice is unconfirmed, the cheese used may have changed in branch. Ask staff and check our [allergen menu](/allergen-menu/) if dairy is a concern.',
        ],
      },
      {
        h: 'Cheddar or Halloumi',
        p: [
          'The [Grilled Halloumi](/sauces/grilled-halloumi-extra/) extra is confirmed and gives you two thick slices. It costs more and adds far more calories than one thin cheddar slice.',
          'Choose cheddar for a melted, classic burger cheese at a low price. Choose halloumi for a firmer, salty and filling topping on burgers or salads.',
        ],
      },
      {
        h: 'Who the Cheddar Slice Suits',
        p: [
          'It suits burger fans who want a classic cheese melt on their chicken. It also suits vegetarians topping a veggie burger or a bean pitta.',
          'Check the app first, since this slice may not be sold at every branch. Our [dips and extras](/sauces/) page lists every confirmed add on with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I still add cheddar to a burger?',
        a: 'The slice was not on the December 2026 collection menu we checked. Ask staff or check the app, as some branches may still offer it.',
      },
      {
        q: 'Is the cheddar slice vegetarian?',
        a: 'Our dietary data marks the slice as vegetarian and gluten free. Ask staff about the rennet if that matters to you.',
      },
      {
        q: 'How many calories does cheddar add?',
        a: 'Our data lists a small number of calories for one slice. Halloumi adds far more because you get two thick slices.',
      },
      {
        q: 'What is the cheddar slice best on?',
        a: 'It melts well over chicken burgers, pittas and loaded chips. Many diners pair it with grilled pineapple for a sweet and savoury contrast.',
      },
    ],
  },

  '2-boneless-thighs-extra': {
    h1: "Nando's 2 Boneless Chicken Thighs Extra Price and Calories",
    keyword: "Nando's 2 Boneless Chicken Thighs",
    secondary: [],
    intro:
      "Diners wanting more protein often add extra chicken to a salad or bowl. Nando's 2 Boneless Chicken Thighs cost £5.25 as an extra at a standard branch. You get two flame grilled thighs in your chosen PERi-PERi basting, at 353 kcal. Our [Nando's prices](/) page lists every other extra and add on.",
    sections: [
      {
        h: 'Thighs Extra Price',
        p: [
          'We confirmed the thighs price on the collection menu we checked in December 2026. It is the dearest extra we list, but it adds a full serving of chicken.',
          'Prices may be higher in London and at airport or station branches. The table compares the thighs with the other protein extras on the menu.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['2 Boneless Chicken Thighs', '£5.25', '353 kcal'],
            ['[Grilled Chicken Breast](/sauces/grilled-chicken-breast-extra/)', '£4.25', '138 kcal'],
            ['[PERi-Plant Fillet](/sauces/peri-plant-fillet-extra/)', '£4.20', '100 kcal'],
          ],
        },
      },
      {
        h: 'Thighs Protein and Macros',
        p: [
          'The two thighs deliver 42.8g of protein, the most of any extra we list. Fat comes to 18.6g, with just 0.2g of carbs in the portion.',
          'Fibre sits at 0.7g and salt at 1.1g for the pair of thighs. That makes them a strong choice for anyone tracking protein after the gym.',
        ],
      },
      {
        h: 'Choose Your PERi-PERi Basting',
        p: [
          'The thighs are spice customisable, so you choose a basting from mild to extra hot. Lemon and Herb suits cautious eaters, while hotter levels add real heat.',
          'Thighs stay juicy on the grill, so they suit stronger bastings well. Our [spice levels guide](/nandos-spice-levels/) explains each basting from the mildest to the hottest.',
        ],
      },
      {
        h: 'Thighs Allergens',
        p: [
          'Our allergen data lists no ingredient allergens in the grilled thighs themselves. Milk, soya and gluten traces are possible because the grills are shared.',
          'Our dietary data marks the thighs as gluten free and high in protein. Check our [allergen menu](/allergen-menu/) and tell staff about any allergy before ordering extra chicken.',
        ],
      },
      {
        h: 'Best Dishes to Add Thighs To',
        p: [
          'They turn a side salad or grain bowl into a filling main meal. Many diners also add them to a platter when the table is extra hungry.',
          'Thighs suit [Spicy Rice](/sides-menu/spicy-rice/) and coleslaw for a simple high protein plate. Our [dips and extras](/sauces/) page lists every protein add on with its price.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much protein is in two thighs?',
        a: 'Our data lists 42.8g of protein for the two thighs. That is the highest protein figure of any extra we cover.',
      },
      {
        q: 'Can I choose the spice level for the thighs?',
        a: 'Yes, our data marks the two thighs as fully spice customisable. Choose any basting from mild Lemon and Herb up to extra hot.',
      },
      {
        q: 'Are the thighs gluten free?',
        a: 'Our dietary data marks them gluten free, but grills are shared. Traces of gluten, milk and soya are possible from those shared grills.',
      },
      {
        q: 'Are the extra thighs halal?',
        a: 'Halal status depends on the branch you visit, so always check first. Read our [halal guide](/is-nandos-halal/) and check with staff before you order.',
      },
    ],
  },

  'grilled-chicken-breast-extra': {
    h1: "Nando's Grilled Chicken Breast Extra Price and Calories",
    keyword: "Nando's Grilled Chicken Breast",
    secondary: [],
    intro:
      "Calorie counters often want lean chicken to add to a salad or wrap. A Nando's Grilled Chicken Breast costs £4.25 as an extra at a standard branch. It is a lean flame grilled breast in your chosen basting, at 138 kcal. Every other extra is listed on our [Nando's menu UK](/) page with its price.",
    sections: [
      {
        h: 'Chicken Breast Extra Price',
        p: [
          'This breast price comes from the collection menu we reviewed in December 2026. It costs a pound less than the boneless thighs extra on that menu.',
          'London and travel hub branches may charge a little more than this figure. The table compares the breast with the other protein extras we hold.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Grilled Chicken Breast', '£4.25', '138 kcal'],
            ['[2 Boneless Chicken Thighs](/sauces/2-boneless-thighs-extra/)', '£5.25', '353 kcal'],
            ['[Beanie Patty](/sauces/beanie-patty-extra/)', '£4.20', '261 kcal'],
          ],
        },
      },
      {
        h: 'Lean Protein Choice',
        p: [
          'Our data describes the breast as lean, with around 29g of protein. That gives you plenty of protein for far fewer calories than the thighs.',
          'We do not hold a full macro breakdown for the breast extra yet. It suits anyone building a lighter meal with salad, grains or long stem broccoli.',
        ],
      },
      {
        h: 'Pick a Basting for the Breast',
        p: [
          'You can choose the basting, from mild Lemon and Herb up to extra hot. Breast meat is leaner than thigh, so ask for extra basting if you like juiciness.',
          'Hotter bastings add flavour without adding many calories to the lean breast. Our [spice levels guide](/nandos-spice-levels/) explains every basting and its heat.',
        ],
      },
      {
        h: 'Chicken Breast Allergens',
        p: [
          'Our allergen data lists no ingredient allergens in the grilled breast itself. Shared grills mean milk, soya and gluten traces are possible in branch.',
          'Our dietary data marks the grilled breast as gluten free and high in protein. Read our [allergen menu](/allergen-menu/) and tell staff about any allergies before ordering chicken.',
        ],
      },
      {
        h: 'Best Dishes to Add the Breast To',
        p: [
          'It works well on a Caesar salad, a grain bowl or inside a wrap. Many diners add it to a side salad to make a light, high protein lunch.',
          'Try it with [Long Stem Broccoli](/sides-menu/long-stem-broccoli/) for a very lean plate. Our [dips and extras](/sauces/) page lists every protein add on with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much protein is in the chicken breast extra?',
        a: 'Our menu data describes it as having around 29g of protein. That makes it a lean way to add protein to any meal.',
      },
      {
        q: 'Is the breast leaner than the thighs?',
        a: 'Yes, the breast has far fewer calories than the two thighs on our data. The two thighs do give you more protein overall, though.',
      },
      {
        q: 'Can I choose the spice for the breast?',
        a: 'Yes, our data marks the chicken breast extra as spice customisable. Pick any basting from mild Lemon and Herb to extra hot.',
      },
      {
        q: 'Is the chicken breast gluten free?',
        a: 'Our data marks it gluten free, though grills are shared with other dishes. Tell staff about any coeliac needs when you place your order.',
      },
    ],
  },

  'grilled-pineapple': {
    h1: "Nando's Grilled Pineapple Price and Calories",
    keyword: "Nando's Grilled Pineapple",
    secondary: [],
    intro:
      "Burger fans often add something sweet to balance a hot PERi-PERi basting. Nando's Grilled Pineapple costs £1.00 as an extra at a standard branch outside London. You get a caramelised chargrilled pineapple ring, at 39 kcal. Our [Nando's price list](/) shows every other add on and dip with its price.",
    sections: [
      {
        h: 'Pineapple Extra Price',
        p: [
          'We confirmed the pineapple price on the collection menu we checked in December 2026. It is one of the cheapest extras on that menu, alongside breads.',
          'That makes it an easy and low cost way to change a burger. The table compares the ring with two other popular burger toppings.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Grilled Pineapple', '£1.00', '39 kcal'],
            ['[1/2 Avocado](/sauces/half-avocado/)', '£2.25', '149 kcal'],
            ['[Grilled Halloumi Cheese (2 slices)](/sauces/grilled-halloumi-extra/)', '£2.50', '267 kcal'],
          ],
        },
      },
      {
        h: 'What the Pineapple Ring Adds',
        p: [
          'The ring is chargrilled until caramelised, which brings out its natural sweetness. That sweet juice cools down hot bastings and adds freshness to every bite.',
          'Many diners slip it inside a chicken burger with a slice of cheese. It also works on the side of a plain chicken breast or thigh plate.',
        ],
      },
      {
        h: 'Lightest Extra on the Menu',
        p: [
          'The pineapple ring is tied with the gravy as the lightest extra we list. That makes it a great topping if you are watching your calories.',
          'We do not hold a full macro breakdown for the pineapple ring yet. Fruit sugar is the main source of calories, with very little fat at all.',
        ],
      },
      {
        h: 'Pineapple Allergens and Diet',
        p: [
          'Our data lists the pineapple ring as vegan and gluten free as served. Shared grill traces are possible, as the ring cooks beside other foods.',
          'Anyone with severe allergies should speak to staff before adding it to a dish. Our [allergen menu](/allergen-menu/) shows allergen details for every extra we hold.',
        ],
      },
      {
        h: 'Who the Pineapple Ring Suits',
        p: [
          'It suits diners who order hot bastings but want something sweet to balance them. It also suits calorie counters looking for a flavourful and very light burger topping.',
          'Try it in a [Butterfly Chicken Burger](/burgers-pittas-wraps/butterfly-burger/) for a sweet twist. Our [dips and extras](/sauces/) page lists every burger topping with its price.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the grilled pineapple vegan?',
        a: 'Yes, our dietary data marks the ring as vegan and gluten free. Shared grills mean traces of other foods are possible on the ring.',
      },
      {
        q: 'What is the pineapple best with?',
        a: 'It works best inside a chicken burger or beside hot grilled chicken. The fruity sweetness balances the heat of hotter PERi-PERi bastings nicely.',
      },
      {
        q: 'How many calories are in the pineapple ring?',
        a: 'Our data lists 39 kcal, one of the lowest figures of any extra. Most of those calories come from natural fruit sugar in the pineapple.',
      },
      {
        q: 'Can I add pineapple to a wrap?',
        a: 'Our data lists it as an extra for any dish on the menu. Ask staff when ordering and they can usually add it for you.',
      },
    ],
  },

  'half-avocado': {
    h1: "Nando's Half Avocado Extra Price and Calories",
    keyword: "Nando's 1/2 Avocado",
    secondary: [],
    intro:
      "Salad and burger fans often add avocado for extra creaminess and healthy fats. Adding a Nando's 1/2 Avocado extra costs £2.25 at a standard branch outside London. You get half a ripe avocado sliced fresh for your dish, at 149 kcal. Our [full Nando's menu](/) page lists every other topping with prices.",
    sections: [
      {
        h: 'Avocado Extra Price',
        p: [
          'We confirmed the avocado price on the collection menu we checked in December 2026. It costs exactly the same as the chicken gravy pot on that menu.',
          'Prices may be higher at London, airport and station branches than this figure. The table compares the avocado with two other fresh toppings we list.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['1/2 Avocado', '£2.25', '149 kcal'],
            ['[Grilled Pineapple](/sauces/grilled-pineapple/)', '£1.00', '39 kcal'],
            ['[Grilled Halloumi Cheese (2 slices)](/sauces/grilled-halloumi-extra/)', '£2.50', '267 kcal'],
          ],
        },
      },
      {
        h: 'What the Avocado Adds',
        p: [
          'Half a ripe avocado is sliced fresh and added to your salad, burger or pitta. It brings a cool, creamy texture that softens hotter PERi-PERi bastings nicely.',
          'Avocado contains mostly unsaturated fats, which many people prefer to cheese. It also adds fibre, helping a lighter meal feel more filling for longer.',
        ],
      },
      {
        h: 'Avocado Allergens and Diet',
        p: [
          'Our allergen data lists sulphites at under 10 parts per million for the avocado. That level is very low, but sensitive diners should still check with staff.',
          'Our dietary data marks the avocado as vegan and gluten free as served. Read our [allergen menu](/allergen-menu/) for details on every topping and extra.',
        ],
      },
      {
        h: 'Best Dishes to Add Avocado To',
        p: [
          'It suits grain bowls, Caesar salads and chicken breast pittas especially well. Vegans often add it to a plant based wrap for creaminess without dairy.',
          'Try it with a [Sol Bowl](/salads-bowls/sol-bowl/) for a fresh, filling and colourful lunch or dinner. Our [dips and extras](/sauces/) page lists every topping with its price.',
        ],
      },
      {
        h: 'Who the Avocado Suits',
        p: [
          'It suits vegans, salad lovers and anyone wanting creaminess without cheese or mayo. It also suits diners who find hotter bastings a little too fierce.',
          'Calorie counters should note it adds more than pineapple but far less than halloumi. One half is plenty for a single burger, wrap, pitta or salad bowl.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the avocado vegan?',
        a: 'Yes, our dietary data marks the avocado as vegan and gluten free. It is sliced fresh in the kitchen and added to your chosen dish.',
      },
      {
        q: 'Why does avocado list sulphites?',
        a: 'Our allergen data notes sulphites at under 10 parts per million. Sensitive diners should ask staff before ordering it with their meal.',
      },
      {
        q: 'What dishes suit avocado best?',
        a: 'Salads, grain bowls, wraps and chicken pittas all suit it well. It also helps cool down the heat of hotter PERi-PERi bastings.',
      },
      {
        q: 'Is avocado healthier than cheese?',
        a: 'Avocado has mostly unsaturated fats and fewer calories than halloumi on our data. Your best choice really depends on your own diet goals and tastes.',
      },
    ],
  },

  'grilled-mushroom': {
    h1: "Nando's Grilled Mushroom Extra Price and Calories",
    keyword: "Nando's Grilled Mushroom",
    secondary: [],
    intro:
      "Vegetarians often ask whether a meaty mushroom can be added to a burger or bowl. Nando's Grilled Mushroom is listed at £2.25 as an extra in our menu data. It was missing from the menu we checked, so confirm it locally. Our data shows 124 kcal, and our [Nando's UK menu prices](/) page lists confirmed extras.",
    sections: [
      {
        h: 'Mushroom Extra Price and Availability',
        p: [
          'Our December 2026 check of a collection menu outside London did not include this mushroom. A few branches may still sell it, so check the app first.',
          'The figure we hold may be out of date for your local branch. The table compares it with two confirmed plant based extras on the menu.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Grilled Mushroom', '£2.25', '124 kcal'],
            ['[1/2 Avocado](/sauces/half-avocado/)', '£2.25', '149 kcal'],
            ['[PERi-Plant Fillet](/sauces/peri-plant-fillet-extra/)', '£4.20', '100 kcal'],
          ],
        },
      },
      {
        h: 'What the Mushroom Tastes Like',
        p: [
          'It is a flame grilled Portobello mushroom brushed with a garlic and herb basting. The large cap has a meaty, juicy texture that suits burgers and pittas.',
          'It adds savoury depth to veggie dishes without needing any cheese or meat. Some diners also add it to a chicken burger for extra bulk.',
        ],
      },
      {
        h: 'Mushroom Allergens and Diet',
        p: [
          'Our data lists the grilled Portobello as vegan and gluten free on its own. Shared grill traces are possible because it cooks beside chicken and cheese.',
          'Because the extra is unconfirmed, check the latest recipe and allergens with staff first. Our [allergen menu](/allergen-menu/) covers the confirmed extras in more detail.',
        ],
      },
      {
        h: 'Confirmed Plant Based Alternatives',
        p: [
          'The [PERi-Plant Fillet](/sauces/peri-plant-fillet-extra/) is a confirmed vegan protein extra on the menu. Avocado is another confirmed plant based topping for burgers, bowls and wraps.',
          'Both options work well if your branch no longer grills Portobello mushrooms. Ask staff which veggie extras your local kitchen can add to your dish today.',
        ],
      },
      {
        h: 'Who the Mushroom Suits',
        p: [
          'It suits vegans and vegetarians who want a meaty texture in their burger. It also suits anyone adding savoury flavour to a salad or grain bowl.',
          'Check the app before you plan a meal around this extra. Our [dips and extras](/sauces/) page lists every add on we hold with its price.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the grilled mushroom still available?',
        a: 'Our team did not see this mushroom on the December 2026 collection menu. Some branches may still offer it, so look in the app first.',
      },
      {
        q: 'Is the mushroom vegan?',
        a: 'Our dietary data marks the Portobello as vegan and gluten free. Shared grills mean traces of chicken, cheese and other foods are possible.',
      },
      {
        q: 'What type of mushroom is it?',
        a: 'Our data describes a large Portobello mushroom with garlic and herb basting. It is grilled whole, which gives it a juicy and meaty texture.',
      },
      {
        q: 'What can I add the mushroom to?',
        a: 'It suits veggie burgers, pittas, wraps and grain bowls best. Some diners add it to a chicken burger for extra filling.',
      },
    ],
  },

  'peri-peri-drizzle': {
    h1: "Nando's PERi-PERi Drizzle Price and Calories",
    keyword: "Nando's PERi-PERi Drizzle",
    secondary: [],
    intro:
      "Heat seekers often want extra chilli oil to pour over their chicken or chips. Nando's PERi-PERi Drizzle costs £1.25 for a 20ml pot at a standard branch. It is a concentrated aromatic chilli oil for dipping or pouring, at 97 kcal. Our [Nando's menu and prices](/) page lists every other dip and extra.",
    sections: [
      {
        h: 'Drizzle Pot Price',
        p: [
          'We confirmed this drizzle price on the collection menu we checked in December 2026. It costs the same as the creamy dips and the chilli jam on that menu.',
          'Each pot holds 20ml, which is plenty for one plate of chicken. The table compares the oil with two other spicy or sweet pots.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['PERi-PERi Drizzle (20ml)', '£1.25', '97 kcal'],
            ['[Chilli Jam](/sauces/chilli-jam/)', '£1.25', '61 kcal'],
            ['[PERi-Honey](/sauces/peri-honey/)', '£1.25', '132 kcal'],
          ],
        },
      },
      {
        h: 'What the Chilli Oil Tastes Like',
        p: [
          'It is a concentrated chilli oil with an aromatic, warming flavour and real heat. A little goes a long way, so start with a small amount first.',
          'Diners pour it over chicken, rice and chips or use it as a dip. It adds heat without the creaminess of the mayo based pots.',
        ],
      },
      {
        h: 'Drizzle Calories',
        p: [
          'Most of the calories in the drizzle come from oil rather than sugar. Using half the pot halves the calories, which helps calorie counters.',
          'We do not hold a full macro breakdown for the drizzle yet. It still adds fewer calories than any of the creamy mayo dips we list.',
        ],
      },
      {
        h: 'Drizzle Allergens and Diet',
        p: [
          'Our data lists the chilli oil as vegan and gluten free as served. No ingredient allergens are flagged for this pot in our allergen data.',
          'Recipes can change, so check with staff if you have any food allergy. Our [allergen menu](/allergen-menu/) covers every dip and sauce we hold in detail.',
        ],
      },
      {
        h: 'Who the Drizzle Suits',
        p: [
          'It suits heat lovers who find their basting too mild once it arrives. It also suits vegans who want spice without dairy or egg.',
          'Pour a little over [Spicy Rice](/sides-menu/spicy-rice/) when you want an extra kick of heat. Our [dips and extras](/sauces/) page lists every hot and mild pot we cover.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How hot is the PERi drizzle?',
        a: 'It is a concentrated chilli oil with real heat in every drop. Start with a small amount and add more once you know how it tastes.',
      },
      {
        q: 'How much drizzle is in a pot?',
        a: 'Each pot holds 20ml of chilli oil according to our data. That is usually plenty for one plate of chicken and chips.',
      },
      {
        q: 'Is the drizzle vegan?',
        a: 'Yes, our dietary data marks the chilli oil as vegan and gluten free. Check with staff in case the recipe has changed since our data.',
      },
      {
        q: 'Is the drizzle the same as the bottled sauce?',
        a: 'Our data describes it as a chilli oil, not a table sauce. It is sold in a small pot for dipping or pouring.',
      },
    ],
  },

  'beanie-patty-extra': {
    h1: "Nando's Beanie Patty Extra Price and Calories",
    keyword: "Nando's Beanie Patty",
    secondary: [],
    intro:
      "Vegetarians often want a second patty to make their burger more filling. A Nando's Beanie Patty costs £4.20 as an extra at a standard branch outside London. It is a chickpea, cheddar and seed patty, at 261 kcal. Every other add on sits on our [Nando's food menu](/) page with its price.",
    sections: [
      {
        h: 'Patty Extra Price',
        p: [
          'We confirmed the patty price on the collection menu we checked in December 2026. It costs the same as the plant fillet extra on that menu.',
          'London and travel hub branches may charge slightly more than this figure. The table compares the patty with the other protein extras we list.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Beanie Patty', '£4.20', '261 kcal'],
            ['[PERi-Plant Fillet](/sauces/peri-plant-fillet-extra/)', '£4.20', '100 kcal'],
            ['[Grilled Chicken Breast](/sauces/grilled-chicken-breast-extra/)', '£4.25', '138 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Patty',
        p: [
          'It is made from chickpeas, cheddar cheese and seeds, then grilled until crisp. The cheese makes it vegetarian rather than vegan, according to our menu data.',
          'It is the same patty used in the beanie burger, pitta and wrap. Adding a second patty gives you a much more filling veggie meal.',
        ],
      },
      {
        h: 'Patty Allergens',
        p: [
          'Our allergen data lists milk, eggs and soya as ingredients in the patty. Sesame and gluten traces are possible because the grills are shared.',
          'That makes it unsuitable for vegans and anyone with egg, dairy or soya allergies. Read our [allergen menu](/allergen-menu/) and speak to staff before ordering an extra patty.',
        ],
      },
      {
        h: 'Patty or Plant Fillet',
        p: [
          'The [PERi-Plant Fillet](/sauces/peri-plant-fillet-extra/) costs the same and is fully vegan on our data. It has far fewer calories but contains wheat gluten and soya.',
          'Choose the bean patty for a cheesy and filling vegetarian option packed with seeds. Choose the plant fillet if you avoid dairy and eggs completely in your diet.',
        ],
      },
      {
        h: 'Who the Patty Suits',
        p: [
          'It suits vegetarians who want more filling in a burger, pitta or wrap. It also suits anyone adding plant protein to a side salad or a grain bowl.',
          'Try it in a [Beanie Burger](/vegan-menu/beanie-burger/) for a double patty meal. Our [dips and extras](/sauces/) page lists every veggie add on with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the beanie patty vegan?',
        a: 'No, it contains cheddar cheese and egg according to our data. The plant fillet is the vegan protein extra on the menu.',
      },
      {
        q: 'What is the beanie patty made from?',
        a: 'Our data lists chickpeas, cheddar cheese and seeds as the main ingredients. It is grilled until crisp on the outside and warm in the middle.',
      },
      {
        q: 'Is the beanie patty gluten free?',
        a: 'Gluten is not listed as an ingredient, but traces are possible from shared grills. Coeliacs should speak to staff first before adding this patty to a meal.',
      },
      {
        q: 'Can I add a patty to a salad?',
        a: 'Yes, our data lists it as an extra for any dish. It turns a side salad into a more filling vegetarian meal.',
      },
    ],
  },

  'peri-plant-fillet-extra': {
    h1: "Nando's PERi-Plant Fillet Extra Price and Calories",
    keyword: "Nando's PERi-Plant Fillet",
    secondary: [],
    intro:
      "Vegans often want a plant based protein to add to a salad or wrap. A Nando's PERi-Plant Fillet costs £4.20 as an extra at a standard branch. It is the plant fillet used in The Great Imitator, at 100 kcal. Our [Nando's menu prices](/) page lists every other extra and dip to compare.",
    sections: [
      {
        h: 'Plant Fillet Price',
        p: [
          'This fillet price comes from the collection menu we reviewed in December 2026. It costs exactly the same as the bean patty extra on that menu.',
          'Prices may be slightly higher at London, airport and station branches than this. The table compares the fillet with the other protein extras we list.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['PERi-Plant Fillet', '£4.20', '100 kcal'],
            ['[Beanie Patty](/sauces/beanie-patty-extra/)', '£4.20', '261 kcal'],
            ['[Grilled Chicken Breast](/sauces/grilled-chicken-breast-extra/)', '£4.25', '138 kcal'],
          ],
        },
      },
      {
        h: 'What the Plant Fillet Is',
        p: [
          'It is the same plant based fillet served in [The Great Imitator](/vegan-menu/great-imitator-wrap/) wrap. It is designed to give a chicken style bite without any meat.',
          'The fillet is grilled and can be added to almost any dish as an extra. It suits salads, bowls, wraps and pittas for a vegan protein boost.',
        ],
      },
      {
        h: 'Lightest Protein Extra',
        p: [
          'The fillet has the fewest calories of any protein extra on our data. It is even lighter than the lean chicken breast extra on the menu.',
          'We do not hold a full macro breakdown for this fillet yet. Pair it with salad or broccoli for a very light, plant based meal.',
        ],
      },
      {
        h: 'Plant Fillet Allergens',
        p: [
          'Our allergen data lists wheat gluten and soya as ingredients in the fillet. Milk traces are possible because the grills are shared with dairy foods.',
          'Coeliacs and anyone with a soya allergy should avoid this plant extra entirely. Check our [allergen menu](/allergen-menu/) and tell staff about allergies before you order the fillet.',
        ],
      },
      {
        h: 'Who the Plant Fillet Suits',
        p: [
          'It suits vegans who want a filling protein extra without dairy or eggs. It also suits calorie counters looking for the lightest protein option available.',
          'Strict vegans should ask about shared grills and cooking oils before ordering in branch. Our [dips and extras](/sauces/) page lists every plant based add on with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the PERi-Plant Fillet vegan?',
        a: 'Yes, our dietary data lists the grilled plant fillet as fully vegan. Shared grills mean small milk traces are possible in every branch.',
      },
      {
        q: 'Is the plant fillet gluten free?',
        a: 'No, our allergen data lists wheat gluten as an ingredient. Coeliacs should choose a different protein extra, such as chicken breast, instead.',
      },
      {
        q: 'Which dish uses the plant fillet?',
        a: 'Our data says it is the fillet used in The Great Imitator wrap. You can also add it to other dishes as an extra.',
      },
      {
        q: 'Is the fillet lighter than chicken breast?',
        a: 'Yes, it has fewer calories than the chicken breast extra on our data. The chicken breast likely gives you more protein per portion, though.',
      },
    ],
  },

  'toasted-pitta': {
    h1: "Nando's Toasted Pitta Extra Price and Calories",
    keyword: "Nando's Toasted Pitta",
    secondary: [],
    intro:
      "Diners often want warm bread to scoop up houmous or wrap around their chicken. A Nando's Toasted Pitta costs £1.00 as an extra at a standard branch outside London. It is a warm Lebanese style pitta bread, at 246 kcal. Our [Nando's menu with prices](/) page lists every other bread and extra.",
    sections: [
      {
        h: 'Pitta Bread Price',
        p: [
          'We confirmed this bread price on the collection menu we checked in December 2026. It costs the same as the tortilla and the roll on that menu.',
          'That makes it one of the cheapest extras you can add to a meal. The table compares the pitta with the two other breads we list.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Toasted Pitta', '£1.00', '246 kcal'],
            ['[Tortilla Wrap](/sauces/tortilla-wrap/)', '£1.00', '275 kcal'],
            ['[Portuguese Roll](/sauces/portuguese-roll/)', '£1.00', '278 kcal'],
          ],
        },
      },
      {
        h: 'What the Pitta Is Like',
        p: [
          'It is a Lebanese style pitta toasted until warm and slightly crisp outside. The pocket can be filled with chicken, salad or a spoonful of houmous.',
          'Many diners use it to make their own pitta at the table. It also works for dipping into creamy dips or mopping up sauce.',
        ],
      },
      {
        h: 'Pitta Calories',
        p: [
          'The pitta is the lightest of the three breads we list on the menu. It still adds a fair amount of carbs, so plan your sides around it.',
          'We do not hold a full macro breakdown for this bread yet. Sharing one between two people keeps it light if you only want a little.',
        ],
      },
      {
        h: 'Pitta Allergens and Diet',
        p: [
          'Our allergen data lists wheat gluten as an ingredient in the pitta. Soya and sesame traces are possible from shared preparation in the kitchen.',
          'Our dietary data marks the pitta as vegetarian, but it is not gluten free. Coeliacs should check our [allergen menu](/allergen-menu/) and our gluten free guide before ordering bread.',
        ],
      },
      {
        h: 'Who the Pitta Suits',
        p: [
          'It suits diners building their own pitta from a chicken plate and salad. It also pairs well with [Houmous with PERi Drizzle](/starter-menu/houmous-peri-drizzle/) as a starter.',
          'Lighter eaters may prefer it to the roll or the tortilla wrap. Our [dips and extras](/sauces/) page lists every bread and add on we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the pitta vegetarian?',
        a: 'Yes, our dietary data marks the toasted bread as vegetarian on the menu. It contains wheat gluten, so it is not suitable for coeliacs.',
      },
      {
        q: 'Which bread has the fewest calories?',
        a: 'The pitta is the lightest of the three breads on our data. The crusty roll has the most calories of the three breads we list.',
      },
      {
        q: 'What can I use the pitta for?',
        a: 'Fill it with chicken and salad or use it to scoop houmous. Many diners build their own pitta at the table from a chicken plate.',
      },
      {
        q: 'Is the pitta vegan?',
        a: 'Our menu data marks it vegetarian rather than vegan for now. Ask staff to check the current recipe if you avoid all animal products.',
      },
    ],
  },

  'tortilla-wrap': {
    h1: "Nando's Tortilla Wrap Extra Price and Calories",
    keyword: "Nando's Tortilla Wrap",
    secondary: [],
    intro:
      "Diners who order a chicken plate often want a soft wrap to build their own. A Nando's Tortilla Wrap costs £1.00 as an extra at a standard branch outside London. It is a soft flour tortilla ready for your fillings, at 275 kcal. Our [Nando's prices](/) page lists every other bread and add on.",
    sections: [
      {
        h: 'Tortilla Price',
        p: [
          'This tortilla price comes from the collection menu we reviewed in December 2026. It costs the same as the pitta and the roll on that menu.',
          'Prices may be slightly higher at London and travel hub branches than here. The table compares the tortilla with the two other breads we list.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Tortilla Wrap', '£1.00', '275 kcal'],
            ['[Toasted Pitta](/sauces/toasted-pitta/)', '£1.00', '246 kcal'],
            ['[Portuguese Roll](/sauces/portuguese-roll/)', '£1.00', '278 kcal'],
          ],
        },
      },
      {
        h: 'Build Your Own Wrap',
        p: [
          'A soft flour tortilla comes plain, ready for you to customise at the table. Fill it with chicken strips, slaw, salad and your favourite creamy dip.',
          'It suits diners who order a quarter chicken or chicken breast on its own. Rolling your own wrap often costs less than ordering a full wrap meal.',
        ],
      },
      {
        h: 'Tortilla Calories',
        p: [
          'The tortilla sits between the pitta and the roll on calories in our data. Most of those calories come from flour, so it is fairly high in carbs.',
          'We do not hold a full macro breakdown for this tortilla yet. Choose a light filling such as chicken breast and salad to balance it.',
        ],
      },
      {
        h: 'Tortilla Allergens and Diet',
        p: [
          'Our allergen data lists wheat gluten as an ingredient in the tortilla. Soya and milk traces are possible from shared preparation areas in each branch.',
          'Our dietary data marks the soft tortilla as vegetarian, but it is not gluten free. See our [allergen menu](/allergen-menu/) if you have coeliac disease or allergies.',
        ],
      },
      {
        h: 'Who the Tortilla Suits',
        p: [
          'It suits anyone who likes building their own wrap from a chicken plate. It also helps families share one whole chicken order across several hungry people.',
          'Compare it with the ready made [Chicken Wrap](/burgers-pittas-wraps/) range before you decide what to order. Our [dips and extras](/sauces/) page lists every bread extra with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the tortilla vegetarian?',
        a: 'Yes, our dietary data marks the flour tortilla as vegetarian on the menu. It contains wheat gluten, so coeliacs should avoid this bread extra.',
      },
      {
        q: 'Can I make my own chicken wrap?',
        a: 'Yes, order a chicken plate and a tortilla to build your own. Add slaw, salad and a creamy dip for extra flavour and crunch.',
      },
      {
        q: 'Is the tortilla gluten free?',
        a: 'No, our allergen data lists wheat gluten as an ingredient in the tortilla. Check our gluten free guide for safer options in branch.',
      },
      {
        q: 'Which bread suits a wrap best?',
        a: 'The tortilla is the only soft flatbread for rolling a wrap. The toasted pitta works better if you prefer a pocket style sandwich.',
      },
    ],
  },

  'portuguese-roll': {
    h1: "Nando's Portuguese Roll Extra Price and Calories",
    keyword: "Nando's Portuguese Roll",
    secondary: [],
    intro:
      "Diners often want a crusty roll to make a quick chicken sandwich at the table. A Nando's Portuguese Roll costs £1.00 as an extra at a standard branch outside London. It is a papo seco style roll, crusty outside and soft inside, at 278 kcal. Our [Nando's menu UK](/) page lists every other bread extra.",
    sections: [
      {
        h: 'Bread Roll Price',
        p: [
          'We confirmed this roll price on the collection menu we checked in December 2026. It costs the same as the pitta and the tortilla on that menu.',
          'That makes it an easy and cheap way to turn chicken into a sandwich. The table compares the roll with the two other breads we list.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['Portuguese Roll', '£1.00', '278 kcal'],
            ['[Toasted Pitta](/sauces/toasted-pitta/)', '£1.00', '246 kcal'],
            ['[Tortilla Wrap](/sauces/tortilla-wrap/)', '£1.00', '275 kcal'],
          ],
        },
      },
      {
        h: 'What a Papo Seco Is',
        p: [
          'Papo seco is a traditional Portuguese bread roll with a crisp, flaky crust. Inside, the crumb stays soft and light, which suits juicy grilled chicken well.',
          'It is a similar style of roll to the one used in many chicken burgers. Ordering it as an extra lets you build a sandwich your own way.',
        ],
      },
      {
        h: 'Roll Calories',
        p: [
          'The roll has the most calories of the three breads we list. The difference is small, though, so choose the bread you enjoy the most.',
          'We do not hold a full macro breakdown for the roll yet. Pair it with lean chicken breast and salad to keep the meal lighter.',
        ],
      },
      {
        h: 'Roll Allergens and Diet',
        p: [
          'Our allergen data lists wheat gluten as an ingredient in the crusty roll. Milk, eggs, soya, sesame and sulphite traces are also possible in branch.',
          'Our dietary data marks it as vegetarian, but it is not gluten free. Check our [allergen menu](/allergen-menu/) carefully if you have any of those allergies.',
        ],
      },
      {
        h: 'Who the Roll Suits',
        p: [
          'It suits diners who want a quick sandwich from a quarter chicken or chicken breast. It also suits anyone mopping up gravy or sauce left on their plate.',
          'Compare it with a ready made [Butterfly Chicken Burger](/burgers-pittas-wraps/butterfly-burger/) before you order. Our [dips and extras](/sauces/) page lists every bread extra with its price.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is a papo seco roll?',
        a: 'It is a traditional Portuguese bread roll with a crisp crust. The inside stays soft and light, which suits juicy grilled chicken.',
      },
      {
        q: 'Is the roll vegetarian?',
        a: 'Yes, our dietary data marks the crusty roll as vegetarian on the menu. It contains wheat gluten, so coeliacs should choose something else.',
      },
      {
        q: 'Can I make a chicken sandwich with the roll?',
        a: 'Yes, many diners add a roll to a chicken plate for a sandwich. Add a creamy dip or some salad to finish the sandwich off.',
      },
      {
        q: 'Which bread has the most calories?',
        a: 'The roll has the most calories of the three breads on our data. The toasted pitta has the fewest calories of the three breads.',
      },
    ],
  },

  'peri-honey': {
    h1: "Nando's PERi-Honey Price and Calories",
    keyword: "Nando's PERi-Honey",
    secondary: [],
    intro:
      "Diners who love sweet heat often ask about the honey pot on the dip list. A pot of Nando's PERi-Honey costs £1.25 at a standard branch outside London. It is floral honey infused with African Bird's Eye chilli, at 132 kcal. Our [Nando's price list](/) page shows every other dip and extra too.",
    sections: [
      {
        h: 'Honey Pot Price',
        p: [
          'We confirmed this honey pot price on the collection menu we checked in December 2026. It costs the same as the creamy dips and the chilli jam.',
          'It is an easy way to add sweetness and heat to a meal. The table compares the honey pot with two other sweet or spicy pots.',
        ],
        table: {
          head: EXTRA_HEAD,
          rows: [
            ['PERi-Honey', '£1.25', '132 kcal'],
            ['[Chilli Jam](/sauces/chilli-jam/)', '£1.25', '61 kcal'],
            ['[PERi-PERi Drizzle](/sauces/peri-peri-drizzle/)', '£1.25', '97 kcal'],
          ],
        },
      },
      {
        h: 'What the Chilli Honey Tastes Like',
        p: [
          'Sweet floral honey is infused with African Bird’s Eye chilli for a warm finish. The honey comes first, then the chilli builds gently on your tongue.',
          'It tastes great drizzled over halloumi, wings or a portion of crispy chips. Some diners also pour it over grilled thighs for a sticky glaze.',
        ],
      },
      {
        h: 'Honey Pot Calories',
        p: [
          'The honey pot has more calories than the chilli jam on our data. Almost all of those calories come from the natural sugars in honey.',
          'We do not hold a full macro breakdown for the chilli honey yet. Sharing a pot between two people is an easy way to cut the sugar.',
        ],
      },
      {
        h: 'Honey Allergens and Diet',
        p: [
          'Our allergen data lists milk for this pot and says to check the current batch. Our dietary data marks it as vegetarian and gluten free.',
          'Honey is not vegan, so plant based diners should choose the chilli jam. Check our [allergen menu](/allergen-menu/) and ask staff about the batch in branch.',
        ],
      },
      {
        h: 'Who the Honey Pot Suits',
        p: [
          'It suits anyone who loves sweet and spicy flavours with cheese or chicken. It is the same style of honey served with the halloumi sticks starter.',
          'Try it with [Halloumi Sticks and PERi-Honey](/starter-menu/halloumi-sticks-peri-honey/) for a full sharing starter. Our [dips and extras](/sauces/) page lists every sweet, creamy and spicy pot we cover.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is PERi-Honey spicy?',
        a: 'It is sweet first, with a warming chilli finish from Bird’s Eye chilli. Most diners find the chilli heat gentle rather than fierce or overpowering.',
      },
      {
        q: 'Is the chilli honey vegan?',
        a: 'No, honey is not vegan, and our data also lists milk. Vegans should choose the sweet chilli jam pot instead of this one.',
      },
      {
        q: 'What goes well with the chilli honey?',
        a: 'Halloumi, wings, chips and grilled thighs all suit the sweet heat. It also works well as a sticky glaze on grilled chicken.',
      },
      {
        q: 'Is the honey pot gluten free?',
        a: 'Our dietary data marks the honey pot as gluten free as served. Ask staff to confirm the current batch if you have coeliac disease.',
      },
    ],
  },
};
