import type { ItemCopy } from './types';

// Large (sharing) side prices are not on the checked menu, so the copy calls them unconfirmed.
const SIDE_HEAD = ['Side', 'Price', 'Calories'];

export const SIDE_COPY: Record<string, ItemCopy> = {
  'fully-loaded-chips': {
    h1: "Nando's Fully Loaded Chips Price and Calories",
    keyword: "Nando's Fully Loaded Chips",
    secondary: [],
    intro:
      "Groups often want one big sharing side that feels like a proper treat for all. Nando's Fully Loaded Chips cost £9.75 at a standard branch outside London. You get PERi-Salted Chips with melted cheese, pulled chicken and smoky sauce, at 1,174 kcal. Our [Nando's menu with prices](/) page lists every other side.",
    sections: [
      {
        h: 'Loaded Chips Price',
        p: [
          'We confirmed this price on the collection menu we checked outside London in December 2026. It costs more than double a regular portion of chips on that menu.',
          'The extra price covers the cheese, the pulled chicken and the sauce on top. The table compares it with plain chips and the loaded mac.',
        ],
        table: {
          head: SIDE_HEAD,
          rows: [
            ['Fully Loaded Chips', '£9.75', '1,174 kcal'],
            ['[PERi-Salted Chips](/sides-menu/peri-salted-chips/)', '£4.50', '498 kcal'],
            ['[Loaded PERi-Mac](/sides-menu/loaded-peri-mac/)', '£6.50', '621 kcal'],
          ],
        },
      },
      {
        h: 'What Is on the Loaded Chips',
        p: [
          'A sharing bowl of PERi-Salted Chips forms the base of this loaded side dish. Melted cheese, pulled chicken and a smoky sauce are piled on top.',
          'It eats almost like a main course because of the chicken and cheese. Our data shows no spice choice, so ask staff if you want extra heat.',
        ],
      },
      {
        h: 'Loaded Chips Calories and Macros',
        p: [
          'This is the highest calorie side we list, with 55g of fat in the bowl. Carbs reach 114.6g, mostly from the chips, with 9.2g of fibre.',
          'Protein is strong at 37.5g thanks to the pulled chicken on top. Salt is high at 4.5g, so sharing the bowl is a sensible idea.',
        ],
      },
      {
        h: 'Loaded Chips Allergens',
        p: [
          'Our allergen data lists milk from the melted cheese as the main allergen here. Traces from the shared fryer are possible, so allergies need extra care.',
          'Our data also suggests checking the PERi-Tamer glaze in store for allergens. Use our [allergen menu](/allergen-menu/) and speak to staff before ordering the bowl.',
        ],
      },
      {
        h: 'Sharing the Loaded Chips',
        p: [
          'Split between four people, each share comes to roughly 294 kcal of loaded chips. That makes it a fair sharing side for a group with mains.',
          'Eating the whole bowl alone adds more calories than most burgers on the menu. Pair it with lighter mains like a [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/) to balance the table.',
        ],
      },
      {
        h: 'Halal and Diet Notes for Loaded Chips',
        p: [
          'The pulled chicken means this side is not suitable for vegetarians or vegans. Plain chips are the meat free option if anyone at the table avoids chicken.',
          'Halal chicken is only served at certain branches across the UK. Families who need it should read our [halal guide](/is-nandos-halal/) before ordering this sharing side.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many people do the Fully Loaded Chips feed?',
        a: 'The bowl is designed for sharing between three or four people. One person could eat it as a main, but it is very filling.',
      },
      {
        q: 'Are the loaded chips vegetarian?',
        a: 'No, they are topped with pulled chicken, so they are not vegetarian. Choose plain PERi-Salted Chips instead if you want a meat free side.',
      },
      {
        q: 'Are the loaded chips spicy?',
        a: 'Our data shows no spice choice, and the sauce is smoky rather than hot. Add PERi-PERi sauce at the table if you want heat.',
      },
      {
        q: 'Are the Fully Loaded Chips gluten free?',
        a: 'Gluten is not a listed ingredient, but fryer traces are possible. Coeliacs should check the glaze and the fryer with staff first.',
      },
    ],
  },

  'peri-mac-cheese': {
    h1: "Nando's PERi-Mac and Cheese Price and Calories",
    keyword: "Nando's PERi-Mac & Cheese",
    secondary: [],
    intro:
      "Comfort food fans often want a richer side than chips or rice with their chicken. Nando's PERi-Mac & Cheese costs £5.50 at a standard branch outside London. It is macaroni in cheddar sauce with a crispy PERi-PERi crumb, at 494 kcal. You can compare it with every other side on our [Nando's prices](/) page.",
    sections: [
      {
        h: 'PERi Mac Price',
        p: [
          'This mac price comes from the collection menu we reviewed in December 2026. It costs £1.00 more than the standard regular sides like chips, rice or mash.',
          'The loaded version adds pulled chicken for another pound on that menu. The table compares the plain mac with both of those options.',
        ],
        table: {
          head: SIDE_HEAD,
          rows: [
            ['PERi-Mac & Cheese', '£5.50', '494 kcal'],
            ['[Loaded PERi-Mac](/sides-menu/loaded-peri-mac/)', '£6.50', '621 kcal'],
            ['[Creamy Mash](/sides-menu/creamy-mash/)', '£4.50', '308 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the PERi Mac',
        p: [
          'Macaroni pasta is coated in a rich cheddar cheese sauce and baked until hot. A crispy topping of PERi-PERi spiced breadcrumbs adds crunch and a little warmth.',
          'The mac contains no meat, so our dietary data lists it as vegetarian. The spiced crumb gives flavour, but there is no basting choice to make.',
        ],
      },
      {
        h: 'Mac Calories and Protein',
        p: [
          'Our data lists 21g of protein, which is high for a side dish. Fat comes to 25.5g, mostly from the cheese sauce and the crumb.',
          'Carbs reach 46g, with 2.5g of fibre and 2.1g of salt in the portion. It is filling enough to share between two people with mains.',
        ],
      },
      {
        h: 'PERi Mac Allergens',
        p: [
          'Our allergen data lists milk, gluten and mustard as ingredients in this side. No extra trace allergens are flagged in the data we hold for it.',
          'So the mac is unsuitable for coeliacs, vegans and anyone with a dairy allergy. Check our [allergen menu](/allergen-menu/) and confirm with staff before ordering it.',
        ],
      },
      {
        h: 'PERi Mac or Loaded Mac',
        p: [
          'The loaded version adds pulled chicken, PERi-Tamer sauce and spring onions on top. It has 127 kcal more and costs £1.00 extra on our data.',
          'Choose the plain mac for a vegetarian side that pairs with any chicken main. Choose the loaded mac if you want the side to feel like a small meal.',
        ],
      },
      {
        h: 'Who the PERi Mac Suits',
        p: [
          'It suits anyone wanting a rich, cheesy side instead of the usual chips. Older children who like pasta often enjoy it too, with its gentle spice.',
          'Pair it with a lean main like a [1/4 Chicken](/peri-peri-chicken/quarter-chicken/) to balance the meal. The full [sides menu](/sides-menu/) lists every side with prices and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the PERi-Mac and Cheese spicy?',
        a: 'The PERi-PERi breadcrumb adds a little warmth but not real heat. Most people find it mild, even if they avoid spicy food.',
      },
      {
        q: 'Is the PERi-Mac vegetarian?',
        a: 'Yes, our dietary data lists the plain mac as vegetarian. The loaded version adds chicken, so it is not vegetarian.',
      },
      {
        q: 'Is the PERi-Mac the same as the kids mac?',
        a: 'The kids version is a simpler cheddar macaroni without the spiced crumb. It is part of the Nandinos set meal for under tens.',
      },
      {
        q: 'Can I get the PERi-Mac in a large size?',
        a: 'Our data does not list a large size for this side. Order two portions instead if you want more for sharing at the table.',
      },
    ],
  },

  'loaded-peri-mac': {
    h1: "Nando's Loaded PERi-Mac Price and Calories",
    keyword: "Nando's Loaded PERi-Mac",
    secondary: [],
    intro:
      "Diners who love mac and cheese often want something heartier than a plain side. Nando's Loaded PERi-Mac costs £6.50 at a standard branch outside London. It is cheesy macaroni with pulled chicken, PERi-Tamer sauce and spiced crumb, at 621 kcal. Our [Nando's menu UK](/) page lists every other side with its own price.",
    sections: [
      {
        h: 'Loaded Mac Price',
        p: [
          'We confirmed this loaded mac price on a collection menu outside London in December. It costs £1.00 more than the plain PERi-Mac & Cheese on that menu.',
          'That extra pound pays for the pulled chicken, sauce and spring onions on top. The table compares it with the plain mac and the loaded chips.',
        ],
        table: {
          head: SIDE_HEAD,
          rows: [
            ['Loaded PERi-Mac', '£6.50', '621 kcal'],
            ['[PERi-Mac & Cheese](/sides-menu/peri-mac-cheese/)', '£5.50', '494 kcal'],
            ['[Fully Loaded Chips](/sides-menu/fully-loaded-chips/)', '£9.75', '1,174 kcal'],
          ],
        },
      },
      {
        h: 'What Is on the Loaded Mac',
        p: [
          'Cheesy macaroni forms the base, just like the plain PERi-Mac side dish. Pulled chicken, PERi-Tamer sauce, spring onions and a PERi-PERi crumb go on top.',
          'Our data describes it as new on the menu, so recipes may still change. There is no spice choice, as the sauce and crumb set the heat.',
        ],
      },
      {
        h: 'Loaded Mac Calories',
        p: [
          'It has 127 kcal more than the plain mac, mostly from the chicken and sauce. We do not hold a full macro breakdown for this newer side yet.',
          'The pulled chicken should add useful protein on top of the cheesy pasta. Ask your branch for the nutrition sheet if you need exact figures.',
        ],
      },
      {
        h: 'Loaded Mac Allergens',
        p: [
          'Our allergen data for this new side says to check ingredients in store. The plain mac lists milk, gluten and mustard, so expect those here too.',
          'Shared kitchen traces are also possible, as with every dish on the menu. Ask staff for the current allergen sheet and check our [allergen menu](/allergen-menu/) as well.',
        ],
      },
      {
        h: 'Loaded Mac or Plain Mac',
        p: [
          'The plain mac is vegetarian and £1.00 cheaper on our current data. The loaded mac adds chicken, which makes it heartier but not vegetarian.',
          'Choose the loaded version if the side really needs to fill you up at dinner. Choose the plain mac to keep the table vegetarian friendly and lighter.',
        ],
      },
      {
        h: 'Halal and Sharing Notes',
        p: [
          'The pulled chicken means halal rules matter for some families ordering this side. Halal chicken is only served at certain branches, as our [halal guide](/is-nandos-halal/) explains.',
          'The loaded mac shares well between two people alongside a main course each. Our [sides menu](/sides-menu/) page puts the plain and loaded mac side by side.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Loaded PERi-Mac spicy?',
        a: 'The PERi-Tamer sauce and spiced crumb add only a gentle warmth to the dish. It should suit most people who usually prefer milder food.',
      },
      {
        q: 'Is the Loaded PERi-Mac vegetarian?',
        a: 'No, it is topped with pulled chicken, so it is not vegetarian. The plain PERi-Mac & Cheese is the vegetarian version of this side.',
      },
      {
        q: 'Is the Loaded PERi-Mac new?',
        a: 'Our menu data describes it as new on the menu. Recipes for new dishes can change, so check the app for the latest details.',
      },
      {
        q: 'Can the Loaded PERi-Mac be a main?',
        a: 'At 621 kcal with chicken, it can work as a light main for one. Add a fresh side like broccoli to round out the meal.',
      },
    ],
  },

  'portuguese-tomato-salad': {
    h1: "Nando's Portuguese Tomato Salad Price and Calories",
    keyword: "Nando's Portuguese Tomato Salad",
    secondary: [],
    intro:
      "Diners wanting a fresh, light side often skip the chips and look for salad instead. Nando's Portuguese Tomato Salad costs £5.25 at a standard branch outside London. It has baby plum tomatoes, pickled red onion, cucumber and herbs, at 136 kcal. Our [Nando's price list](/) shows every other side and its calories too.",
    sections: [
      {
        h: 'Tomato Salad Price',
        p: [
          'This salad price comes from the collection menu we checked outside London in December 2026. It costs 75p more than the standard regular sides on that menu.',
          'It is one of the lightest sides we list, despite the slightly higher price. The table compares it with two other fresh, light sides.',
        ],
        table: {
          head: SIDE_HEAD,
          rows: [
            ['Portuguese Tomato Salad', '£5.25', '136 kcal'],
            ['[Rainbow Slaw](/sides-menu/rainbow-slaw/)', '£4.50', '132 kcal'],
            ['[Tenderstem® Broccoli](/sides-menu/long-stem-broccoli/)', '£4.50', '32 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Tomato Salad',
        p: [
          'Juicy baby plum tomatoes are mixed with pickled red onion and fresh cucumber. Fresh herbs and a house dressing bring the whole salad together nicely.',
          'It is listed as vegan and gluten free on our dietary data. There is no spice, so it works as a cooling side next to hot chicken.',
        ],
      },
      {
        h: 'Tomato Salad Calories and Macros',
        p: [
          'Our data lists 7.6g of fat, mostly from the house dressing on the salad. Carbs come to 14.1g, with 3.1g of fibre from the vegetables.',
          'Protein is low at 3.8g, and salt sits at 1.3g for the portion. It adds freshness to a meal without adding many calories at all.',
        ],
      },
      {
        h: 'Tomato Salad Allergens',
        p: [
          'Our allergen data lists no major ingredient allergens in this tomato salad at all. Milk traces are possible because preparation areas in the kitchen are shared.',
          'That makes it one of the safer sides for many common allergies. Still check our [allergen menu](/allergen-menu/) and tell staff about any serious allergy first.',
        ],
      },
      {
        h: 'Tomato Salad or Rainbow Slaw',
        p: [
          'Rainbow Slaw is 75p cheaper and has almost the same calories on our data. It adds crunch from beetroot and cabbage, but it contains mustard.',
          'Choose the tomato salad for a juicy, herby side with no listed allergens. Choose the slaw if you want more crunch and a punchier dressing.',
        ],
      },
      {
        h: 'Who the Tomato Salad Suits',
        p: [
          'It suits vegans, coeliacs and anyone wanting a light, fresh side with grilled chicken. It also balances heavier sides like chips when the table is sharing.',
          'Pair it with a [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/) for a lean, fresh meal. Our [sides menu](/sides-menu/) page lists fresher sides like this salad beside the heavier ones.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Portuguese Tomato Salad vegan?',
        a: 'Yes, our dietary data lists it as vegan and gluten free. Milk traces are possible from shared prep areas in the kitchen.',
      },
      {
        q: 'Is the tomato salad a good low calorie side?',
        a: 'Yes, it is one of the lightest sides we list on the menu. Only the broccoli and rainbow slaw come in lower on our data.',
      },
      {
        q: 'Does the tomato salad come in a large size?',
        a: 'Our data does not list a large size for this salad. Order two portions if you want more to share at the table.',
      },
      {
        q: 'Is the tomato salad spicy?',
        a: 'No, it has no chilli in the recipe on our data. It works well as a cooling side next to hotter chicken and spicy sauces.',
      },
    ],
  },

  'charred-corn': {
    h1: "Nando's Charred Corn Price and Calories",
    keyword: "Nando's Charred Corn",
    secondary: [],
    intro:
      "Corn lovers often wonder how this charred side differs from the classic corn cob. Nando's Charred Corn costs £5.25 at a standard branch outside London. It is flame charred sweetcorn in a PERi-seasoned plant based dressing, at 255 kcal. Our [full Nando's menu](/) page lists every other side on offer too.",
    sections: [
      {
        h: 'Charred Corn Price',
        p: [
          'We confirmed this price on the collection menu we checked in December 2026. It costs 75p more than the regular corn on the cob on that menu.',
          'The higher price covers the charred kernels and the seasoned plant based dressing. The table compares it with corn on the cob and spicy rice.',
        ],
        table: {
          head: SIDE_HEAD,
          rows: [
            ['Charred Corn', '£5.25', '255 kcal'],
            ['[Corn on the Cob](/sides-menu/corn-on-the-cob/)', '£4.50', '142 kcal'],
            ['[Spicy Rice](/sides-menu/spicy-rice/)', '£4.50', '246 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Charred Corn',
        p: [
          'Sweetcorn kernels are flame charred for a smoky flavour and slightly crisp edges. They are tossed in a PERi-seasoned dressing that is fully plant based.',
          'Our dietary data marks this corn side as both vegan and gluten free. There is no basting choice, but the PERi seasoning adds a gentle, smoky warmth.',
        ],
      },
      {
        h: 'Charred Corn Calories',
        p: [
          'It has 113 kcal more than a corn on the cob, mostly from the dressing. We do not hold a full macro breakdown for this side yet.',
          'Corn brings natural fibre and some gentle sweetness to the plate as well. Ask the branch for its nutrition guide if you track fat or salt closely.',
        ],
      },
      {
        h: 'Charred Corn Allergens',
        p: [
          'Our allergen data lists no major ingredient allergens in this corn side. Milk traces are possible because the grill is shared with other dishes.',
          'Unlike the cob, it does not come with butter, so dairy is not an ingredient. Check our [allergen menu](/allergen-menu/) and speak to staff about serious allergies.',
        ],
      },
      {
        h: 'Charred Corn or Corn on the Cob',
        p: [
          'Corn on the cob is cheaper and lighter, but it comes with butter. The charred kernels are vegan and easier to eat with a fork.',
          'Choose the charred kernels for a smoky, seasoned side with no dairy. Choose the cob if you want a classic side that children can hold easily.',
        ],
      },
      {
        h: 'Who the Charred Corn Suits',
        p: [
          'It suits vegans and anyone wanting a sweet, smoky side with grilled chicken. It also pairs well with rice or slaw on a shared table.',
          'Order it at the counter or in the app with your main. Our [sides menu](/sides-menu/) page compares this corn with every other side we list.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Charred Corn vegan?',
        a: 'Yes, this corn side is listed as vegan and gluten free on our data. The dressing is plant based, unlike the butter on the corn cob.',
      },
      {
        q: 'Is the Charred Corn spicy?',
        a: 'The PERi seasoning adds gentle warmth rather than strong heat. Most people find it mild enough to enjoy with any meal.',
      },
      {
        q: 'Is Charred Corn the same as in the bowls?',
        a: 'These smoky kernels also appear in the Lunch Fix bowls on our data. As a side, it comes on its own with the seasoned dressing.',
      },
      {
        q: 'Does the Charred Corn come in a large size?',
        a: 'Our data does not list a large size for this corn side. Ordering two regular portions is the simple way to share it widely.',
      },
    ],
  },

  'peri-salted-chips': {
    h1: "Nando's PERi-Salted Chips Price and Calories",
    keyword: "Nando's PERi-Salted Chips",
    secondary: [],
    intro:
      "Most diners order chips with their chicken but wonder how the PERi-Salted version compares. Nando's PERi-Salted Chips cost £4.50 for a regular portion at a standard branch outside London. They are crisp fries dusted with smoky PERi-PERi salt, at 498 kcal. Our [Nando's UK menu prices](/) page lists every side with prices and calories.",
    sections: [
      {
        h: 'PERi Chips Price and Sizes',
        p: [
          'The regular portion price was confirmed on the collection menu we checked in December 2026. It matches every other standard regular side on that menu.',
          'Our data also lists a large sharing size at £7.25, but that price is unconfirmed. The table compares regular and large portions with plain chips.',
        ],
        table: {
          head: ['Portion', 'Price', 'Calories'],
          rows: [
            ['PERi-Salted Chips (Regular)', '£4.50', '498 kcal'],
            ['PERi-Salted Chips (Large, unconfirmed)', '£7.25', '1,125 kcal'],
            ['[Chips (Regular)](/sides-menu/chips/)', '£4.50', '496 kcal'],
          ],
        },
      },
      {
        h: 'What Makes PERi Salt Different',
        p: [
          'The chips are crisp golden fries dusted with a smoky PERi-PERi salt blend. That seasoning adds a gentle warmth and a red tint to each chip.',
          'Plain chips use ordinary table salt instead and cost exactly the same on our data. The calorie difference between the two is only 2 kcal.',
        ],
      },
      {
        h: 'Chips Calories and Portions',
        p: [
          'A regular portion is one of the heavier standard sides on the menu. We do not hold a full macro breakdown for the chips yet.',
          'The large size has more than double the calories of a regular portion. Sharing a large portion between three people works out lighter per person.',
        ],
      },
      {
        h: 'PERi Chips Allergens',
        p: [
          'Our allergen data lists no major ingredient allergens in these chips. Traces from the shared fryer are possible, so serious allergies still need care.',
          'They are listed as both vegan and gluten free on our dietary data for chips. Coeliacs should ask about the fryer and check our [allergen menu](/allergen-menu/) first.',
        ],
      },
      {
        h: 'Lighter Swaps for the Chips',
        p: [
          '[Spicy Rice](/sides-menu/spicy-rice/) saves 252 kcal against a regular portion of these PERi chips. [Tenderstem® Broccoli](/sides-menu/long-stem-broccoli/) is far lighter still, at just 32 kcal per portion.',
          'Many people order one portion of chips and one lighter side to share. That keeps the classic chips on the table without doubling the total calories eaten.',
        ],
      },
      {
        h: 'Who the PERi Chips Suit',
        p: [
          'They suit almost anyone wanting a classic side with a little extra flavour. Vegans and coeliacs may find them a safe choice, subject to fryer checks.',
          'They come with most platters as one of the side choices too. Our [sides menu](/sides-menu/) page shows how these chips compare with every other side.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are PERi-Salted Chips spicy?',
        a: 'The PERi salt adds mild warmth rather than real heat. Most children and spice shy adults eat them without any trouble at all.',
      },
      {
        q: 'Are PERi-Salted Chips vegan?',
        a: 'Yes, the PERi chips are listed as vegan and gluten free in our data. Shared fryers mean traces are possible, so strict diets should check.',
      },
      {
        q: 'Can I swap PERi salt for plain chips?',
        a: 'Yes, plain chips are listed at the same regular price. Ask for plain chips when you order if you prefer ordinary salt on them.',
      },
      {
        q: 'How big is a large portion of chips?',
        a: 'Our data lists 1,125 kcal for the large sharing size. Its price is unconfirmed, so check the app before ordering.',
      },
    ],
  },

  'chips': {
    h1: "Nando's Chips Price and Calories",
    keyword: "Nando's Chips",
    secondary: [],
    intro:
      "Some diners prefer plain fries without any PERi-PERi seasoning on their plate. A regular portion of Nando's Chips costs £4.50 at a standard branch outside London. They are classic crispy potato fries, lightly salted, at 496 kcal on our data. Our [Nando's menu and prices](/) page shows how every other side compares.",
    sections: [
      {
        h: 'Plain Fries Price and Sizes',
        p: [
          'We confirmed the regular price on the collection menu we reviewed in December 2026. It is exactly the same price as the PERi-Salted version on that menu.',
          'A large sharing size appears in our data at £7.25, but it remains unconfirmed. The table compares the plain portion with its large size and the seasoned fries.',
        ],
        table: {
          head: ['Portion', 'Price', 'Calories'],
          rows: [
            ['Chips (Regular)', '£4.50', '496 kcal'],
            ['Chips (Large, unconfirmed)', '£7.25', '1,120 kcal'],
            ['[PERi-Salted Chips (Regular)](/sides-menu/peri-salted-chips/)', '£4.50', '498 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Plain Fries',
        p: [
          'These are classic crispy potato fries with a light sprinkle of ordinary salt. There is no PERi-PERi seasoning on them, so they carry no heat at all.',
          'They suit children and anyone wanting a familiar fry beside their flame grilled chicken. You can still add PERi-PERi sauce from the table bottles if you like.',
        ],
      },
      {
        h: 'Plain Fries Calories',
        p: [
          'The plain portion has just 2 kcal fewer than the seasoned version on our data. Our data does not yet include a full macro breakdown for these plain fries.',
          'Fries sit among the heavier regular sides, alongside garlic bread and creamy mash. Sharing one portion helps if you want the taste without the full calories.',
        ],
      },
      {
        h: 'Plain Fries Allergens',
        p: [
          'No major ingredient allergens are listed for the plain fries in our allergen data. Shared fryer traces are still possible, so anyone with serious allergies should check.',
          'Our dietary data marks the plain fries as both vegan and gluten free. Speak to staff about the fryer and see our [allergen menu](/allergen-menu/) for full details.',
        ],
      },
      {
        h: 'Plain or PERi Salted',
        p: [
          'Both versions cost the same and carry almost identical calories on our current data. The only real difference is the smoky PERi-PERi salt dusted over the seasoned fries.',
          'Choose the plain fries for children or anyone who dislikes any seasoning at all. Choose the [PERi-Salted Chips](/sides-menu/peri-salted-chips/) if you want a little extra smoky flavour.',
        ],
      },
      {
        h: 'Who the Plain Fries Suit',
        p: [
          'They suit families with young children and anyone avoiding even the mildest spice. They also pair well with every chicken main and burger on the current menu.',
          'Swapping one portion for [Corn on the Cob](/sides-menu/corn-on-the-cob/) saves 354 kcal at the table. Our [sides menu](/sides-menu/) page lists the plain fries beside every lighter option.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do Nando’s plain chips have any spice?',
        a: 'No, the plain fries are only lightly salted with no PERi-PERi seasoning. They suit children and adults who prefer to avoid any heat.',
      },
      {
        q: 'Are plain chips vegan?',
        a: 'Yes, our data lists the plain fries as vegan and gluten free. Shared fryers mean small traces are possible, so check with staff if needed.',
      },
      {
        q: 'Are plain chips cheaper than PERi chips?',
        a: 'No, both fries cost the same for a regular portion on the menu we checked. The only difference between them is the seasoning on top.',
      },
      {
        q: 'How big is a large portion of plain fries?',
        a: 'Our data lists 1,120 kcal for the large sharing size of plain fries. Its price is not confirmed, so check the app before ordering.',
      },
    ],
  },

  'garlic-bread': {
    h1: "Nando's Garlic Bread Price and Calories",
    keyword: "Nando's Garlic Bread",
    secondary: [],
    intro:
      "Bread lovers often want a warm side that soaks up the sauce on their plate. Nando's Garlic Bread costs £4.50 for a regular portion at a standard branch outside London. It is toasted Portuguese bread with a garlic and herb spread, at 372 kcal. Our home page [Nando's food menu](/) lists every other side with its price.",
    sections: [
      {
        h: 'Toasted Bread Price and Sizes',
        p: [
          'This regular price comes from the collection menu we checked outside London in December. It matches most standard sides on that menu, such as fries and rice.',
          'Our data lists a large sharing portion at £7.25, though we could not confirm it. The table compares the bread with the cheesy pitta starter on the same menu.',
        ],
        table: {
          head: ['Item', 'Price', 'Calories'],
          rows: [
            ['Garlic Bread (Regular)', '£4.50', '372 kcal'],
            ['Garlic Bread (Large, unconfirmed)', '£7.25', '729 kcal'],
            ['[Cheesy Garlic Pitta](/starter-menu/cheesy-garlic-pitta/)', '£5.50', '597 kcal'],
          ],
        },
      },
      {
        h: 'What Is on the Toasted Bread',
        p: [
          'Crusty Portuguese bread is toasted and brushed with an aromatic garlic and herb spread. It arrives warm, which makes it ideal for mopping up basting from the plate.',
          'Our dietary data lists this bread as vegetarian, with no cheese on top. There is no spice choice, but you can dip it in PERi-PERi sauce.',
        ],
      },
      {
        h: 'Toasted Bread Calories',
        p: [
          'A regular portion has 126 kcal fewer than a regular portion of plain fries. We have no complete macro breakdown for the toasted bread in our data yet.',
          'Most of its calories come from the bread itself and the garlic and herb spread. Sharing the large portion between several people keeps each slice fairly light.',
        ],
      },
      {
        h: 'Toasted Bread Allergens',
        p: [
          'Our allergen data lists gluten from wheat as the main ingredient allergen here. Soya traces are also possible from the shared preparation areas in the kitchen.',
          'Coeliacs should avoid this side and choose a gluten free alternative instead. Our [gluten free guide](/nandos-gluten-free-menu/) lists sides that have no gluten ingredients at all.',
        ],
      },
      {
        h: 'Toasted Bread or Cheesy Pitta',
        p: [
          'The [Cheesy Garlic Pitta](/starter-menu/cheesy-garlic-pitta/) starter costs £1.00 more and adds melted cheddar inside. It carries 225 kcal more than a regular portion of this bread on our data.',
          'Choose the toasted bread as your own side with a chicken main course. Choose the cheesy pitta when the whole table wants a richer starter to share.',
        ],
      },
      {
        h: 'Who the Toasted Bread Suits',
        p: [
          'It suits anyone who likes bread with chicken, especially alongside saucy wings or livers. Vegetarians can enjoy it too, as our data lists no meat in it.',
          'Pair it with a [1/2 Chicken](/peri-peri-chicken/half-chicken/) to mop up the PERi-PERi basting. The [sides menu](/sides-menu/) page sets this bread beside every other side we list.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the garlic bread vegan?',
        a: 'Our dietary data lists the toasted bread as vegetarian rather than vegan. Ask staff about the spread if you need a fully plant based side.',
      },
      {
        q: 'Does the garlic bread have cheese?',
        a: 'No cheese is listed in our data for this toasted bread side. The Cheesy Garlic Pitta starter is the option with melted cheddar inside.',
      },
      {
        q: 'Is the garlic bread gluten free?',
        a: 'No, the Portuguese bread contains gluten from wheat according to our data. Coeliacs should pick rice, corn or broccoli as a safer side.',
      },
      {
        q: 'Can I order a large garlic bread?',
        a: 'Our data lists a large sharing size with 729 kcal in total. That price is unconfirmed, so check the app at your branch first.',
      },
    ],
  },

  'spicy-rice': {
    h1: "Nando's Spicy Rice Price and Calories",
    keyword: "Nando's Spicy Rice",
    secondary: [],
    intro:
      "Diners wanting a lighter side than fries often ask how spicy the rice really is. Nando's Spicy Rice costs £4.50 for a regular portion at a standard branch outside London. It is fluffy long grain rice with turmeric, red peppers and mild spices. Each portion is 246 kcal, and our [Nando's menu prices](/) page lists every side.",
    sections: [
      {
        h: 'Rice Price and Sizes',
        p: [
          'The regular rice price was confirmed on the collection menu we checked in December 2026. It matches the price of plain fries, mash and most other regular sides.',
          'A large sharing portion appears in our data at £7.25, but that remains unconfirmed. The table shows both rice sizes beside a regular portion of PERi fries.',
        ],
        table: {
          head: ['Portion', 'Price', 'Calories'],
          rows: [
            ['Spicy Rice (Regular)', '£4.50', '246 kcal'],
            ['Spicy Rice (Large, unconfirmed)', '£7.25', '492 kcal'],
            ['[PERi-Salted Chips (Regular)](/sides-menu/peri-salted-chips/)', '£4.50', '498 kcal'],
          ],
        },
      },
      {
        h: 'How Spicy Is the Rice',
        p: [
          'The rice is cooked with turmeric, red peppers and mild spices for colour and flavour. Despite the name, most people find it gently warm rather than hot.',
          'There is no basting choice, so the heat level stays the same every time. Children who handle mild spice usually enjoy it with chicken.',
        ],
      },
      {
        h: 'Rice Calories Compared',
        p: [
          'A regular portion has roughly half the calories of a regular portion of fries. Our data holds no full macro breakdown for the rice at this stage.',
          'That makes it a common swap for anyone counting calories with a chicken main. The same rice also forms the base of the Sol Bowl on the menu.',
        ],
      },
      {
        h: 'Rice Allergens',
        p: [
          'Our allergen data lists no major ingredient allergens in the rice itself. Nut, peanut, sesame and milk traces are possible from shared kitchen preparation areas.',
          'Anyone with a nut allergy should speak to staff before ordering this rice side. Check our [allergen menu](/allergen-menu/) for the full list of possible traces on every side.',
        ],
      },
      {
        h: 'Regional Recipe in Northern Ireland',
        p: [
          'Northern Ireland branches use a different rice recipe according to our menu data. That regional version is listed at 197 kcal, which is 49 kcal lighter per portion.',
          'See our [Northern Ireland rice](/sides-menu/spicy-rice-ni/) page if you eat at a branch there. The regular price is the same in both regions on the data we hold.',
        ],
      },
      {
        h: 'Who the Rice Suits',
        p: [
          'It suits vegans, coeliacs and calorie counters wanting a filling side with chicken. Our dietary data lists this rice as both vegan and gluten free.',
          'Pair it with a [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/) for a lean, high protein plate at lunch. Our [sides menu](/sides-menu/) page shows how this rice compares with every other side.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Nando’s Spicy Rice actually spicy?',
        a: 'It has mild spices and peppers, so it tastes warm rather than hot. Most people, including many children, find it easy to eat.',
      },
      {
        q: 'Is Spicy Rice vegan?',
        a: 'Yes, our dietary data lists the rice as vegan and gluten free. Milk traces may still reach it from shared kitchen preparation.',
      },
      {
        q: 'Is Spicy Rice healthier than chips?',
        a: 'It has about half the calories of a regular portion of fries. That makes it a lighter choice beside most chicken mains.',
      },
      {
        q: 'Can I get Spicy Rice in a large size?',
        a: 'Our data lists a large size with 492 kcal for sharing. The large price is unconfirmed, so check the app before ordering.',
      },
    ],
  },

  'coleslaw': {
    h1: "Nando's Coleslaw Price and Calories",
    keyword: "Nando's Coleslaw",
    secondary: [],
    intro:
      "Diners eating hot chicken often want a cool, creamy side to calm the heat. Nando's Coleslaw costs £4.50 for a regular portion at a standard branch outside London. It is crunchy cabbage, carrot and spring onion in a creamy dressing, at 233 kcal. See our [Nando's menu with prices](/) for every other side on the menu.",
    sections: [
      {
        h: 'Creamy Slaw Price and Sizes',
        p: [
          'This regular slaw price comes from the collection menu we reviewed in December 2026. It costs the same as most regular sides on that menu, including rice.',
          'Our data lists a large sharing size at £7.25, but we could not confirm it. The table compares the creamy slaw with the lighter, plant based rainbow version.',
        ],
        table: {
          head: ['Side', 'Price', 'Calories'],
          rows: [
            ['Coleslaw (Regular)', '£4.50', '233 kcal'],
            ['Coleslaw (Large, unconfirmed)', '£7.25', '526 kcal'],
            ['[Rainbow Slaw](/sides-menu/rainbow-slaw/)', '£4.50', '132 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Creamy Slaw',
        p: [
          'Crunchy white cabbage, grated carrot and spring onion are mixed in a creamy dressing. It is served cold, which contrasts well with hot flame grilled chicken on the plate.',
          'Our data lists this slaw as vegetarian and gluten free, but not vegan. Egg in the creamy dressing explains why it carries only the vegetarian label.',
        ],
      },
      {
        h: 'Creamy Slaw Calories',
        p: [
          'A regular portion has 101 kcal more than a regular portion of rainbow slaw. We are still waiting on a full macro breakdown for this creamy slaw.',
          'Most of the calories come from the creamy dressing rather than the vegetables. It is still lighter than fries, mash or toasted garlic bread on our data.',
        ],
      },
      {
        h: 'Creamy Slaw Allergens',
        p: [
          'Our allergen data lists eggs and mustard as ingredients in the creamy dressing. No extra trace allergens are flagged for this slaw in the data we hold.',
          'Anyone with an egg or mustard allergy should choose a different side instead. Check our [allergen menu](/allergen-menu/) and confirm details with staff before you order the slaw.',
        ],
      },
      {
        h: 'Creamy or Rainbow Slaw',
        p: [
          '[Rainbow Slaw](/sides-menu/rainbow-slaw/) is vegan, lighter and uses a punchy house dressing instead. The creamy version is richer and better at cooling down very hot chicken.',
          'Choose the creamy slaw for a classic cooling side with Extra Hot bastings. Choose the rainbow version for a lighter, plant based crunch with fewer calories.',
        ],
      },
      {
        h: 'Who the Creamy Slaw Suits',
        p: [
          'It suits anyone ordering hot spice levels who wants something cooling on the plate. Vegetarians and coeliacs can enjoy it too, according to the dietary data we hold.',
          'Northern Ireland branches use a slightly different [regional slaw recipe](/sides-menu/coleslaw-ni/) on our data. Our [sides menu](/sides-menu/) page compares this creamy slaw with every other side.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Nando’s coleslaw vegan?',
        a: 'No, the creamy dressing contains egg, so the slaw is vegetarian only. Rainbow Slaw is the vegan slaw option on the current menu.',
      },
      {
        q: 'Is the coleslaw gluten free?',
        a: 'Yes, our dietary data marks the creamy slaw as gluten free. Coeliacs should still mention their needs to staff when they order.',
      },
      {
        q: 'Does coleslaw help with hot chicken?',
        a: 'The cold, creamy dressing helps cool your mouth after hot bastings. Many diners pair it with Hot or Extra Hot chicken for balance.',
      },
      {
        q: 'Can I get a large coleslaw?',
        a: 'Our data lists a large sharing size with 526 kcal in total. That price is unconfirmed, so check the app for your branch.',
      },
    ],
  },

  'creamy-mash': {
    h1: "Nando's Creamy Mash Price and Calories",
    keyword: "Nando's Creamy Mash",
    secondary: [],
    intro:
      "Diners who want a soft, comforting side often choose mash over fries with chicken. Nando's Creamy Mash costs £4.50 for a regular portion at a standard branch outside London. It is smooth whipped potato mash with butter and a gentle hint of garlic. Each portion is 308 kcal, and our [Nando's prices](/) page lists every other side.",
    sections: [
      {
        h: 'Mash Price and Sizes',
        p: [
          'We confirmed the regular mash price on a collection menu outside London in December. It matches the price of fries, rice and most other regular sides there.',
          'A large sharing mash portion is listed at £7.25, but the price is unconfirmed. The table compares the mash with its large size and the PERi-Mac side.',
        ],
        table: {
          head: ['Side', 'Price', 'Calories'],
          rows: [
            ['Creamy Mash (Regular)', '£4.50', '308 kcal'],
            ['Creamy Mash (Large, unconfirmed)', '£7.25', '552 kcal'],
            ['[PERi-Mac & Cheese](/sides-menu/peri-mac-cheese/)', '£5.50', '494 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Mash',
        p: [
          'Potatoes are whipped until smooth with butter for a rich and creamy texture. A gentle hint of garlic adds flavour without overpowering the flame grilled chicken.',
          'Our dietary data marks the mash as vegetarian and gluten free, though not vegan. The butter means it contains dairy, which rules it out for plant based diets.',
        ],
      },
      {
        h: 'Mash Calories',
        p: [
          'A regular portion has 190 kcal fewer than a regular portion of plain fries. There is no full macro breakdown for the mash in the data we hold.',
          'Most of its calories come from the potato and butter in fairly equal measure. It sits around the middle of the sides list for overall calories.',
        ],
      },
      {
        h: 'Mash Allergens',
        p: [
          'Our allergen data lists milk as the only ingredient allergen in this side. No other trace allergens are flagged for the mash in the data we hold.',
          'Children and adults with a dairy allergy should choose rice or broccoli instead. Check our [allergen menu](/allergen-menu/) and confirm with staff if an allergy is serious.',
        ],
      },
      {
        h: 'Mash With Saucy Chicken',
        p: [
          'Mash works well with saucy dishes because it soaks up the basting on the plate. It pairs nicely with [Chicken Livers](/peri-peri-chicken/chicken-livers-roll/) and their rich PERi-PERi gravy.',
          'Extra [PERi-Chicken Gravy](/sauces/peri-chicken-gravy/) is also listed as an extra in our menu data. Pouring it over turns the mash into a richer, more comforting side for winter.',
        ],
      },
      {
        h: 'Who the Mash Suits',
        p: [
          'It suits young children, older diners and anyone who prefers soft food with chicken. Coeliacs may also like it, as our data lists it as gluten free.',
          'Choose it as a lighter alternative to fries beside any chicken main course. Our [sides menu](/sides-menu/) page puts the mash next to every other side we cover.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Nando’s mash vegan?',
        a: 'No, the mash is made with butter, so it is vegetarian rather than vegan. Plant based diners can choose rice or broccoli as a dairy free side.',
      },
      {
        q: 'Is the creamy mash gluten free?',
        a: 'Yes, our dietary data lists the mash as gluten free as served. Tell staff about coeliac needs so they can take extra care.',
      },
      {
        q: 'Does the mash taste of garlic?',
        a: 'It has a gentle hint of garlic rather than a strong garlic flavour. Most children enjoy the mash without any trouble at all.',
      },
      {
        q: 'Can I get extra gravy with the mash?',
        a: 'Yes, PERi-Chicken Gravy is listed as a separate extra on our data. It adds a gentle warming kick to the creamy potato.',
      },
    ],
  },

  'corn-on-the-cob': {
    h1: "Nando's Corn on the Cob Price and Calories",
    keyword: "Nando's Corn on the Cob",
    secondary: [],
    intro:
      "Families often want a simple vegetable side that their children will actually eat. Nando's Corn on the Cob costs £4.50 at a standard branch outside London. It is a whole chargrilled sweetcorn cob served hot with butter, at 142 kcal. Our [Nando's menu UK](/) page lists every other side with its price.",
    sections: [
      {
        h: 'Corn Cob Price and Sizes',
        p: [
          'This regular corn price comes from the collection menu we checked in December 2026. It costs the same as most other regular sides listed on that menu.',
          'Our data lists a large sharing size of the cob at £7.25, though unconfirmed. The table compares the cob with its large size and the charred corn.',
        ],
        table: {
          head: ['Side', 'Price', 'Calories'],
          rows: [
            ['Corn on the Cob (Regular)', '£4.50', '142 kcal'],
            ['Corn on the Cob (Large, unconfirmed)', '£7.25', '333 kcal'],
            ['[Charred Corn](/sides-menu/charred-corn/)', '£5.25', '255 kcal'],
          ],
        },
      },
      {
        h: 'What Comes With the Corn',
        p: [
          'A whole sweetcorn cob is chargrilled until lightly smoky and served hot. It comes ready to butter, which adds richness and a little salt to each bite.',
          'Our data lists the cob as vegetarian and gluten free with the butter included. Ordering it without butter makes the corn suitable for dairy free diners too.',
        ],
      },
      {
        h: 'Corn Cob Calories',
        p: [
          'The cob is one of the lightest sides we list on the whole menu. It carries well under a third of the calories in a portion of fries.',
          'Our data has no full macro breakdown for the corn at this point. Skipping the butter makes this already light side even lighter for calorie counters.',
        ],
      },
      {
        h: 'Corn Cob Allergens',
        p: [
          'Our allergen data lists milk because the corn is served with butter. You can order it without butter to avoid milk, according to our data.',
          'No other ingredient allergens are listed for this cob in the data we hold. Check our [allergen menu](/allergen-menu/) and tell staff if you need the corn without butter.',
        ],
      },
      {
        h: 'Corn Cob or Charred Corn',
        p: [
          '[Charred Corn](/sides-menu/charred-corn/) costs 75p more and comes as loose kernels in a plant based dressing. It has 113 kcal more than the cob on our current data.',
          'Choose the cob for a cheaper, lighter side that children can hold easily. Choose the charred kernels for a vegan side with smoky PERi seasoning.',
        ],
      },
      {
        h: 'Who the Corn Cob Suits',
        p: [
          'It suits children, calorie counters and anyone wanting a sweet vegetable side with chicken. It is also a handy choice for the two sides in a kids set meal.',
          'Pair it with fries to balance a heavier side on the same plate. Our [sides menu](/sides-menu/) page lists the cob beside every other side we cover.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the corn on the cob come with butter?',
        a: 'Yes, our menu data says the cob is served with butter. You can ask for it without butter if you avoid dairy.',
      },
      {
        q: 'Is the corn on the cob vegan?',
        a: 'Not as served, because the cob comes with butter on top. Ordering it without butter removes the milk according to our data.',
      },
      {
        q: 'Is corn on the cob good for kids?',
        a: 'Yes, it is sweet, mild and easy to hold for most children. It is also much lighter than a portion of fries.',
      },
      {
        q: 'Can I get a large corn on the cob?',
        a: 'Our data lists a large sharing size with 333 kcal in total. Confirm its price in the app, as we could not check it.',
      },
    ],
  },

  'long-stem-broccoli': {
    h1: "Nando's Tenderstem Broccoli Price and Calories",
    keyword: "Nando's Tenderstem® Broccoli",
    secondary: [],
    intro:
      "Calorie counters often look for the lightest possible side to go with their chicken. Nando's Tenderstem® Broccoli costs £4.50 for a regular portion at a standard branch outside London. It is flame grilled long stem broccoli, crisp and smoky, at just 32 kcal. Our [Nando's price list](/) shows how every other side compares on calories.",
    sections: [
      {
        h: 'Broccoli Price and Sizes',
        p: [
          'We confirmed this broccoli price on the collection menu we checked in December 2026. It costs the same as fries and rice despite being far lighter on calories.',
          'A large sharing size of broccoli is listed at £7.25, but it is unconfirmed. The table compares both broccoli sizes with the rainbow slaw side.',
        ],
        table: {
          head: ['Side', 'Price', 'Calories'],
          rows: [
            ['Tenderstem® Broccoli (Regular)', '£4.50', '32 kcal'],
            ['Tenderstem® Broccoli (Large, unconfirmed)', '£7.25', '65 kcal'],
            ['[Rainbow Slaw](/sides-menu/rainbow-slaw/)', '£4.50', '132 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Broccoli Side',
        p: [
          'Long stem broccoli florets are flame grilled until crisp and slightly smoky at the edges. They are served simply, letting the chargrilled flavour come through very clearly.',
          'Our data lists the broccoli as vegan and gluten free as it is served. There is no spice choice, so add PERi-PERi sauce if you want heat.',
        ],
      },
      {
        h: 'Lowest Calorie Side',
        p: [
          'This is the lightest side we list by a wide margin across the whole menu. A portion carries less than a tenth of the calories in regular fries.',
          'We do not yet have a full macro breakdown for the broccoli. Broccoli naturally brings fibre and vitamins with very little fat or sugar.',
        ],
      },
      {
        h: 'Broccoli Allergens',
        p: [
          'Our allergen data lists no major ingredient allergens for the grilled broccoli. Milk traces are possible because the broccoli is prepared in a shared kitchen.',
          'That makes it one of the safest sides for many common allergies and diets. Even so, read our [allergen menu](/allergen-menu/) and mention any serious allergy to staff.',
        ],
      },
      {
        h: 'Building a Light Meal With Broccoli',
        p: [
          'Pair the broccoli with a [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/) for a lean, high protein plate. That meal stays well under 400 kcal on the data we hold.',
          'Add [Spicy Rice](/sides-menu/spicy-rice/) as a second side if you need more carbs with it. The combination stays much lighter than any burger served with a portion of fries.',
        ],
      },
      {
        h: 'Who the Broccoli Suits',
        p: [
          'It suits gym goers, calorie counters and anyone wanting more vegetables with their chicken. Vegans and coeliacs can enjoy it too, based on the dietary data we hold.',
          'It also balances a shared table where someone has ordered fries or garlic bread. Our [sides menu](/sides-menu/) page lists the broccoli beside every heavier side option.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Tenderstem Broccoli the healthiest side?',
        a: 'It has the fewest calories of any side we list on the menu. It suits anyone counting calories or wanting more green vegetables.',
      },
      {
        q: 'Is the broccoli vegan?',
        a: 'Yes, our dietary data lists the grilled broccoli as vegan and gluten free. Milk traces remain possible because the kitchen shares its preparation areas.',
      },
      {
        q: 'Is the broccoli seasoned?',
        a: 'It is flame grilled for a smoky flavour without any basting choice. Add PERi-PERi sauce at the table if you want more taste.',
      },
      {
        q: 'Can I get a large portion of broccoli?',
        a: 'Our data lists a large sharing size with 65 kcal in total. We could not confirm its price, so check the app first.',
      },
    ],
  },

  'rainbow-slaw': {
    h1: "Nando's Rainbow Slaw Price and Calories",
    keyword: "Nando's Rainbow Slaw",
    secondary: [],
    intro:
      "Plant based diners often want a crunchy slaw that is not made with mayonnaise. Nando's Rainbow Slaw costs £4.50 for a regular portion at a standard branch outside London. It mixes beetroot, cabbage, fennel and carrot in a punchy house dressing, at 132 kcal. Our [full Nando's menu](/) page lists every side with its own price.",
    sections: [
      {
        h: 'Colourful Slaw Price and Sizes',
        p: [
          'This regular slaw price comes from the collection menu we checked in December 2026. It costs exactly the same as the creamy coleslaw listed on that menu.',
          'A large sharing size appears in our data at £7.25, though it is unconfirmed. The table compares the colourful slaw with its large size and the creamy version.',
        ],
        table: {
          head: ['Side', 'Price', 'Calories'],
          rows: [
            ['Rainbow Slaw (Regular)', '£4.50', '132 kcal'],
            ['Rainbow Slaw (Large, unconfirmed)', '£7.25', '263 kcal'],
            ['[Coleslaw](/sides-menu/coleslaw/)', '£4.50', '233 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Colourful Slaw',
        p: [
          'Shredded beetroot, cabbage, fennel and carrot give this slaw its bright colours. A punchy house dressing coats the vegetables instead of a heavy creamy mayonnaise.',
          'Our data lists the colourful slaw as vegan and gluten free as served. The same slaw also appears in the Hearty Bowl alongside hearty grains and charred corn.',
        ],
      },
      {
        h: 'Colourful Slaw Calories',
        p: [
          'A regular portion has 101 kcal fewer than the creamy coleslaw on our data. We have not yet seen a full macro breakdown for this colourful slaw.',
          'The raw vegetables bring fibre and crunch with relatively few calories overall. It is one of the lightest sides on the menu after the grilled broccoli.',
        ],
      },
      {
        h: 'Colourful Slaw Allergens',
        p: [
          'Our allergen data lists mustard as an ingredient in the punchy house dressing. Milk traces may also reach the slaw from shared preparation areas in the kitchen.',
          'Anyone with a mustard allergy should choose the tomato salad or broccoli instead. Read our [allergen menu](/allergen-menu/) before ordering if you have any food allergy.',
        ],
      },
      {
        h: 'Colourful or Creamy Slaw',
        p: [
          '[Coleslaw](/sides-menu/coleslaw/) is creamier and better at cooling very hot chicken on the plate. This version is lighter, vegan and has a sharper, tangier flavour overall.',
          'Choose this slaw for a fresh, plant based crunch with fewer calories. Choose the creamy one if you want a classic side with Extra Hot bastings.',
        ],
      },
      {
        h: 'Who the Colourful Slaw Suits',
        p: [
          'It suits vegans, calorie counters and anyone wanting more raw vegetables with chicken. It also adds colour and crunch to a shared platter for the table.',
          'Pair it with a [Beanie Wrap](/vegan-menu/beanie-wrap/) or a chicken pitta for a fresh contrast. Our [sides menu](/sides-menu/) page sets this slaw beside every other side we cover.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Rainbow Slaw vegan?',
        a: 'Yes, our dietary data lists this colourful slaw as vegan and gluten free. Small milk traces are possible because the kitchen preparation areas are shared.',
      },
      {
        q: 'Does Rainbow Slaw contain mayonnaise?',
        a: 'No, it uses a punchy house dressing instead of any mayonnaise. That keeps it lighter than the creamy coleslaw on our data.',
      },
      {
        q: 'Does Rainbow Slaw contain mustard?',
        a: 'Yes, our allergen data lists mustard in the house dressing for this slaw. Anyone with a mustard allergy should choose a different side instead.',
      },
      {
        q: 'Can I get a large Rainbow Slaw?',
        a: 'Our data lists a large sharing size with 263 kcal in total. Its price is not confirmed, so check your branch in the app.',
      },
    ],
  },

  'macho-peas': {
    h1: "Nando's Macho Peas Price and Calories",
    keyword: "Nando's Macho Peas",
    secondary: [],
    intro:
      "First timers often ask what makes the peas macho and whether they are spicy. Nando's Macho Peas cost £4.50 for a regular portion at a standard branch outside London. They are garden peas lightly crushed with parsley, mint and green chilli, at 155 kcal. See every side and its price on our [Nando's UK menu prices](/) page.",
    sections: [
      {
        h: 'Crushed Peas Price and Sizes',
        p: [
          'We confirmed the regular price on the collection menu we checked outside London in December. It costs the same as fries, rice and most other regular sides on that menu.',
          'Our data shows a large sharing size of the peas at £7.25, still unconfirmed. The table compares the peas with their large size and the corn cob.',
        ],
        table: {
          head: ['Side', 'Price', 'Calories'],
          rows: [
            ['Macho Peas (Regular)', '£4.50', '155 kcal'],
            ['Macho Peas (Large, unconfirmed)', '£7.25', '310 kcal'],
            ['[Corn on the Cob](/sides-menu/corn-on-the-cob/)', '£4.50', '142 kcal'],
          ],
        },
      },
      {
        h: 'What Makes the Peas Macho',
        p: [
          'Whole garden peas are lightly crushed rather than fully mashed for a chunky texture. Parsley and mint add freshness, while green chilli brings a gentle kick.',
          'That chilli is what gives the side its macho name on the menu. Most people find the heat fairly mild, especially next to hot PERi-PERi chicken.',
        ],
      },
      {
        h: 'Crushed Peas Calories',
        p: [
          'A regular portion is one of the lighter sides we list on the menu. It has fewer than a third of the calories in a portion of fries.',
          'Our data does not include a full macro breakdown for the peas yet. Peas naturally bring fibre and some plant protein to the plate as well.',
        ],
      },
      {
        h: 'Crushed Peas Allergens',
        p: [
          'Our allergen data lists no major ingredient allergens in the crushed peas. Milk traces may reach the peas because the kitchen shares its preparation areas.',
          'Our dietary data also lists the crushed peas as both vegan and gluten free. Check our [allergen menu](/allergen-menu/) and mention any serious allergy to staff before ordering.',
        ],
      },
      {
        h: 'Pairing the Crushed Peas',
        p: [
          'The peas pair well with a [1/4 Chicken](/peri-peri-chicken/quarter-chicken/) for a light, fresh plate. Their mint and chilli also suit the richer flavour of boneless thigh meat.',
          'Many diners order peas with fries to balance a heavier side on the table. Two regular sides together cost £9.00 at the branch behind our prices.',
        ],
      },
      {
        h: 'Who the Crushed Peas Suit',
        p: [
          'They suit vegans, coeliacs and calorie counters looking for a green vegetable side. Children who handle mild chilli often enjoy the sweet crushed peas too.',
          'Very spice shy diners might prefer corn or broccoli instead of the peas. Our [sides menu](/sides-menu/) page lists the peas beside every other side we cover.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are Macho Peas spicy?',
        a: 'They contain green chilli, so the crushed peas have a gentle kick. Most people find them mild compared with the PERi-PERi bastings.',
      },
      {
        q: 'Are Macho Peas vegan?',
        a: 'Yes, our dietary data lists the crushed peas as vegan and gluten free. Milk traces are possible from the shared preparation areas, though.',
      },
      {
        q: 'Why are they called Macho Peas?',
        a: 'The green chilli gives the crushed peas a little extra kick. That is what sets them apart from plain garden peas on other menus.',
      },
      {
        q: 'Can I get a large portion of Macho Peas?',
        a: 'Our data lists a large sharing size with 310 kcal in total. We have not confirmed that price, so check the app first.',
      },
    ],
  },

  'hearty-grains': {
    h1: "Nando's Hearty Grains Price and Calories",
    keyword: "Nando's Hearty Grains",
    secondary: [],
    intro:
      "Diners wanting a wholesome side often look for something with more fibre than rice. Nando's Hearty Grains cost £4.50 for a regular portion at a standard branch outside London. They mix wheatberries, lentils and roasted herbs, at 245 kcal on our data. Our [Nando's menu and prices](/) page lists every other side as well.",
    sections: [
      {
        h: 'Grains Price',
        p: [
          'This regular grains price comes from the collection menu we reviewed in December 2026. It costs the same as rice, fries and most other regular sides there.',
          'Our data does not list a large sharing size for this grain side. The table compares the grains with the rice side and the Hearty Bowl.',
        ],
        table: {
          head: ['Dish', 'Price', 'Calories'],
          rows: [
            ['Hearty Grains', '£4.50', '245 kcal'],
            ['[Spicy Rice](/sides-menu/spicy-rice/)', '£4.50', '246 kcal'],
            ['[Hearty Bowl](/salads-bowls/hearty-bowl/)', '£9.95', '432 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Grains',
        p: [
          'Wheatberries and lentils are mixed with roasted herbs for a nutty, earthy side. The grains have a chewy texture that holds up well next to chicken.',
          'Our data lists the side as vegan, with no meat or dairy inside it. It is also the base of the Hearty Bowl on the Lunch Fix menu.',
        ],
      },
      {
        h: 'Grains Calories',
        p: [
          'The grains have almost the same calories as the rice side on our data. A full macro breakdown for these grains is not in our data yet.',
          'Wheatberries and lentils usually bring more fibre and protein than plain white rice. Ask the branch for its nutrition guide if you need the exact figures.',
        ],
      },
      {
        h: 'Grains Allergens',
        p: [
          'Our allergen data lists gluten from barley, wheat and spelt in this side. Milk traces may also reach the grains from shared preparation in the kitchen.',
          'That rules the grains out for coeliacs, unlike the gluten free rice side. Check our [allergen menu](/allergen-menu/) before ordering if you have any allergy or intolerance.',
        ],
      },
      {
        h: 'Grains or Rice',
        p: [
          'Both sides cost the same and have almost identical calories on our data. The grains offer more texture, while the rice brings gentle spice and colour.',
          'Choose the grains for a wholesome, nutty side if gluten is not a problem. Choose [Spicy Rice](/sides-menu/spicy-rice/) if you need a gluten free option with your meal.',
        ],
      },
      {
        h: 'Who the Grains Suit',
        p: [
          'They suit vegans and anyone wanting a filling, wholesome side with grilled chicken. Fans of the Hearty Bowl can enjoy the same grain base as a side.',
          'Pair the grains with [Rainbow Slaw](/sides-menu/rainbow-slaw/) for a lighter mix at the table. Our [sides menu](/sides-menu/) page compares the grains with every other side we list.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are Hearty Grains vegan?',
        a: 'Yes, our dietary data lists the grains as vegan as served. Milk traces may still reach them from shared kitchen preparation areas.',
      },
      {
        q: 'Are Hearty Grains gluten free?',
        a: 'No, our data lists gluten from barley, wheat and spelt in them. Coeliacs should choose the rice or broccoli as a safer side.',
      },
      {
        q: 'What is in the Hearty Grains?',
        a: 'Our data lists wheatberries and lentils mixed with roasted herbs. Together they give the side a chewy, nutty texture with chicken.',
      },
      {
        q: 'How do the grains compare with the Hearty Bowl?',
        a: 'The bowl adds slaw, corn, pickles and greens on top of the grains. It costs more but works as a full lunch on its own.',
      },
    ],
  },

  'spicy-rice-ni': {
    h1: "Nando's Spicy Rice Northern Ireland Price and Calories",
    keyword: "Nando's Spicy Rice (Northern Ireland)",
    secondary: [],
    intro:
      "Diners in Northern Ireland often notice different calorie figures for the same rice side. Nando's Spicy Rice (Northern Ireland) costs £4.50 for a regular portion on our data. It uses a regional recipe that comes to 197 kcal per regular portion. Compare it with the version sold in Great Britain on our [Nando's food menu](/) page.",
    sections: [
      {
        h: 'Regional Rice Price',
        p: [
          'Our data lists the same regular price as the rice sold in Great Britain. We have not checked a Northern Ireland menu directly, so confirm it in the app.',
          'The table compares the regional rice with the standard Great Britain version. The calorie gap comes from the different recipe used by those branches.',
        ],
        table: {
          head: ['Version', 'Price', 'Calories'],
          rows: [
            ['Spicy Rice (Northern Ireland)', '£4.50', '197 kcal'],
            ['[Spicy Rice](/sides-menu/spicy-rice/)', '£4.50', '246 kcal'],
            ['[Coleslaw (Northern Ireland)](/sides-menu/coleslaw-ni/)', '£4.50', '240 kcal'],
          ],
        },
      },
      {
        h: 'Why the Recipe Differs',
        p: [
          'Our data describes this as a regional rice formulation for Northern Ireland branches. Ingredients and suppliers can differ between regions, which changes the nutrition slightly.',
          'The rice still looks and tastes similar to the Great Britain version for most diners. It carries 49 kcal fewer per regular portion according to our data.',
        ],
      },
      {
        h: 'Regional Rice Allergens and Diet',
        p: [
          'Our allergen data lists no major ingredient allergens in this regional rice. Traces of nuts, peanuts, sesame and milk are possible from shared preparation areas.',
          'The regional rice is listed as both vegan and gluten free on our data. Ask staff for the latest allergen sheet, since regional recipes can change over time.',
        ],
      },
      {
        h: 'Spice Level of the Regional Rice',
        p: [
          'Like the standard version, this rice carries mild spices rather than any real heat. There is no basting choice, so the flavour stays the same on every visit.',
          'Most diners, including many children, find the regional rice easy to eat with chicken. Add PERi-PERi sauce from the table bottles if you want more of a kick.',
        ],
      },
      {
        h: 'Who the Regional Rice Suits',
        p: [
          'It suits diners at Northern Ireland branches who want a light, gluten free side. Vegans can enjoy it too, subject to the usual trace warnings for shared kitchens.',
          'Use our [branch finder](/locations/) to see restaurants near you before ordering. Our [sides menu](/sides-menu/) page lists the standard rice and every other side we cover.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is Spicy Rice different in Northern Ireland?',
        a: 'Our data lists a separate regional recipe for Northern Ireland branches. Different ingredients and suppliers change the calories by a small amount.',
      },
      {
        q: 'Is the Northern Ireland rice vegan?',
        a: 'Yes, our dietary data lists the regional rice as vegan and gluten free. Traces of nuts, sesame and milk are still possible in the kitchen.',
      },
      {
        q: 'Is the price the same in Northern Ireland?',
        a: 'Our data shows the same regular price as branches in Great Britain. Check the app for your branch, as local prices can vary.',
      },
      {
        q: 'Where can I find Northern Ireland branches?',
        a: 'Our branch finder lists restaurants across the UK, including Northern Ireland. Search by town to see opening hours and other nearby branches.',
      },
    ],
  },

  'coleslaw-ni': {
    h1: "Nando's Coleslaw Northern Ireland Price and Calories",
    keyword: "Nando's Coleslaw (Northern Ireland)",
    secondary: [],
    intro:
      "Diners in Northern Ireland sometimes spot a different calorie figure on the creamy slaw. Nando's Coleslaw (Northern Ireland) costs £4.50 for a regular portion on our data. It is a regional creamy slaw recipe that comes to 240 kcal per portion. Compare it with the standard recipe on our [Nando's menu prices](/) page.",
    sections: [
      {
        h: 'Regional Slaw Price',
        p: [
          'Our data lists the same regular price as the slaw sold in Great Britain. We have not checked a Northern Ireland menu directly, so confirm the price locally.',
          'The table compares the regional slaw with the Great Britain version and regional rice. The calorie difference between the two slaw recipes is small at only 7 kcal.',
        ],
        table: {
          head: ['Version', 'Price', 'Calories'],
          rows: [
            ['Coleslaw (Northern Ireland)', '£4.50', '240 kcal'],
            ['[Coleslaw](/sides-menu/coleslaw/)', '£4.50', '233 kcal'],
            ['[Spicy Rice (Northern Ireland)](/sides-menu/spicy-rice-ni/)', '£4.50', '197 kcal'],
          ],
        },
      },
      {
        h: 'How the Regional Slaw Differs',
        p: [
          'Our data describes this as a regional creamy slaw recipe for Northern Ireland. Suppliers and ingredients can vary by region, which slightly changes the nutrition.',
          'It is still a creamy slaw that cools down hot chicken on the plate. Most diners will notice little difference from the version served in Great Britain.',
        ],
      },
      {
        h: 'Regional Slaw Allergens',
        p: [
          'Our allergen data lists eggs and mustard as ingredients in this regional slaw. No extra trace allergens are flagged for the regional version in our data.',
          'Anyone with an egg or mustard allergy should choose a different side here. Read our [allergen menu](/allergen-menu/) and ask staff, because regional recipes can change.',
        ],
      },
      {
        h: 'Diet Notes for the Regional Slaw',
        p: [
          'It is listed as vegetarian and gluten free on our dietary data. The egg in the creamy dressing means it is not suitable for vegans.',
          'Plant based diners in Northern Ireland should ask whether [Rainbow Slaw](/sides-menu/rainbow-slaw/) is available instead. That slaw is vegan and lighter on our Great Britain menu data.',
        ],
      },
      {
        h: 'Who the Regional Slaw Suits',
        p: [
          'It suits Northern Ireland diners who want a creamy, cooling side with hot chicken. Vegetarians and coeliacs can also enjoy it, according to the data we hold.',
          'Use our [branch finder](/locations/) to find restaurants in Northern Ireland near you. Our [sides menu](/sides-menu/) page lists the standard [coleslaw](/sides-menu/coleslaw/) and every other side.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Northern Ireland coleslaw different?',
        a: 'Our data lists a regional recipe with slightly more calories per portion. The taste and texture should feel very similar to most diners.',
      },
      {
        q: 'Is the regional coleslaw vegan?',
        a: 'No, it contains egg in the dressing, so it is vegetarian only. Ask staff about Rainbow Slaw if you need a vegan option.',
      },
      {
        q: 'Is the regional coleslaw gluten free?',
        a: 'Yes, our dietary data marks the regional slaw as gluten free. Coeliacs should still tell staff about their needs when ordering it.',
      },
      {
        q: 'Does the regional slaw cool down hot chicken?',
        a: 'Yes, the cold, creamy dressing helps calm the heat from hot bastings. Many diners pair it with Hot or Extra Hot chicken.',
      },
    ],
  },
};
