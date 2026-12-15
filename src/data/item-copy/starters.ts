import type { ItemCopy } from './types';

const STARTER_HEAD = ['Starter', 'Price', 'Calories'];

export const STARTER_COPY: Record<string, ItemCopy> = {
  'dare-to-share': {
    h1: "Nando's Dare to Share Price and What You Get",
    keyword: "Nando's Dare to Share",
    secondary: [],
    intro:
      "Groups often struggle to pick one starter when everyone wants something different. A Nando's Dare to Share costs £12.95 at a standard branch outside London. You choose any three starters from the list to share across the table. Our data shows 597 kcal, and our [Nando's menu UK](/) page lists every starter.",
    sections: [
      {
        h: 'Dare to Share Price and Savings',
        p: [
          'This bundle price comes from the collection menu we checked outside London in December. Most single starters cost £5.50 there, so three of them would total £16.50.',
          'That means the bundle saves about £3.55 against buying three starters separately. Cheaper picks like olives or nuts reduce that saving, as the table below shows.',
        ],
        table: {
          head: STARTER_HEAD,
          rows: [
            ['Dare to Share (any 3)', '£12.95', 'Varies'],
            ['[Halloumi Sticks & Dip](/starter-menu/halloumi-sticks-dip/)', '£5.50', '458 kcal'],
            ['[Spicy Mixed Olives](/starter-menu/spicy-mixed-olives/)', '£4.50', '138 kcal'],
          ],
        },
      },
      {
        h: 'Which Starters You Can Choose',
        p: [
          'The bundle lets you pick any three starters from the starter list. Options include [Cheesy Garlic Pitta](/starter-menu/cheesy-garlic-pitta/), halloumi sticks, houmous, wedges, olives and nuts.',
          'You can pick three different starters or double up on a favourite. Check the app, as some branches may limit which starters count towards the bundle.',
        ],
      },
      {
        h: 'Calories Depend on Your Picks',
        p: [
          'The calorie figure in our data is only a rough guide for this bundle. Your real total depends on which three starters you choose to share.',
          'Olives are the lightest choice at 138 kcal, while nuts and houmous are much heavier. Picking two light starters and one rich one keeps the table total moderate.',
        ],
      },
      {
        h: 'Allergens in a Mixed Bundle',
        p: [
          'Allergens change with every combination, so check each starter you pick for the table. Halloumi brings milk, houmous brings sesame, and the nuts contain several tree nuts.',
          'Tell staff about every allergy at the table before ordering the bundle. Our [allergen menu](/allergen-menu/) lists the allergens for each starter on its own.',
        ],
      },
      {
        h: 'Good Combinations for Sharing',
        p: [
          'Cheesy Garlic Pitta, Halloumi Sticks and Sweet Potato Wedges make a warm, filling trio. Olives, houmous and nuts suit a lighter table with drinks.',
          'Vegans could choose houmous, wedges and olives, as all three are vegan on our data. Our [veggie and vegan menu](/vegan-menu/) lists more plant based dishes for mains.',
        ],
      },
      {
        h: 'Who the Bundle Suits',
        p: [
          'It suits groups of three or four who want to share before their mains. Couples can also order it as a light meal with a drink or two.',
          'Order it at the counter or through the app when you order your mains. The full [starter menu](/starter-menu/) shows every starter with its own price and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I choose the same starter twice?',
        a: 'Our data says you choose any three starters, so doubling up may be allowed. Ask the staff at your branch to confirm this before ordering.',
      },
      {
        q: 'Is Dare to Share good value?',
        a: 'It saves the most money when you pick three of the £5.50 starters. Choosing cheaper options like olives or nuts reduces the saving.',
      },
      {
        q: 'How many people does it feed?',
        a: 'Three starters suit three or four people as a shared starter. Two people can treat it as a light meal on its own.',
      },
      {
        q: 'Is Dare to Share vegan friendly?',
        a: 'Yes, if all three picks are vegan, such as houmous, wedges and olives. Shared prep still means traces are possible, so tell staff about strict diets.',
      },
    ],
  },

  'cheesy-garlic-pitta': {
    h1: "Nando's Cheesy Garlic Pitta Price and Calories",
    keyword: "Nando's Cheesy Garlic Pitta",
    secondary: [],
    intro:
      "Garlic bread fans often want a cheesier starter to share before the chicken arrives. A Nando's Cheesy Garlic Pitta costs £5.50 at a standard branch outside London. It is toasted pitta with garlic butter and melted cheddar, at 597 kcal. Our [Nando's price list](/) shows every other starter and side.",
    sections: [
      {
        h: 'Cheesy Garlic Pitta Price',
        p: [
          'We confirmed this cheesy pitta price on the collection menu we checked in December 2026. It matches most other starters on that menu, which also cost £5.50.',
          'It can also be one of your three picks in the Dare to Share bundle. The table compares it with two other warm starters on the same menu.',
        ],
        table: {
          head: STARTER_HEAD,
          rows: [
            ['Cheesy Garlic Pitta', '£5.50', '597 kcal'],
            ['[Halloumi Sticks & Dip](/starter-menu/halloumi-sticks-dip/)', '£5.50', '458 kcal'],
            ['[Sweet Potato Wedges](/starter-menu/sweet-potato-wedges/)', '£5.50', '398 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Cheesy Pitta',
        p: [
          'A warm pitta is brushed with garlic butter and stuffed with melted cheddar cheese. It is toasted until crisp, then cut into strips for easy sharing.',
          'There is no meat, so it is listed as vegetarian on our dietary data. It has no spice choice, so the flavour comes from garlic and cheese.',
        ],
      },
      {
        h: 'Cheesy Pitta Calories and Macros',
        p: [
          'Our data lists 17.7g of protein and 31.5g of fat in the whole pitta. Carbs reach 59.7g, mostly from the bread, with 3.3g of fibre.',
          'Salt comes to 1.8g for the whole portion before any extra sauces are added. Shared between three or four people, each person gets well under 200 kcal.',
        ],
      },
      {
        h: 'Cheesy Pitta Allergens',
        p: [
          'Our allergen data lists gluten from wheat and milk as ingredients in this starter. Soya traces are also possible because preparation areas in the kitchen are shared.',
          'That rules it out for coeliacs, vegans and anyone with a dairy allergy. Check our [allergen menu](/allergen-menu/) and speak to staff before you order it.',
        ],
      },
      {
        h: 'Cheesy Pitta or Garlic Bread',
        p: [
          'The [Garlic Bread](/sides-menu/garlic-bread/) side costs £4.50 and has 372 kcal on our data. It has no cheese, so it is lighter and £1.00 cheaper than this starter.',
          'Choose the cheesy pitta as a shared starter with plenty of melted cheddar. Choose garlic bread as a side for your own main course instead.',
        ],
      },
      {
        h: 'Who the Cheesy Pitta Suits',
        p: [
          'It suits groups who want a warm, comforting starter that everyone can share. Vegetarians can enjoy it alongside the chicken eaters in the wider group.',
          'Order it at the counter or in the app along with your mains. The full [starter menu](/starter-menu/) lists every other starter with prices and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Cheesy Garlic Pitta vegetarian?',
        a: 'Yes, our dietary data lists this cheesy pitta as vegetarian. It contains milk from the cheddar and butter, so it is not vegan.',
      },
      {
        q: 'How many people does the cheesy pitta serve?',
        a: 'It is cut into strips, so it shares well between two to four people. One hungry person could also eat it as a light meal.',
      },
      {
        q: 'Is the Cheesy Garlic Pitta spicy?',
        a: 'No, our data shows no spice choice for this starter. Add PERi-PERi sauce at the table if you want some heat.',
      },
      {
        q: 'Can I add the cheesy pitta to Dare to Share?',
        a: 'Yes, it counts as one of the three starters in the bundle on our data. Choosing it there usually costs less than ordering it alone.',
      },
    ],
  },

  'halloumi-sticks-dip': {
    h1: "Nando's Halloumi Sticks and Dip Price and Calories",
    keyword: "Nando's Halloumi Sticks & Dip",
    secondary: [],
    intro:
      "Cheese lovers often pick halloumi as a starter but wonder which dip comes with it. A Nando's Halloumi Sticks & Dip costs £5.50 at a standard branch outside London. You get chunky grilled halloumi sticks with sticky sweet chilli jam, at 458 kcal. Our [full Nando's menu](/) page lists the other halloumi dishes too.",
    sections: [
      {
        h: 'Halloumi Sticks Price',
        p: [
          'A December 2026 collection menu outside London listed the sticks at this price. It matches most other starters on that menu at the same level.',
          'You can also include it in the Dare to Share bundle of three starters. The table compares it with the PERi-Honey version and the cheesy pitta.',
        ],
        table: {
          head: STARTER_HEAD,
          rows: [
            ['Halloumi Sticks & Dip', '£5.50', '458 kcal'],
            ['[Halloumi Sticks & PERi-Honey](/starter-menu/halloumi-sticks-peri-honey/)', '£5.50', '526 kcal'],
            ['[Cheesy Garlic Pitta](/starter-menu/cheesy-garlic-pitta/)', '£5.50', '597 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Halloumi Starter',
        p: [
          'Chunky sticks of halloumi cheese are grilled until golden and crisp on the outside. They come with a pot of sticky sweet chilli jam for dipping.',
          'The salty cheese and sweet jam balance each other well in every single bite. It is vegetarian on our data and has no spice choice to make.',
        ],
      },
      {
        h: 'Halloumi Sticks Protein and Calories',
        p: [
          'Our data lists 27.1g of protein, which is high for a shared starter. Fat comes to 32g, mostly from the halloumi cheese itself.',
          'Carbs are low at 14.8g, with most of them coming from the chilli jam. Salt is fairly high at 2.4g, as halloumi is a naturally salty cheese.',
        ],
      },
      {
        h: 'Halloumi Sticks Allergens',
        p: [
          'Our allergen data lists milk as the main ingredient allergen in this starter. Gluten and soya traces are possible because the fryer is shared with other dishes.',
          'That makes it unsuitable for vegans and anyone with a dairy allergy. Coeliacs should ask staff about the fryer and check our [allergen menu](/allergen-menu/) first.',
        ],
      },
      {
        h: 'Chilli Jam or PERi Honey',
        p: [
          'The PERi-Honey version costs the same but has 68 kcal more on our data. It swaps the chilli jam for honey infused with African Bird’s Eye chilli.',
          'Choose chilli jam for a sweeter, gentler dip with only a little warmth. Choose PERi-Honey if you want noticeably more heat with your halloumi sticks.',
        ],
      },
      {
        h: 'Who the Halloumi Sticks Suit',
        p: [
          'They suit vegetarians and anyone who wants a high protein starter without any meat. They also share easily between two or three people at the table.',
          'You can add them at the counter or in the app with your mains. The [starter menu](/starter-menu/) lists every other starter with its price and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What dip comes with the halloumi sticks?',
        a: 'Our data shows sticky sweet chilli jam as the dip for this starter. Extra dips can be added separately if you want more.',
      },
      {
        q: 'Are the halloumi sticks vegetarian?',
        a: 'Yes, our dietary data lists the halloumi sticks as vegetarian. Halloumi is a dairy cheese, so this starter is not suitable for vegans.',
      },
      {
        q: 'Are the halloumi sticks gluten free?',
        a: 'Gluten is not a listed ingredient, but traces are possible from the shared fryer. Coeliacs should speak to staff about the fryer before ordering.',
      },
      {
        q: 'How many halloumi sticks come in a portion?',
        a: 'Our data does not list an exact stick count for this starter. The portion is designed for sharing between two or three people.',
      },
    ],
  },

  'houmous-peri-drizzle': {
    h1: "Nando's Houmous with PERi-PERi Drizzle Price and Calories",
    keyword: "Nando's Houmous with PERi-PERi Drizzle",
    secondary: [],
    intro:
      "Vegan diners often want a shared starter that is more filling than olives. Nando's Houmous with PERi-PERi Drizzle costs £5.50 at a standard branch outside London. It is creamy houmous with smoky PERi-PERi oil and warm pitta strips, at 792 kcal. Our [Nando's UK menu prices](/) page shows every other starter.",
    sections: [
      {
        h: 'Houmous Starter Price',
        p: [
          'The collection menu we reviewed in December 2026 confirmed this houmous price. Most starters cost the same on that menu, apart from the olives and nuts.',
          'Houmous is also allowed as one of three choices in the Dare to Share bundle. The table compares it with two other vegan starters on the menu.',
        ],
        table: {
          head: STARTER_HEAD,
          rows: [
            ['Houmous with PERi-PERi Drizzle', '£5.50', '792 kcal'],
            ['[Sweet Potato Wedges](/starter-menu/sweet-potato-wedges/)', '£5.50', '398 kcal'],
            ['[Spicy Mixed Olives](/starter-menu/spicy-mixed-olives/)', '£4.50', '138 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Houmous Starter',
        p: [
          'A generous bowl of creamy houmous is swirled with smoky PERi-PERi oil on top. Warm pitta strips come on the side for scooping and sharing around the table.',
          'The whole starter is listed as vegan on our dietary data. The drizzle adds flavour and a little warmth rather than any strong chilli heat.',
        ],
      },
      {
        h: 'Houmous Calories and Fibre',
        p: [
          'At 792 kcal, this is one of the richest starters on our current list. Carbs reach 95.2g, mostly from the warm pitta strips served with it.',
          'Fibre is very high at 14g, and protein comes to 25g from the chickpeas. Shared between three people, each portion comes to roughly 264 kcal.',
        ],
      },
      {
        h: 'Houmous Allergens',
        p: [
          'Our allergen data lists sesame in the houmous and gluten in the pitta strips. Milk and soya traces are possible from the shared preparation areas.',
          'Anyone with a sesame allergy should avoid this starter completely, even in small amounts. Check our [allergen menu](/allergen-menu/) and ask staff before ordering if you have allergies.',
        ],
      },
      {
        h: 'Making the Houmous Lighter',
        p: [
          'Most of the calories come from the pitta strips rather than the houmous itself. Sharing the pitta widely keeps each person’s portion much lighter overall.',
          'You could also ask whether your branch can serve fewer pitta strips with it. Pairing it with olives gives the table a lighter vegan spread to share.',
        ],
      },
      {
        h: 'Who the Houmous Suits',
        p: [
          'It suits vegans and groups who want a starter that everyone can share. The high fibre and protein make it filling before the main course arrives.',
          'Add it to your order in branch or in the app with your mains. Our [veggie and vegan menu](/vegan-menu/) lists plant based mains to follow the houmous.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the houmous starter vegan?',
        a: 'Yes, our dietary data lists the houmous and pitta as vegan. Shared prep means milk traces are possible, so strict vegans should ask staff.',
      },
      {
        q: 'Is the houmous spicy?',
        a: 'The PERi-PERi drizzle adds a smoky warmth but not strong heat. There is no spice choice to make when you order this starter.',
      },
      {
        q: 'Is the houmous starter gluten free?',
        a: 'No, the pitta strips contain gluten according to our allergen data. Coeliacs can find other options in our [gluten free guide](/nandos-gluten-free-menu/).',
      },
      {
        q: 'Can I order extra pitta with the houmous?',
        a: 'Yes, extra [Toasted Pitta](/sauces/toasted-pitta/) is listed at £1.00 on our extras page. Each extra pitta adds another 246 kcal to the table total.',
      },
    ],
  },

  'sweet-potato-wedges': {
    h1: "Nando's Sweet Potato Wedges Price and Calories",
    keyword: "Nando's Sweet Potato Wedges",
    secondary: [],
    intro:
      "People who want a starter lighter than chips often look at sweet potato instead. Nando's Sweet Potato Wedges cost £5.50 at a standard branch outside London. They are crispy roasted wedges with a cooling Garlic PERinaise dip, at 398 kcal. Compare every starter and side on our [Nando's menu and prices](/) page.",
    sections: [
      {
        h: 'Sweet Potato Wedges Price',
        p: [
          'This wedges price comes from the collection menu we reviewed in December 2026. It matches most other starters on that menu, including the halloumi sticks and houmous.',
          'Regular PERi-Salted Chips cost £4.50 as a side on the same menu. The table compares the wedges with chips and another vegan starter.',
        ],
        table: {
          head: STARTER_HEAD,
          rows: [
            ['Sweet Potato Wedges', '£5.50', '398 kcal'],
            ['[PERi-Salted Chips](/sides-menu/peri-salted-chips/)', '£4.50', '498 kcal'],
            ['[Houmous with PERi-PERi Drizzle](/starter-menu/houmous-peri-drizzle/)', '£5.50', '792 kcal'],
          ],
        },
      },
      {
        h: 'What Comes With the Wedges',
        p: [
          'Thick sweet potato wedges are roasted until crisp on the outside and soft inside. They come with a pot of Garlic PERinaise for dipping at the table.',
          'Our data lists the whole starter as vegan, which means the dip is plant based. There is no spice choice, as the wedges are only lightly seasoned.',
        ],
      },
      {
        h: 'Wedges Calories and Macros',
        p: [
          'The wedges have 100 kcal fewer than a regular portion of PERi-Salted Chips. Fat comes to 22.8g, with much of it coming from the creamy dip.',
          'Carbs reach 43.5g, with a good 6.1g of fibre from the sweet potato itself. Protein is low at 7.5g, and salt sits at a moderate 1.5g.',
        ],
      },
      {
        h: 'Wedges Allergens',
        p: [
          'Our allergen data lists no major ingredient allergens for this starter at all. Traces from the shared fryer are still possible, so allergies need some care here.',
          'Coeliacs should ask staff whether the fryer is shared with any gluten items. Our [allergen menu](/allergen-menu/) lists the full allergen details for every dish we cover.',
        ],
      },
      {
        h: 'Wedges as a Starter or Side',
        p: [
          'The wedges sit on the starter menu, but many people treat them as a side. They pair well with a [1/4 Chicken](/peri-peri-chicken/quarter-chicken/) for a lighter main meal.',
          'You can also include them as one pick in the Dare to Share bundle. That keeps a vegan option on a mixed table of starters.',
        ],
      },
      {
        h: 'Who the Wedges Suit',
        p: [
          'They suit vegans and anyone wanting a lighter alternative to a portion of chips. The fibre and sweet flavour also appeal to children and younger diners.',
          'Order them at the counter or through the app along with your mains. The full [starter menu](/starter-menu/) lists every starter we hold with prices and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are the sweet potato wedges vegan?',
        a: 'Yes, our dietary data lists the wedges and dip as vegan. Shared fryers mean traces are possible, so ask staff if needed.',
      },
      {
        q: 'Are the wedges healthier than chips?',
        a: 'They have fewer calories and more fibre than a regular portion of chips. The dip adds fat, so use it sparingly if you are counting.',
      },
      {
        q: 'What dip comes with the wedges?',
        a: 'Our menu data shows Garlic PERinaise as the dip served with the wedges. It is a plant based garlic mayo with a gentle PERi-PERi flavour.',
      },
      {
        q: 'Can I swap chips for the wedges with a main?',
        a: 'The wedges sit on the starter menu, so they are usually ordered separately. Ask staff whether your branch allows them as a side swap.',
      },
    ],
  },

  'spicy-mixed-olives': {
    h1: "Nando's Spicy Mixed Olives Price and Calories",
    keyword: "Nando's Spicy Mixed Olives",
    secondary: [],
    intro:
      "Diners watching calories often want a starter that will not spoil their main course. Nando's Spicy Mixed Olives cost £4.50 at a standard branch outside London. They are marinated green and Kalamata olives with garlic and chilli, at 138 kcal. Our [Nando's food menu](/) page lists every other starter too.",
    sections: [
      {
        h: 'Spicy Olives Price',
        p: [
          'The olive price was confirmed on the collection menu we checked in December 2026. Olives and nuts are the cheapest starters on that menu by a full £1.00.',
          'You can also choose them as one of three picks in the Dare to Share. The table compares them with two other light starters we list.',
        ],
        table: {
          head: STARTER_HEAD,
          rows: [
            ['Spicy Mixed Olives', '£4.50', '138 kcal'],
            ['[PERi-PERi Nuts](/starter-menu/peri-peri-nuts/)', '£4.50', '793 kcal'],
            ['[Sweet Potato Wedges](/starter-menu/sweet-potato-wedges/)', '£5.50', '398 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Olive Bowl',
        p: [
          'Whole green olives and Kalamata olives are marinated together in one sharing bowl. Garlic, chilli and red peppers add plenty of flavour and a little warmth.',
          'The olives are listed as vegan and gluten free on our dietary data. There is no spice choice, as the chilli is already in the marinade.',
        ],
      },
      {
        h: 'Lowest Calorie Starter',
        p: [
          'These olives are the lightest starter we list, by a very wide margin. Fat comes to 13.5g, mostly the healthy fats found in the olives themselves.',
          'Carbs are just 4.7g, with 3.9g of fibre and 1.2g of protein. Salt is high at 4.6g, which is typical for marinated olives in brine.',
        ],
      },
      {
        h: 'Olive Allergens and Stones',
        p: [
          'Our allergen data lists no major allergens in this starter at all. It does note that the olives may contain stones, so eat them carefully.',
          'That warning matters most for young children and anyone with delicate dental work. Check our [allergen menu](/allergen-menu/) for the full details on every starter we list.',
        ],
      },
      {
        h: 'Olives With Drinks or Mains',
        p: [
          'Olives work well as a light nibble while you wait for the food to arrive. They also suit a table sharing drinks before anyone orders their mains.',
          'Pair them with houmous or wedges for a fully vegan starter spread. Our [veggie and vegan menu](/vegan-menu/) lists plant based mains to follow them.',
        ],
      },
      {
        h: 'Who the Olives Suit',
        p: [
          'They suit low carb diners, vegans and anyone counting calories before a main course. Coeliacs may also find them a safer starter choice on our data.',
          'Anyone limiting salt should share them rather than eating the whole bowl alone. The full [starter menu](/starter-menu/) shows every other starter we currently list.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are the spicy olives very hot?',
        a: 'The chilli in the marinade adds warmth rather than strong heat. Most people find them only mildly spicy, even if they avoid hot food.',
      },
      {
        q: 'Do the olives have stones?',
        a: 'Our allergen data notes that the olives may still contain stones. Eat them carefully, especially when sharing the bowl with children.',
      },
      {
        q: 'Are the olives gluten free?',
        a: 'Yes, our dietary data marks them as vegan and gluten free. Coeliacs should still mention their needs to staff when ordering them.',
      },
      {
        q: 'Are the olives good for a low carb diet?',
        a: 'Yes, our data lists only 4.7g of carbs in the whole bowl. They are one of the most low carb starters we list on the whole menu.',
      },
    ],
  },

  'peri-peri-nuts': {
    h1: "Nando's PERi-PERi Nuts Price and Calories",
    keyword: "Nando's PERi-PERi Nuts",
    secondary: [],
    intro:
      "Snackers often assume a nut bowl is a light starter, but calories add up fast. Nando's PERi-PERi Nuts cost £4.50 at a standard branch outside London. You get roasted almonds, cashews and macadamias in PERi-PERi seasoning, at 793 kcal. Our [Nando's menu with prices](/) page shows the lighter starters too.",
    sections: [
      {
        h: 'PERi Nuts Price',
        p: [
          'We found this nut price on a collection menu outside London in December 2026. Nuts and olives share the lowest starter price on that whole menu.',
          'They can also be one of three picks in the Dare to Share bundle. The table shows how the nuts compare with two other starters we list.',
        ],
        table: {
          head: STARTER_HEAD,
          rows: [
            ['PERi-PERi Nuts', '£4.50', '793 kcal'],
            ['[Spicy Mixed Olives](/starter-menu/spicy-mixed-olives/)', '£4.50', '138 kcal'],
            ['[Houmous with PERi-PERi Drizzle](/starter-menu/houmous-peri-drizzle/)', '£5.50', '792 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Nut Bowl',
        p: [
          'Crunchy roasted almonds, cashews and macadamias are mixed together in one sharing bowl. They are dusted in fiery PERi-PERi seasoning for a spicy, salty finish.',
          'The nuts are listed as vegan and gluten free on our dietary data. There is no spice choice, as the seasoning is already coated on the nuts.',
        ],
      },
      {
        h: 'Calories and Fat in the Nuts',
        p: [
          'This is the highest calorie starter we list, just above the houmous by one kcal. Fat is very high at 67.4g, mostly healthy fats from the nuts.',
          'Protein is strong at 27.3g, with 9g of fibre and 14.8g of carbs in total. Salt stays fairly low at 1.2g for a seasoned bar snack like this.',
        ],
      },
      {
        h: 'Nut Allergens',
        p: [
          'Our allergen data lists tree nuts, namely almonds, cashews and macadamias, as ingredients. Peanut, sesame and milk traces are also possible from shared preparation areas.',
          'Anyone with a nut allergy must avoid this starter and tell staff at once. Check our [allergen menu](/allergen-menu/) before ordering any dish for the table.',
        ],
      },
      {
        h: 'Sharing the Nuts Sensibly',
        p: [
          'Shared between four people, each portion comes to roughly 200 kcal. Eating the whole bowl alone adds more calories than many of the main dishes.',
          'Pair the nuts with olives if you want a lighter shared starter spread. That keeps the table total lower while still offering plenty of bold flavour.',
        ],
      },
      {
        h: 'Who the PERi Nuts Suit',
        p: [
          'They suit groups who want a spicy nibble with drinks before the food arrives. High protein diners may also like them as a plant based snack.',
          'Never order them for a table where someone has a serious nut allergy. The [starter menu](/starter-menu/) page compares every starter on price and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are the PERi-PERi Nuts spicy?',
        a: 'Yes, our menu data describes the seasoning on these nuts as fiery. People who dislike chilli heat may prefer the olives instead.',
      },
      {
        q: 'Are the PERi-PERi Nuts vegan?',
        a: 'Yes, our dietary data lists them as vegan and gluten free. Milk traces are possible from shared prep, so strict vegans should ask staff.',
      },
      {
        q: 'Do the PERi-PERi Nuts contain peanuts?',
        a: 'Peanuts are not listed as an ingredient, but traces are possible. Anyone with a peanut allergy should avoid this starter completely.',
      },
      {
        q: 'Are the PERi-PERi Nuts gluten free?',
        a: 'Yes, our dietary data marks them as gluten free as served. Shared prep areas mean traces are possible, so coeliacs should ask staff.',
      },
    ],
  },

  'halloumi-sticks-peri-honey': {
    h1: "Nando's Halloumi Sticks and PERi-Honey Price and Calories",
    keyword: "Nando's Halloumi Sticks & PERi-Honey",
    secondary: [],
    intro:
      "Halloumi fans who like sweet heat often look for something bolder than chilli jam. Nando's Halloumi Sticks & PERi-Honey cost £5.50 at a standard branch outside London. You get golden halloumi sticks with a spiced PERi-Honey glaze, at 526 kcal. See the other halloumi starter on our [Nando's menu prices](/) page.",
    sections: [
      {
        h: 'Halloumi and Honey Price',
        p: [
          'The collection menu we checked in December 2026 listed this starter at that price. It costs exactly the same as the chilli jam version of the halloumi sticks.',
          'You can also choose it as one of three starters in the Dare to Share. The table compares it with the other halloumi dishes we list.',
        ],
        table: {
          head: STARTER_HEAD,
          rows: [
            ['Halloumi Sticks & PERi-Honey', '£5.50', '526 kcal'],
            ['[Halloumi Sticks & Dip](/starter-menu/halloumi-sticks-dip/)', '£5.50', '458 kcal'],
            ['[Grilled Halloumi extra](/sauces/grilled-halloumi-extra/)', '£2.50', '267 kcal'],
          ],
        },
      },
      {
        h: 'What Is PERi Honey',
        p: [
          'PERi-Honey is sweet floral honey infused with fiery African Bird’s Eye chilli. It is drizzled over the halloumi and also served on the side for dipping.',
          'The honey brings sweetness first, then a slow build of chilli heat afterwards. Golden halloumi sticks provide a salty contrast to the sweet glaze on top.',
        ],
      },
      {
        h: 'Calories in the Honey Halloumi',
        p: [
          'It has 68 kcal more than the chilli jam version on our current data. Most of that difference comes from the sweet honey glaze on top.',
          'We do not hold a full macro breakdown for this honey version yet. The chilli jam version lists 27.1g of protein, so expect a similar figure here.',
        ],
      },
      {
        h: 'Halloumi and Honey Allergens',
        p: [
          'Our allergen data lists milk from the halloumi cheese as the main allergen here. Traces from the shared fryer are possible, so check with staff before ordering.',
          'Our data also suggests checking the current PERi-Honey batch for allergens in branch. Our [allergen menu](/allergen-menu/) gives more detail on every starter we list before you order.',
        ],
      },
      {
        h: 'Honey or Chilli Jam',
        p: [
          'The chilli jam version is lighter on calories and much gentler on heat. The PERi-Honey version tastes sweeter at first, then becomes noticeably hotter afterwards.',
          'Pick the honey glaze if you enjoy sweet and spicy flavours together in one bite. Pick the chilli jam if you want a milder dip for sharing with others.',
        ],
      },
      {
        h: 'Who the Honey Halloumi Suits',
        p: [
          'It suits vegetarians who want a bold starter with some real chilli heat. It also pairs nicely with a cold drink on a busy weekend evening.',
          'Honey is not vegan, so plant based diners should choose a different starter instead. Our full [starter menu](/starter-menu/) page compares every starter we hold side by side.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the PERi-Honey spicy?',
        a: 'Yes, the honey is infused with fiery African Bird’s Eye chilli. The heat builds slowly after the first sweet taste on your tongue.',
      },
      {
        q: 'Is the honey halloumi vegetarian?',
        a: 'Our dietary data marks the honey halloumi starter as vegetarian. It contains milk and honey, so it is not suitable for vegans.',
      },
      {
        q: 'Can I buy PERi-Honey on its own?',
        a: 'Yes, [PERi-Honey](/sauces/peri-honey/) is listed as a separate extra at £1.25 on our data. It adds 132 kcal to any dish you pour it over.',
      },
      {
        q: 'Can I swap PERi-Honey onto the chilli jam halloumi?',
        a: 'You can order PERi-Honey as an extra and add it yourself at the table. That extra pot costs £1.25 on top of the starter price.',
      },
    ],
  },
};
