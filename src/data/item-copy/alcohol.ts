import type { ItemCopy } from './types';

// Beers, cider and wines. Alcohol was not on the checked menu (December 2026), so every page here
// says the price is unconfirmed. Black's Kinsale is listed for Northern Ireland branches only.
const BEER_HEAD = ['Drink', 'Price', 'Calories'];
const SIZE_HEAD = ['Size', 'Price', 'Calories'];

export const ALCOHOL_COPY: Record<string, ItemCopy> = {
  'blacks-kinsale-440': {
    h1: "Nando's Black's Kinsale Pale Ale 440ml Price and Calories",
    keyword: "Black's Kinsale Pale Ale",
    secondary: [],
    intro:
      "Diners at Northern Ireland branches often ask which local craft beer is on the menu. Black's Kinsale Pale Ale is listed at £6.25 for a 440ml can in our data. We have not confirmed this regional beer price against a current Northern Ireland menu. Our data shows 150 kcal, and our [full Nando's menu](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Pale Ale Can Price',
        p: [
          'Our standard prices come from a branch in England, so this regional figure is unconfirmed. A smaller 330ml bottle of the same ale is listed for less in our data.',
          'Ask staff at your local branch for the current price before you order a can. The table compares both sizes of the Irish pale ale with a Portuguese lager.',
        ],
        table: {
          head: BEER_HEAD,
          rows: [
            ['440ml can (5% ABV)', '£6.25', '150 kcal'],
            ["[330ml bottle](/drinks-menu/blacks-kinsale-330/)", '£4.50', '112 kcal'],
            ['[Sagres Beer (5% ABV)](/drinks-menu/sagres-beer/)', '£4.45', '129 kcal'],
          ],
        },
      },
      {
        h: 'What the Irish Pale Ale Tastes Like',
        p: [
          'Our data describes a hoppy Irish craft pale ale brewed for Northern Ireland restaurants. Hops give it a bitter, fruity edge that stands up well to spicy chicken.',
          'At 5% ABV it is the same strength as the Portuguese lager on the menu. The larger can suits diners who want a bigger serving than the bottle offers.',
        ],
      },
      {
        h: 'Pale Ale Calories',
        p: [
          'Our calorie figure covers the full 440ml can of this 5% pale ale. Alcohol and malt sugars provide almost all of the calories in a can of beer.',
          'We do not hold a full macro breakdown for this Irish ale yet. Alternating with water or a zero sugar refill keeps both calories and alcohol lower.',
        ],
      },
      {
        h: 'Pale Ale Allergens',
        p: [
          'Our allergen data lists gluten from barley and wheat in this craft pale ale. It is not suitable for coeliacs or anyone avoiding gluten for medical reasons.',
          'Our data also suggests checking the can label for any other allergen details. Our [allergen menu](/allergen-menu/) covers every drink and dish we hold in more detail.',
        ],
      },
      {
        h: 'Drinking Age and Regional Menus',
        p: [
          'Alcohol is only served to adults aged 18 or over in UK restaurants. Staff may ask for photo identification before serving beer, so bring some with you.',
          'This ale appears only on Northern Ireland menus in our data, not across Great Britain. Our [drinks menu](/drinks-menu/) page lists every beer, cider and wine we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where is Black’s Kinsale Pale Ale sold?',
        a: 'Our data lists this Irish craft ale for Northern Ireland restaurants only. Branches in England, Scotland and Wales may not stock it at all.',
      },
      {
        q: 'How strong is the 440ml pale ale?',
        a: 'Our menu data lists the pale ale at 5% ABV in both sizes. That matches the strength of the Sagres lager on the main menu.',
      },
      {
        q: 'Is the pale ale gluten free?',
        a: 'No, our allergen data lists gluten from both barley and wheat. Coeliacs should choose a drink that is clearly marked gluten free instead.',
      },
      {
        q: 'Is the can price confirmed?',
        a: 'No, we have not checked a current Northern Ireland menu for this price. Ask staff in branch for the latest figure before ordering a can.',
      },
    ],
  },

  'blacks-kinsale-330': {
    h1: "Nando's Black's Kinsale Pale Ale 330ml Price and Calories",
    keyword: "Black's Kinsale Pale Ale",
    secondary: [],
    intro:
      "Diners who want a smaller craft beer in Northern Ireland often choose the bottle. Black's Kinsale Pale Ale is listed at £4.50 for a 330ml bottle in our data. This regional price has not been confirmed on a current Northern Ireland menu yet. It has 112 kcal, and our [Nando's UK menu prices](/) page lists confirmed drinks.",
    sections: [
      {
        h: 'Pale Ale Bottle Price',
        p: [
          'Our checked prices come from an English branch, so this bottle price remains unconfirmed. The bigger 440ml can of the same Irish ale costs more in our data.',
          'The bottle suits diners who want a single, smaller beer alongside their chicken. The table compares both pale ale sizes with an alcohol free IPA we list.',
        ],
        table: {
          head: BEER_HEAD,
          rows: [
            ['330ml bottle (5% ABV)', '£4.50', '112 kcal'],
            ['[440ml can](/drinks-menu/blacks-kinsale-440/)', '£6.25', '150 kcal'],
            ['[Beavertown Lazer Crush (0.3% ABV)](/drinks-menu/beavertown-lazer-crush/)', '£4.25', '89 kcal'],
          ],
        },
      },
      {
        h: 'Bottle or Can',
        p: [
          'The bottle holds 330ml, which is exactly three quarters of the larger can. Both sizes share the same 5% strength and the same hoppy pale ale recipe.',
          'Choose the bottle for a lighter drink, or the can if you want more. Neither price has been confirmed, so compare them on the menu in branch first.',
        ],
      },
      {
        h: 'Bottle Calories',
        p: [
          'The smaller bottle has 38 kcal fewer than the can in our menu data. Most of those calories come from alcohol and the malted barley in the brew.',
          'We do not hold any further nutrition details for the bottled ale right now. An alcohol free IPA or a zero sugar refill would cut the calories further.',
        ],
      },
      {
        h: 'Bottle Allergens',
        p: [
          'Barley and wheat both appear in our allergen data, so the ale contains gluten. Coeliacs and anyone with a wheat allergy should avoid this Irish craft beer.',
          'Our data also advises checking the bottle label for any further allergen warnings. See our [allergen menu](/allergen-menu/) for allergen details on every drink and dish we hold.',
        ],
      },
      {
        h: 'Ordering Beer Responsibly',
        p: [
          'Restaurants in the UK only serve alcohol to adults aged 18 and over. Bring photo identification if you look young, as staff may ask to see it.',
          'Free tap water and zero sugar refills are easy ways to pace your drinking. Our [drinks menu](/drinks-menu/) page compares every beer and soft drink we list.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How big is the bottled pale ale?',
        a: 'Our menu data lists a 330ml bottle at 5% ABV for this ale. A larger 440ml can of the same beer is also listed.',
      },
      {
        q: 'Is the bottled pale ale sold everywhere?',
        a: 'Our data lists it only for Northern Ireland restaurants at present. Branches in Great Britain may not stock this regional craft beer.',
      },
      {
        q: 'Does the bottled ale contain gluten?',
        a: 'Yes, our allergen data lists gluten from barley and wheat in the bottle. It is not a safe choice for anyone with coeliac disease.',
      },
      {
        q: 'Is the bottle cheaper than the can?',
        a: 'Yes, the bottle costs less than the can in our menu data. Neither regional price is confirmed, so check with staff before ordering.',
      },
    ],
  },

  'sagres-beer': {
    h1: "Nando's Sagres Beer Price and Calories",
    keyword: "Nando's Sagres Beer",
    secondary: [],
    intro:
      "Many diners want a cold Portuguese lager to drink with their flame grilled chicken. Nando's Sagres Beer is listed at £4.45 per serving in our older menu data. Alcohol was not on the menu we checked, so treat this price as unconfirmed. Our data shows 129 kcal, and our [Nando's menu and prices](/) lists confirmed items.",
    sections: [
      {
        h: 'Portuguese Lager Price',
        p: [
          'Our December 2026 menu check covered food and soft drinks but no alcohol at all. That means this lager price comes from older data and may have changed since.',
          'Prices in London and at airports are often higher than standard branch prices. The table compares the lager with two other beers that our data lists.',
        ],
        table: {
          head: BEER_HEAD,
          rows: [
            ['Sagres Beer (5% ABV)', '£4.45', '129 kcal'],
            ['[Freedom Pils (4.4% ABV)](/drinks-menu/freedom-pils/)', '£4.50', '119 kcal'],
            ['[Five Points XPA (4% ABV)](/drinks-menu/five-points-xpa/)', '£4.50', '128 kcal'],
          ],
        },
      },
      {
        h: 'What Sagres Lager Tastes Like',
        p: [
          'Sagres is a crisp Portuguese lager, and our data calls it a classic chicken partner. Its clean, light taste lets the PERi-PERi basting stay the main flavour on your plate.',
          'At 5% ABV it is one of the stronger beers our menu data lists. Serve it cold and sip it slowly alongside a spicy plate of wings.',
        ],
      },
      {
        h: 'Lager Calories',
        p: [
          'Our calorie figure covers one serving of the lager as listed in our data. Alcohol and malt provide most of those calories, with no fat in the drink.',
          'We do not hold a full macro breakdown or serving size for this lager. Choosing an alcohol free beer instead would save calories and keep you clear headed.',
        ],
      },
      {
        h: 'Lager Allergens',
        p: [
          'Our allergen data lists gluten from barley as an ingredient in this lager. That rules it out for coeliacs and anyone following a strict gluten free diet.',
          'No other allergens are flagged for the lager in our current allergen data. Read our [allergen menu](/allergen-menu/) and the bottle label if you have any allergy concerns.',
        ],
      },
      {
        h: 'Ordering Alcohol at Your Branch',
        p: [
          'Alcohol is served only to customers aged 18 or over in the United Kingdom. Branches may ask for photo identification, so carry some if you look under 25.',
          'Some branches may not sell alcohol at all, so check before you visit. Our [drinks menu](/drinks-menu/) page lists every beer, wine and soft drink we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Sagres a Portuguese beer?',
        a: 'Yes, Sagres is a lager from Portugal, matching the Portuguese theme of the menu. Our data describes it as a classic partner for PERi-PERi chicken.',
      },
      {
        q: 'How strong is the Sagres lager?',
        a: 'Our menu data lists the lager at 5% ABV per serving. That is stronger than the Freedom Pils and the Five Points XPA.',
      },
      {
        q: 'Is the lager gluten free?',
        a: 'No, our allergen data lists gluten from barley in the lager. Coeliacs should choose a drink that is clearly labelled gluten free.',
      },
      {
        q: 'Is the Sagres price confirmed?',
        a: 'No, alcohol prices were not on the December 2026 menu we checked. Ask staff in branch for the current price before you order.',
      },
    ],
  },

  'sxollie-cider': {
    h1: "Nando's Sxollie Cider Price and Calories",
    keyword: "Nando's Sxollie Cider",
    secondary: [],
    intro:
      "Diners who prefer cider to beer often ask about the South African apple cider. Nando's Sxollie Cider is listed at £5.25 in our older menu data. Alcohol prices were not on the menu we checked, so confirm this in branch. It has 289 kcal, and our [Nando's food menu](/) page lists confirmed drinks.",
    sections: [
      {
        h: 'Apple Cider Price',
        p: [
          'We did not see any alcohol on the collection menu we checked in December 2026. This cider price therefore comes from older data and may differ at your branch.',
          'It costs more than the beers we list but less than a large wine glass. The table compares the cider with a lager and a white wine from our data.',
        ],
        table: {
          head: BEER_HEAD,
          rows: [
            ['Sxollie Cider (4.5% ABV)', '£5.25', '289 kcal'],
            ['[Sagres Beer (5% ABV)](/drinks-menu/sagres-beer/)', '£4.45', '129 kcal'],
            ['[Spier Chardonnay (250ml)](/drinks-menu/spier-chardonnay/)', '£6.75', '195 kcal'],
          ],
        },
      },
      {
        h: 'What the Cider Tastes Like',
        p: [
          'Our data describes a natural cider made from a single variety of apple. That apple is Granny Smith, which gives the cider a crisp and tart flavour.',
          'The sharp apple taste cuts through rich dips and smoky grilled chicken nicely. At 4.5% ABV it is a little lighter in strength than the Sagres lager.',
        ],
      },
      {
        h: 'Cider Calories',
        p: [
          'The cider has the most calories of any single beer or cider we list. Apple sugars and alcohol together provide almost all of those calories per serving.',
          'We do not hold a full macro breakdown or serving size for this cider. A lager or an alcohol free beer would be the lighter choice on calories.',
        ],
      },
      {
        h: 'Cider Allergens and Diet',
        p: [
          'Our allergen data lists sulphites as an ingredient in this South African cider. Anyone sensitive to sulphites should check the label before ordering a serving.',
          'Our dietary data marks the cider as vegan and gluten free as served. See our [allergen menu](/allergen-menu/) for details on every alcoholic and soft drink we list.',
        ],
      },
      {
        h: 'Who the Cider Suits',
        p: [
          'It suits adults who enjoy crisp, tart fruit flavours more than hoppy beers. It also suits coeliac drinkers, as our data marks it gluten free unlike the beers.',
          'Alcohol is only sold to customers aged 18 or over at UK branches. Our [drinks menu](/drinks-menu/) page compares every cider, beer and wine in our data.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Sxollie cider gluten free?',
        a: 'Yes, our dietary data marks the apple cider as gluten free and vegan. That makes it unusual among the alcoholic drinks we list on the menu.',
      },
      {
        q: 'What apples are used in the cider?',
        a: 'Our data says it is made from a single variety of Granny Smith apple. That single apple variety gives the drink its crisp and tart flavour.',
      },
      {
        q: 'How strong is the apple cider?',
        a: 'Our menu data lists the South African cider at 4.5% ABV. That is slightly weaker than the 5% Sagres lager on the menu.',
      },
      {
        q: 'Does the cider contain sulphites?',
        a: 'Yes, our allergen data lists sulphites as an ingredient in this cider. Check the label in branch if you are sensitive to sulphites.',
      },
    ],
  },

  'freedom-pils': {
    h1: "Nando's Freedom Pils Price and Calories",
    keyword: "Nando's Freedom Pils",
    secondary: [],
    intro:
      "Lager fans often want a British craft beer as an alternative to the Portuguese one. Nando's Freedom Pils is listed at £4.50 in our older menu data. Alcohol was missing from the menu we checked, so confirm this price in branch. It has 119 kcal, and our [Nando's menu prices](/) page lists confirmed drinks.",
    sections: [
      {
        h: 'Craft Pilsner Price',
        p: [
          'Our December 2026 check of a collection menu did not include any alcoholic drinks. So this pilsner price comes from older data and could be out of date.',
          'Our data puts it just above the Sagres lager and level with the XPA. The table compares the pilsner with the two other lagers and ales we list.',
        ],
        table: {
          head: BEER_HEAD,
          rows: [
            ['Freedom Pils (4.4% ABV)', '£4.50', '119 kcal'],
            ['[Sagres Beer (5% ABV)](/drinks-menu/sagres-beer/)', '£4.45', '129 kcal'],
            ['[Five Points XPA (4% ABV)](/drinks-menu/five-points-xpa/)', '£4.50', '128 kcal'],
          ],
        },
      },
      {
        h: 'What the Pilsner Tastes Like',
        p: [
          'Our data describes this beer as a craft brewed British pilsner style lager. Pilsners are usually crisp and lightly bitter, which suits spicy grilled food well.',
          'At 4.4% ABV it is slightly weaker than the Portuguese lager on the menu. It gives beer drinkers a British option alongside the more familiar Sagres.',
        ],
      },
      {
        h: 'Pilsner Calories',
        p: [
          'The pilsner has the fewest calories of the full strength beers in our data. Alcohol and malted barley provide most of those calories in each serving.',
          'Our data does not include a serving size or macros for the British pilsner. The alcohol free IPA is a lighter choice if you are counting calories.',
        ],
      },
      {
        h: 'Pilsner Allergens',
        p: [
          'Our allergen data lists gluten from barley as an ingredient in the pilsner. Coeliacs and anyone avoiding gluten for health reasons should not order this British lager.',
          'No further allergens are flagged for the pilsner in our current data. Check the label and our [allergen menu](/allergen-menu/) before ordering if you have allergies.',
        ],
      },
      {
        h: 'Pilsner and the Legal Drinking Age',
        p: [
          'Branches only serve alcohol to adults aged 18 and over under UK law. Staff may ask for identification, so bring a valid photo card with you.',
          'Driving after drinking is risky, so choose a soft drink if you are driving. Our [drinks menu](/drinks-menu/) page lists every lager, ale and soft drink we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Freedom Pils a British beer?',
        a: 'Yes, our menu data describes it as a craft brewed British pilsner lager. It offers a local alternative to the Portuguese Sagres lager.',
      },
      {
        q: 'How strong is the pilsner?',
        a: 'Our menu data lists the British pilsner at 4.4% ABV per serving. That is a little weaker than the 5% Portuguese lager.',
      },
      {
        q: 'Is the pilsner gluten free?',
        a: 'No, our allergen data lists gluten from barley in this lager. The South African cider is the gluten free alcoholic choice in our data.',
      },
      {
        q: 'Is the pilsner price confirmed?',
        a: 'No, we did not find alcohol prices on the menu we checked. Ask staff for the current pilsner price at your branch before ordering.',
      },
    ],
  },

  'beavertown-lazer-crush': {
    h1: "Nando's Beavertown Lazer Crush Price and Calories",
    keyword: "Nando's Beavertown Lazer Crush",
    secondary: [],
    intro:
      "Drivers and non drinkers often ask whether there is a proper alcohol free beer. Nando's Beavertown Lazer Crush is listed at £4.25 in our older menu data. We did not find alcohol or low alcohol beers on the menu we checked. It has 89 kcal, and our [Nando's menu with prices](/) page lists confirmed drinks.",
    sections: [
      {
        h: 'Alcohol Free IPA Price',
        p: [
          'The collection menu we checked in December 2026 did not list any beers at all. This price comes from older data, so confirm it with staff at your branch.',
          'Our data makes it slightly cheaper than the full strength lagers and ales. The table compares the alcohol free IPA with two full strength beers we list.',
        ],
        table: {
          head: BEER_HEAD,
          rows: [
            ['Beavertown Lazer Crush (0.3% ABV)', '£4.25', '89 kcal'],
            ['[Five Points XPA (4% ABV)](/drinks-menu/five-points-xpa/)', '£4.50', '128 kcal'],
            ['[Sagres Beer (5% ABV)](/drinks-menu/sagres-beer/)', '£4.45', '129 kcal'],
          ],
        },
      },
      {
        h: 'What the Session IPA Tastes Like',
        p: [
          'Our data describes an alcohol free session IPA loaded with bold citrus hops. Those hops give it a fruity, bitter taste that feels close to a craft ale.',
          'Beavertown is a London brewery, so this is a British craft beer choice. It suits anyone who wants beer flavour without the effects of alcohol.',
        ],
      },
      {
        h: 'What Low Strength Means Here',
        p: [
          'Our data lists 0.3% ABV, far lower than any standard beer on the menu. Beers under 0.5% ABV are commonly sold as alcohol free in UK pubs.',
          'It still contains a tiny trace of alcohol, which some diners may want to avoid. Pregnant diners and drivers should check the label and decide for themselves.',
        ],
      },
      {
        h: 'Low Alcohol Beer Allergens',
        p: [
          'Our allergen data lists gluten from barley and wheat in this hoppy IPA. It is not suitable for coeliacs or anyone with a wheat allergy.',
          'We do not hold a full macro breakdown for the alcohol free beer yet. Check our [allergen menu](/allergen-menu/) and the label for any other allergen warnings.',
        ],
      },
      {
        h: 'Who the Alcohol Free IPA Suits',
        p: [
          'It suits drivers, designated drivers and anyone taking a break from alcohol. It also suits craft beer fans who want fewer calories than a full strength ale.',
          'Staff may still ask for identification, as some branches treat low alcohol beer like alcohol. Our [drinks menu](/drinks-menu/) page lists every beer and soft drink we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Lazer Crush alcohol free?',
        a: 'Our data lists it at 0.3% ABV and calls it an alcohol free IPA. It still contains a very small amount of alcohol in each serving.',
      },
      {
        q: 'Does the IPA contain gluten?',
        a: 'Yes, our allergen data lists gluten from barley and wheat in this beer. Coeliacs should avoid it and choose a drink marked gluten free.',
      },
      {
        q: 'How many calories are in the alcohol free IPA?',
        a: 'Our menu data lists 89 kcal per serving of this hoppy beer. That is lower than any of the full strength beers we list.',
      },
      {
        q: 'Is the low alcohol beer price confirmed?',
        a: 'No, beers were not on the December 2026 menu that we checked. Ask staff for the current price at your branch before you order.',
      },
    ],
  },

  'five-points-xpa': {
    h1: "Nando's Five Points XPA Price and Calories",
    keyword: "Nando's Five Points XPA",
    secondary: [],
    intro:
      "Craft ale fans often look for something hoppier than a standard lager with chicken. Nando's Five Points XPA is listed at £4.50 in our older menu data. Alcohol prices were not on the menu we checked, so confirm this one locally. It has 128 kcal, and our [Nando's prices](/) page lists every confirmed drink.",
    sections: [
      {
        h: 'Extra Pale Ale Price',
        p: [
          'We did not find beer prices on the collection menu reviewed in December 2026. This ale price comes from older data and could be different at your branch.',
          'Our data puts it level with the British pilsner and just above the Portuguese lager. The table compares the XPA with two other beers that our menu data lists.',
        ],
        table: {
          head: BEER_HEAD,
          rows: [
            ['Five Points XPA (4% ABV)', '£4.50', '128 kcal'],
            ['[Freedom Pils (4.4% ABV)](/drinks-menu/freedom-pils/)', '£4.50', '119 kcal'],
            ['[Beavertown Lazer Crush (0.3% ABV)](/drinks-menu/beavertown-lazer-crush/)', '£4.25', '89 kcal'],
          ],
        },
      },
      {
        h: 'What the Hackney Ale Tastes Like',
        p: [
          'Our data describes an extra pale ale brewed in Hackney, east London. Tropical hop aromas give it a fruity smell and a gently bitter finish.',
          'Those fruity notes pair well with mango and lime or lemon and herb bastings. It is a lighter style of ale than a heavy bitter or stout.',
        ],
      },
      {
        h: 'Ale Strength and Calories',
        p: [
          'At 4% ABV, it is the lowest strength full alcohol beer in our data. Its calories sit close to the Portuguese lager despite the lower strength.',
          'We do not hold any further macros or a serving size for this ale. Pacing yourself with water between drinks keeps both calories and alcohol down.',
        ],
      },
      {
        h: 'Ale Allergens',
        p: [
          'Our allergen data lists gluten from both barley and wheat in this pale ale. Coeliacs and anyone with a wheat allergy should choose a different drink instead.',
          'No other allergens are flagged for the Hackney ale in our current data. Our [allergen menu](/allergen-menu/) lists allergen details for every beer, cider and wine we cover.',
        ],
      },
      {
        h: 'Ordering the Ale Responsibly',
        p: [
          'UK law means branches serve alcohol only to customers aged 18 or older. Carry photo identification if you might be asked, as staff can refuse service.',
          'Choose the alcohol free IPA if you are driving or want a lighter option. Our [drinks menu](/drinks-menu/) page lists every ale, lager and cider in our data.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where is Five Points brewed?',
        a: 'Our menu data says the extra pale ale is brewed in Hackney, London. That makes it one of the British craft beers on the menu.',
      },
      {
        q: 'What does XPA mean?',
        a: 'XPA stands for extra pale ale, a light and hoppy style of beer. This one has tropical hop aromas according to our menu data.',
      },
      {
        q: 'How strong is the Hackney ale?',
        a: 'Our menu data lists the extra pale ale at 4% ABV. That is the weakest full strength beer we list on the menu.',
      },
      {
        q: 'Does the extra pale ale contain gluten?',
        a: 'Yes, our allergen data lists gluten from barley and wheat in it. Coeliac diners should pick the gluten free apple cider instead of this ale.',
      },
    ],
  },

  'spier-chardonnay': {
    h1: "Nando's Spier Chardonnay Price and Calories",
    keyword: "Nando's Spier Chardonnay",
    secondary: [],
    intro:
      "Diners who enjoy white wine often ask what a glass of Chardonnay costs. Nando's Spier Chardonnay is listed from £3.75 for a 175ml glass in our data. Alcohol was not on the menu we checked, so these wine prices are unconfirmed. A 250ml glass has 195 kcal, and our [Nando's menu UK](/) lists confirmed drinks.",
    sections: [
      {
        h: 'White Wine Glass and Bottle Prices',
        p: [
          'Our data lists three sizes, a small glass, a large glass and a full bottle. A 250ml glass is listed at £6.75, and a 750ml bottle at £16.50.',
          'The small 175ml glass is the cheapest way to try this white wine. The table shows each size with its price and calories from our menu data.',
        ],
        table: {
          head: SIZE_HEAD,
          rows: [
            ['175ml glass', '£3.75', '140 kcal'],
            ['250ml glass', '£6.75', '195 kcal'],
            ['750ml bottle', '£16.50', '585 kcal'],
          ],
        },
      },
      {
        h: 'What the Chardonnay Tastes Like',
        p: [
          'Our data describes a South African white with ripe stone fruit flavours. Crisp acidity keeps it fresh, so it does not feel heavy with food.',
          'Stone fruit notes such as peach suit lemon and herb or mild chicken. It is made by Spier, a wine estate in the Stellenbosch region of South Africa.',
        ],
      },
      {
        h: 'Chardonnay Strength and Calories',
        p: [
          'Our data lists this white wine at 13.5% ABV, which is fairly typical. A small glass has fewer calories than a large one, as you would expect.',
          'A full bottle carries roughly three large glasses of wine in total. We do not hold a full macro breakdown for the wine beyond these figures.',
        ],
      },
      {
        h: 'Wine Allergens',
        p: [
          'Our allergen data lists sulphites as an allergen in this South African white. Sulphites are common in wine and can affect people with asthma or sensitivities.',
          'No other allergens are flagged for the white wine in our current data. Check our [allergen menu](/allergen-menu/) and ask staff if you have any concerns at all.',
        ],
      },
      {
        h: 'Ordering Wine With Your Meal',
        p: [
          'Wine is only served to adults aged 18 or over in UK restaurants. Sharing a bottle can be cheaper per glass than ordering several large glasses.',
          'Always arrange safe transport home if you plan to drink with your meal. Our [drinks menu](/drinks-menu/) page lists every white, red and rosé wine we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much is a glass of Chardonnay?',
        a: 'Our older data lists a small glass at £3.75 and a large one higher. Wine prices were not on the menu we checked, so confirm in branch.',
      },
      {
        q: 'Is the white wine from South Africa?',
        a: 'Yes, our data describes it as a South African white from Spier. Spier also makes the Sauvignon Blanc, Merlot and rosé that we list.',
      },
      {
        q: 'How many calories are in a large glass?',
        a: 'Our data lists 195 kcal for a 250ml glass of this white wine. A small 175ml glass has fewer calories according to our menu data.',
      },
      {
        q: 'Does the Chardonnay contain sulphites?',
        a: 'Yes, our allergen data lists sulphites in this white wine. Anyone sensitive to sulphites should ask staff before ordering a glass.',
      },
    ],
  },

  'spier-sauvignon-blanc': {
    h1: "Nando's Spier Sauvignon Blanc Price and Calories",
    keyword: "Nando's Spier Sauvignon Blanc",
    secondary: [],
    intro:
      "Fans of zesty white wine often ask about the Sauvignon Blanc on the menu. Nando's Spier Sauvignon Blanc is listed at £6.95 for a 250ml glass in our data. Wine was not on the menu we checked, so treat these prices as unconfirmed. That glass has 195 kcal, and our [Nando's price list](/) shows confirmed drinks.",
    sections: [
      {
        h: 'Sauvignon Blanc Prices by Size',
        p: [
          'Our older data lists a 175ml glass from £5.50 and a full bottle at £16.50. The large glass is the size most often quoted in our menu data.',
          'Branches in London and at airports may charge more than these figures. The table shows every size of this white wine with its price and calories.',
        ],
        table: {
          head: SIZE_HEAD,
          rows: [
            ['175ml glass', '£5.50', '140 kcal'],
            ['250ml glass', '£6.95', '195 kcal'],
            ['750ml bottle', '£16.50', '585 kcal'],
          ],
        },
      },
      {
        h: 'What the Sauvignon Tastes Like',
        p: [
          'Our data describes zesty gooseberry and lime flavours in this South African white. That sharp, citrus taste refreshes the palate between bites of spicy chicken.',
          'It pairs especially well with salads, halloumi and lemon and herb chicken bastings. Fans of crisp whites usually prefer it to the rounder Chardonnay we list.',
        ],
      },
      {
        h: 'Sauvignon Strength and Calories',
        p: [
          'Our data lists the Sauvignon Blanc at 13% ABV, slightly below the Chardonnay. A 175ml glass carries fewer calories than the large glass we quote above.',
          'A full bottle holds three large glasses and carries far more calories overall. We hold no further macro details for this wine in our menu data.',
        ],
      },
      {
        h: 'Sauvignon Allergens',
        p: [
          'Sulphites are listed as an allergen for this white wine in our data. People with asthma or sulphite sensitivity should take care with any wine.',
          'No further allergens are flagged for the Sauvignon in our current allergen data. Read our [allergen menu](/allergen-menu/) and speak to staff if you are at all unsure.',
        ],
      },
      {
        h: 'Choosing Between Spier Whites',
        p: [
          'The [Spier Chardonnay](/drinks-menu/spier-chardonnay/) is rounder, with ripe stone fruit rather than citrus. For a premium white blend, our data also lists a Creative Block bottle.',
          'Wine is served only to adults aged 18 or over at UK branches. Our [drinks menu](/drinks-menu/) page compares every wine we list by glass and bottle.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does the Sauvignon Blanc taste like?',
        a: 'Our data describes zesty gooseberry and lime flavours in this white wine. It is crisp and refreshing alongside spicy or lemony chicken dishes.',
      },
      {
        q: 'How much is a small glass?',
        a: 'Our older data lists a 175ml glass at £5.50 for this wine. Ask staff to confirm, as wine prices were not on the menu we checked.',
      },
      {
        q: 'How strong is the Sauvignon Blanc?',
        a: 'Our menu data lists it at 13% ABV per glass. That is a touch lower than the 13.5% Chardonnay from the same estate.',
      },
      {
        q: 'Does the wine contain sulphites?',
        a: 'Yes, our allergen data lists sulphites in this Sauvignon Blanc. Ask staff for advice if you react badly to sulphites in wine.',
      },
    ],
  },

  'creative-block-2': {
    h1: "Nando's Creative Block 2 White Wine Price and Calories",
    keyword: "Nando's Creative Block 2",
    secondary: [],
    intro:
      "Groups celebrating a special meal often ask about the premium white wine bottle. Nando's Creative Block 2 is listed at £30.25 a bottle in our older data. Wine was missing from the menu we checked, so this price is unconfirmed. A bottle has 585 kcal, and our [full Nando's menu](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Premium White Bottle Price',
        p: [
          'It is one of the two most expensive drinks in our whole menu data. Our data lists it by the bottle only, with no glass option shown.',
          'A standard Spier white bottle costs far less, so this is a special choice. The table compares it with the standard Spier white bottles in our data.',
        ],
        table: {
          head: BEER_HEAD,
          rows: [
            ['Creative Block 2 (bottle)', '£30.25', '585 kcal'],
            ['[Spier Sauvignon Blanc (bottle)](/drinks-menu/spier-sauvignon-blanc/)', '£16.50', '585 kcal'],
            ['[Spier Chardonnay (bottle)](/drinks-menu/spier-chardonnay/)', '£16.50', '585 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the White Blend',
        p: [
          'Our data describes a Spier premium blend of Sauvignon Blanc and Semillon grapes. Blending the two grapes adds body and texture beyond a single variety white.',
          'Expect fresh citrus from the Sauvignon and a rounder feel from the Semillon. The number in the name refers to the count of grape varieties in the blend.',
        ],
      },
      {
        h: 'Blend Strength and Calories',
        p: [
          'Our data lists the white blend at 13.5% ABV, the same as the Chardonnay. Shared between four diners, each person drinks a little under 150 kcal of wine.',
          'We do not hold glass sizes or any macro details for this premium bottle. Pace the bottle with water to keep the evening relaxed and comfortable.',
        ],
      },
      {
        h: 'White Blend Allergens',
        p: [
          'Our allergen data lists sulphites as an allergen in this premium white blend. Diners with asthma or sulphite sensitivity should check with staff before ordering.',
          'No other allergens are flagged for the blend in our current allergen data. See our [allergen menu](/allergen-menu/) for details on every wine and drink we list.',
        ],
      },
      {
        h: 'Who the Premium White Suits',
        p: [
          'It suits groups marking a birthday or celebration who want a premium bottle. Only adults aged 18 or over can be served wine at UK branches.',
          'The red [Creative Block 5](/drinks-menu/creative-block-5/) is the matching premium red in our data. Our [drinks menu](/drinks-menu/) page lists every bottle and glass of wine we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What grapes are in Creative Block 2?',
        a: 'Our data lists Sauvignon Blanc and Semillon in this premium white blend. Both grapes come from Spier in South Africa according to our menu data.',
      },
      {
        q: 'Can I order the premium white by the glass?',
        a: 'Our menu data lists this premium blend by the bottle only, not by glass. Ask staff whether your branch offers it in any other serving size.',
      },
      {
        q: 'How much is the premium white bottle?',
        a: 'Our older data lists the bottle at £30.25, but this is unconfirmed. Wine prices were not on the December 2026 menu we checked.',
      },
      {
        q: 'Does the white blend contain sulphites?',
        a: 'Yes, our allergen data lists sulphites in this white wine blend. Ask staff for advice if sulphites cause you any problems.',
      },
    ],
  },

  'spier-merlot': {
    h1: "Nando's Spier Merlot Price and Calories",
    keyword: "Nando's Spier Merlot",
    secondary: [],
    intro:
      "Red wine fans often ask whether there is a soft, easy red on the menu. Nando's Spier Merlot is listed at £6.95 for a 250ml glass in our data. Wine prices were not on the menu we checked, so treat them as unconfirmed. That glass has 205 kcal, and our [Nando's UK menu prices](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Merlot Prices by Size',
        p: [
          'Our older data lists a 175ml glass from £5.75 and a bottle at £17.50. The large 250ml glass is the main price quoted for the Merlot.',
          'Bottles of Spier red cost a pound more than the Spier white bottles. The table shows each size of the red with its price and calories.',
        ],
        table: {
          head: SIZE_HEAD,
          rows: [
            ['175ml glass', '£5.75', '145 kcal'],
            ['250ml glass', '£6.95', '205 kcal'],
            ['750ml bottle', '£17.50', '615 kcal'],
          ],
        },
      },
      {
        h: 'What the Merlot Tastes Like',
        p: [
          'Our data describes a soft South African red with plum and berry flavours. Soft reds have gentle tannins, so they feel smooth rather than dry or harsh.',
          'Plummy fruit pairs well with smoky flame grilled chicken and sweet potato wedges. It is a friendly choice for diners who do not usually drink red wine.',
        ],
      },
      {
        h: 'Merlot Strength and Calories',
        p: [
          'Our data lists the Merlot at 13.5% ABV, a typical strength for red wine. A small glass carries 60 kcal fewer than the large 250ml glass.',
          'A full bottle holds three large glasses and well over 600 calories in total. We do not hold any further nutrition details for this red wine yet.',
        ],
      },
      {
        h: 'Merlot Allergens',
        p: [
          'Our allergen data lists sulphites as an allergen in this soft Spier red. Anyone with sulphite sensitivity or asthma should take care with red wine.',
          'No other allergens are flagged for the Merlot in our current data. Our [allergen menu](/allergen-menu/) has more detail on every wine and drink we list.',
        ],
      },
      {
        h: 'Merlot or Cabernet Sauvignon',
        p: [
          'The [Spier Cabernet Sauvignon](/drinks-menu/spier-cabernet-sauvignon/) is fuller bodied, with blackcurrant and oak flavours. Choose the Merlot for a softer, fruitier red that suits milder chicken dishes.',
          'Red wine is served only to customers aged 18 and over in UK branches. Our [drinks menu](/drinks-menu/) page lists every red, white and rosé we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does the Merlot taste like?',
        a: 'Our data describes soft plum and berry flavours in this South African red. It feels smooth and easy to drink with grilled chicken.',
      },
      {
        q: 'How much is a small glass of Merlot?',
        a: 'Our older data lists a 175ml glass at £5.75 for this red. Confirm in branch, as wine was not on the menu we checked.',
      },
      {
        q: 'Is the Merlot from South Africa?',
        a: 'Yes, our data lists it as a South African red from the Spier estate. Spier also makes the Cabernet Sauvignon and rosé on our list.',
      },
      {
        q: 'Does the Merlot contain sulphites?',
        a: 'Yes, sulphites are listed as an allergen for this red wine. Speak to staff before ordering a glass if sulphites affect you.',
      },
    ],
  },

  'spier-cabernet-sauvignon': {
    h1: "Nando's Spier Cabernet Sauvignon Price and Calories",
    keyword: "Nando's Spier Cabernet Sauvignon",
    secondary: [],
    intro:
      "Diners who like a bold red often ask about the Cabernet Sauvignon on the menu. Nando's Spier Cabernet Sauvignon is listed from £3.95 for a small glass in our data. Wine was not on the menu we checked, so these prices remain unconfirmed. A 250ml glass has 200 kcal, and our [Nando's menu and prices](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Cabernet Prices by Size',
        p: [
          'Our older data lists a 250ml glass at £6.95 and a bottle at £17.50. The small 175ml glass is the cheapest way to try this bold red.',
          'London and airport branches may charge more than our standard figures. The table lists each size of this red with its price and calories.',
        ],
        table: {
          head: SIZE_HEAD,
          rows: [
            ['175ml glass', '£3.95', '142 kcal'],
            ['250ml glass', '£6.95', '200 kcal'],
            ['750ml bottle', '£17.50', '600 kcal'],
          ],
        },
      },
      {
        h: 'What the Cabernet Tastes Like',
        p: [
          'Our data describes a full bodied red with blackcurrant fruit and oak ageing. Oak adds warm, toasty notes, while blackcurrant gives a rich and dark fruit taste.',
          'Bold reds like this stand up well to extra hot bastings and charred chicken. It feels heavier than the Merlot, so it suits diners who enjoy strong reds.',
        ],
      },
      {
        h: 'Cabernet Strength and Calories',
        p: [
          'At 14% ABV, it is one of the strongest wines in our menu data. A small glass carries fewer calories than a large glass, at 142 in our data.',
          'A full bottle comes to 600 calories across three large glasses of wine. We hold no further macro details for the Cabernet beyond these figures.',
        ],
      },
      {
        h: 'Cabernet Allergens',
        p: [
          'Sulphites are listed as an allergen in this oak aged red in our data. People with asthma or sulphite sensitivity should be careful with any red wine.',
          'No further allergens are flagged for this Cabernet in our current data. Check our [allergen menu](/allergen-menu/) and ask staff before ordering if you are unsure.',
        ],
      },
      {
        h: 'Who the Cabernet Suits',
        p: [
          'It suits red wine fans who like bold, oaky flavours with their chicken. Diners wanting a softer red may prefer the [Spier Merlot](/drinks-menu/spier-merlot/) instead.',
          'UK branches can only serve wine to adults who are 18 or older. Our [drinks menu](/drinks-menu/) page lists every glass and bottle of red we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does the Cabernet Sauvignon taste like?',
        a: 'Our data describes blackcurrant fruit and oak in this full bodied red. It is bolder and heavier than the Merlot on the menu.',
      },
      {
        q: 'How strong is the Cabernet?',
        a: 'Our menu data lists this red at 14% ABV per glass. That makes it one of the strongest wines we list.',
      },
      {
        q: 'How much is a small glass?',
        a: 'Our older data lists a 175ml glass of this red at £3.95. Check the current price with staff, as wine was not on our checked menu.',
      },
      {
        q: 'Does the Cabernet contain sulphites?',
        a: 'Yes, our allergen data lists sulphites in this South African red. Ask staff for help if sulphites cause you any reaction.',
      },
    ],
  },

  'creative-block-5': {
    h1: "Nando's Creative Block 5 Red Wine Price and Calories",
    keyword: "Nando's Creative Block 5",
    secondary: [],
    intro:
      "Groups looking for a special red often ask about the premium bottle on the list. Nando's Creative Block 5 is listed at £30.25 a bottle in our older menu data. Wine was not on the menu we checked, so this price is not confirmed. A bottle has 638 kcal, and our [Nando's food menu](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Premium Red Bottle Price',
        p: [
          'It shares the top drinks price in our data with the premium white blend. Our data lists it by the bottle only, so there is no glass price.',
          'A standard Spier red bottle costs much less, so this is a treat choice. The table compares the premium red with the two standard Spier red bottles.',
        ],
        table: {
          head: BEER_HEAD,
          rows: [
            ['Creative Block 5 (bottle)', '£30.25', '638 kcal'],
            ['[Spier Merlot (bottle)](/drinks-menu/spier-merlot/)', '£17.50', '615 kcal'],
            ['[Spier Cabernet Sauvignon (bottle)](/drinks-menu/spier-cabernet-sauvignon/)', '£17.50', '600 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Five Grape Red',
        p: [
          'Our data describes a flagship Spier red made from five different grape varieties. It is a Bordeaux style blend, so expect a structured and layered red wine.',
          'Blends like this usually show dark fruit, gentle spice and firm tannins together. The five in the name matches the number of grapes used in the blend.',
        ],
      },
      {
        h: 'Premium Red Strength and Calories',
        p: [
          'Our data lists this red at 14% ABV, matching the strongest standard Spier red. A bottle carries the most calories of any wine in our menu data.',
          'Shared between four people, each glass comes to roughly 160 calories of wine. We hold no glass sizes or further macro details for this bottle.',
        ],
      },
      {
        h: 'Premium Red Allergens',
        p: [
          'Our allergen data lists sulphites as an allergen in this flagship red blend. Diners with asthma or a sulphite sensitivity should speak to staff before ordering.',
          'No other allergens are flagged for this bottle in our allergen data. See our [allergen menu](/allergen-menu/) for allergen details on every wine and drink we hold.',
        ],
      },
      {
        h: 'Who the Premium Red Suits',
        p: [
          'It suits groups celebrating together who want a richer, more complex red wine. Wine is only served to guests aged 18 or over in UK branches.',
          'The [Creative Block 2](/drinks-menu/creative-block-2/) is the matching premium white blend in our data. Our [drinks menu](/drinks-menu/) page lists every premium and standard wine we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What grapes are in Creative Block 5?',
        a: 'Our data describes a five grape Bordeaux style blend from Spier. It does not name each variety, so check the bottle label.',
      },
      {
        q: 'Can I order the premium red by the glass?',
        a: 'Our data lists this red by the bottle only at present. Ask staff whether your branch can serve it any other way.',
      },
      {
        q: 'How much is the premium red bottle?',
        a: 'Our older data lists it at £30.25, matching the premium white bottle. Wine was not on the December 2026 menu, so confirm in branch.',
      },
      {
        q: 'Does the premium red contain sulphites?',
        a: 'Yes, our allergen data lists sulphites in this red wine blend. Speak to staff first if you react to sulphites in wine.',
      },
    ],
  },

  'levity-rose': {
    h1: "Nando's Levity Rosé Price and Calories",
    keyword: "Nando's Levity Rosé",
    secondary: [],
    intro:
      "Rosé drinkers often want a light, refreshing wine to go with spicy chicken. Nando's Levity Rosé is listed from £3.95 for a 175ml glass in our data. Wine was missing from the menu we checked, so these prices are unconfirmed. A 250ml glass has 198 kcal, and our [Nando's menu prices](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Portuguese Rosé Prices by Size',
        p: [
          'Our older data lists a 250ml glass at £5.95 and a bottle at £15.95. That makes it one of the cheaper wine bottles in our menu data.',
          'Prices in London and at airports may be higher than these figures. The table shows each size of this Portuguese rosé with price and calories.',
        ],
        table: {
          head: SIZE_HEAD,
          rows: [
            ['175ml glass', '£3.95', '140 kcal'],
            ['250ml glass', '£5.95', '198 kcal'],
            ['750ml bottle', '£15.95', '594 kcal'],
          ],
        },
      },
      {
        h: 'What the Portuguese Rosé Tastes Like',
        p: [
          'Our data describes a light and refreshing rosé wine made in Portugal. It suits the Portuguese theme of the menu better than the South African wines.',
          'Light rosés are usually fresh and fruity, which balances hotter PERi-PERi bastings. Serve it well chilled for the best match with grilled chicken and salads.',
        ],
      },
      {
        h: 'Lowest Strength Wine on the Menu',
        p: [
          'At 10% ABV, it is the lightest wine by strength in our menu data. Lower strength means slightly fewer calories than the stronger Spier wines per glass.',
          'A full bottle holds three large glasses and close to 600 calories in total. We hold no further macro details for this rosé beyond these figures.',
        ],
      },
      {
        h: 'Rosé Allergens',
        p: [
          'Our allergen data lists sulphites as an allergen in this light Portuguese rosé. Anyone with asthma or sulphite sensitivity should take care when choosing wine.',
          'No other allergens are flagged for the rosé in our current allergen data. Check our [allergen menu](/allergen-menu/) and the bottle label if you have any concerns.',
        ],
      },
      {
        h: 'Levity or Spier Rosé',
        p: [
          'The [Spier Rosé](/drinks-menu/spier-rose/) is a South African pink with strawberry and watermelon notes. It is stronger at 12.5% ABV and costs more per glass in our data.',
          'Rosé is served only to customers aged 18 or over at UK branches. Our [drinks menu](/drinks-menu/) page compares both rosés with every other wine we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Levity rosé Portuguese?',
        a: 'Yes, our data lists this light rosé as a wine from Portugal. It is the only Portuguese wine in our current menu data.',
      },
      {
        q: 'How strong is the Portuguese rosé?',
        a: 'Our menu data lists the Portuguese rosé at 10% ABV per glass. That makes it the lowest strength wine on our current drinks list.',
      },
      {
        q: 'How much is a small glass of rosé?',
        a: 'Our older data lists a 175ml glass at £3.95 for this rosé. Confirm the price in branch, as wine was not on our checked menu.',
      },
      {
        q: 'Does the rosé contain sulphites?',
        a: 'Yes, our allergen data lists sulphites in this Portuguese wine. Speak to staff before ordering a glass if sulphites cause you problems.',
      },
    ],
  },

  'spier-rose': {
    h1: "Nando's Spier Rosé Price and Calories",
    keyword: "Nando's Spier Rosé",
    secondary: [],
    intro:
      "Diners who enjoy fruity pink wine often ask about the South African rosé. Nando's Spier Rosé is listed at £6.75 for a 250ml glass in our data. Wine prices were not on the menu we checked, so please confirm them locally. That glass has 188 kcal, and our [Nando's menu with prices](/) lists confirmed drinks.",
    sections: [
      {
        h: 'South African Rosé Prices',
        p: [
          'Our older data lists a 175ml glass from £5.25 and a bottle at £15.50. The bottle is slightly cheaper than the Portuguese rosé bottle in our data.',
          'London, airport and station branches may charge more than these listed prices. The table shows every size of this rosé with its price and calories.',
        ],
        table: {
          head: SIZE_HEAD,
          rows: [
            ['175ml glass', '£5.25', '135 kcal'],
            ['250ml glass', '£6.75', '188 kcal'],
            ['750ml bottle', '£15.50', '564 kcal'],
          ],
        },
      },
      {
        h: 'What the Pink Wine Tastes Like',
        p: [
          'Our data describes crisp strawberry and watermelon flavours in this South African pink. Those summery fruit notes make it a refreshing match for spicy grilled chicken.',
          'It also pairs well with halloumi, salads and the mango and lime basting. Crisp acidity keeps the wine fresh rather than sweet or heavy on the palate.',
        ],
      },
      {
        h: 'Rosé Strength and Calories',
        p: [
          'Our data lists this pink wine at 12.5% ABV, stronger than the Portuguese rosé. A small glass carries fewer calories than the large glass quoted in our intro.',
          'A full bottle holds three large glasses and over 560 calories in total. We hold no further macro details for this rosé in our menu data.',
        ],
      },
      {
        h: 'Pink Wine Allergens',
        p: [
          'Sulphites are listed as an allergen for this South African rosé in our data. Anyone with asthma or sulphite sensitivity should check before ordering any wine.',
          'No other allergens are flagged for this rosé in our current allergen data. Read our [allergen menu](/allergen-menu/) and speak to staff if you have concerns.',
        ],
      },
      {
        h: 'Who the South African Rosé Suits',
        p: [
          'It suits diners who like fruity, crisp pink wine on a warm evening. Those wanting a lighter, lower strength rosé could choose the [Levity Rosé](/drinks-menu/levity-rose/) instead.',
          'Only adults aged 18 or over can be served rosé at UK branches. Our [drinks menu](/drinks-menu/) page lists every rosé, white and red wine we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does the Spier rosé taste like?',
        a: 'Our data describes crisp strawberry and watermelon notes in this pink wine. It is fresh and fruity rather than heavy or very sweet.',
      },
      {
        q: 'How strong is the South African rosé?',
        a: 'Our menu data lists the South African rosé at 12.5% ABV per glass. That is stronger than the 10% Portuguese rosé on our list.',
      },
      {
        q: 'How much is a small glass?',
        a: 'Our older data lists a 175ml glass at £5.25 for this rosé. Wine was not on the menu we checked, so confirm the price locally.',
      },
      {
        q: 'Does the rosé contain sulphites?',
        a: 'Yes, our allergen data lists sulphites in this South African rosé. Tell staff before ordering if sulphites have affected you before.',
      },
    ],
  },
};
