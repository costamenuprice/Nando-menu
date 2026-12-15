import type { ItemCopy } from './types';

// Snack menu prices were not on the menu checked on 2026-12-04, so every page says they are unconfirmed.
export const SNACK_COPY: Record<string, ItemCopy> = {
  'loaded-snack-box': {
    h1: "Nando's Loaded Snack Box Price and Calories",
    keyword: "Nando's Loaded Snack Box",
    secondary: [],
    intro:
      "Busy people often want a cheap chicken snack that still feels like a proper meal. A Nando's Loaded Snack Box is listed at £5.00 in our menu data. It has chicken tenders over spiced chips with a garlic dip, at 690 kcal. Snack prices are unconfirmed, so compare confirmed dishes on our [Nando's menu with prices](/) page.",
    sections: [
      {
        h: 'Snack Box Price and Availability',
        p: [
          'The snack menu was not on the collection menu we checked in December 2026. A few branches may still sell the box, so check the app first.',
          'Our listed price may be out of date until we can confirm it again. The table compares the box with the other two snack menu items we hold.',
        ],
        table: {
          head: ['Snack', 'Price', 'Calories'],
          rows: [
            ['Loaded Snack Box', '£5.00', '690 kcal'],
            ['[3 Flame-Grilled Wings (Snack)](/snack-menu/snack-3-wings/)', '£5.25', '235 kcal'],
            ['[1/4 Chicken Leg Snack](/snack-menu/snack-quarter-leg/)', '£5.25', '265 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Snack Box',
        p: [
          'Flame grilled chicken tenders sit on a bed of spiced chips in one box. A rich garlic dip comes with it for dunking the chicken and chips.',
          'Our data shows a spice choice, so the tenders can be made milder or hotter. It is the only snack item that combines chicken with a side.',
        ],
      },
      {
        h: 'Calories in the Snack Box',
        p: [
          'At 690 kcal, the box is far heavier than the other two snack items. Most of those extra calories come from the chips and the creamy dip.',
          'We do not hold a full macro breakdown for this box yet. Ask your branch for the nutrition sheet if you track protein, fat or salt closely.',
        ],
      },
      {
        h: 'Snack Box Allergens',
        p: [
          'Our allergen data lists eggs and mustard in the garlic dip that comes with it. Gluten, milk and soya traces are possible from shared preparation areas.',
          'Anyone with an egg allergy could ask for the box without the dip. Check our [allergen menu](/allergen-menu/) and speak to staff about allergies before ordering.',
        ],
      },
      {
        h: 'Snack Box or a Quarter Chicken',
        p: [
          'A [1/4 Chicken](/peri-peri-chicken/quarter-chicken/) is a confirmed main at £6.75 on the menu we checked. It has 289 kcal but comes without chips or a dip.',
          'Choose the snack box for a quick filling bite if your branch still sells it. Choose the quarter chicken if you want a confirmed price and fewer calories.',
        ],
      },
      {
        h: 'Who the Snack Box Suits',
        p: [
          'It suits a solo lunch or an afternoon bite instead of a full meal. Students and shoppers looking for a lower price may find it handy.',
          'Halal chicken is only served at certain branches, so read our [halal guide](/is-nandos-halal/) first. The full [snack menu](/snack-menu/) shows every snack item we list.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Loaded Snack Box still sold?',
        a: 'The snack menu was missing from the collection menu we checked in December 2026. Search the app for your branch, as some may still offer it.',
      },
      {
        q: 'Can I choose the spice for the snack box?',
        a: 'Yes, our data shows a spice choice for the chicken tenders. Mild levels suit anyone who wants flavour without much heat.',
      },
      {
        q: 'Is the snack box gluten free?',
        a: 'Gluten is not a listed ingredient, but traces are possible from shared prep. Coeliacs should check with staff about shared fryers before ordering it.',
      },
      {
        q: 'What dip comes with the snack box?',
        a: 'Our data shows a rich garlic dip served with the tenders and chips. That dip lists eggs and mustard, so mention any allergy when ordering.',
      },
    ],
  },

  'snack-3-wings': {
    h1: "Nando's 3 Flame Grilled Wings Snack Price and Calories",
    keyword: "Nando's 3 Flame-Grilled Wings (Snack)",
    secondary: [],
    intro:
      "Wing fans often want a small bite between meals without paying for a full main. Nando's 3 Flame-Grilled Wings (Snack) is listed at £5.25 in our menu data. It brings three wings in your chosen spice, at 235 kcal on our data. Snack prices are unconfirmed, so see confirmed dishes on our [Nando's menu prices](/) page.",
    sections: [
      {
        h: 'Snack Wings Price and Availability',
        p: [
          'Our December 2026 menu check did not include the snack menu at that branch. The snack price we hold has not been confirmed since that menu check.',
          'The regular 3 Chicken Wings main was on that menu at £5.95. So the snack version may save 70p if your branch still sells it.',
        ],
        table: {
          head: ['Wings', 'Price', 'Calories'],
          rows: [
            ['3 Flame-Grilled Wings (Snack)', '£5.25', '235 kcal'],
            ['[3 Chicken Wings](/peri-peri-chicken/3-chicken-wings/)', '£5.95', '236 kcal'],
            ['[5 Chicken Wings](/peri-peri-chicken/5-chicken-wings/)', '£7.75', '393 kcal'],
          ],
        },
      },
      {
        h: 'What Comes in the Snack Wings',
        p: [
          'Three juicy wings are flame grilled and basted in the spice level you choose. They are cooked on the bone and served without any sides.',
          'The wings look the same as the regular three wing main on our data. The difference is mainly the snack menu price and where it is listed.',
        ],
      },
      {
        h: 'Protein and Calories in Three Wings',
        p: [
          'Our data lists 31.9g of protein and 11.8g of fat across the three wings. Carbs are almost zero at 0.2g, as there is no bread or coating.',
          'Salt comes to 1.4g before any extra table sauce is added. That makes the wings a high protein snack with very few carbs.',
        ],
      },
      {
        h: 'Snack Wings Allergens',
        p: [
          'Our allergen data lists no major ingredient allergens in these snack wings. Milk, soya and gluten traces are possible because the grills are shared with other dishes.',
          'They are marked gluten free on our dietary data, which helps some diners. Coeliacs should still speak to staff and check our [allergen menu](/allergen-menu/) first.',
        ],
      },
      {
        h: 'Spice Levels for Snack Wings',
        p: [
          'You can choose any basting, from Plain...ish to Extra Hot, according to our data. Three wings are a low risk way to try a hotter level first.',
          'Read our [spice levels guide](/nandos-spice-levels/) to see how hot each basting really gets. Every level is the same price, so pick based on how much heat you enjoy.',
        ],
      },
      {
        h: 'Who the Snack Wings Suit',
        p: [
          'They suit gym goers who want a quick protein hit without carbs. They also work as a light bite while you wait for friends to arrive.',
          'Halal wings depend on the branch, so check our [halal guide](/is-nandos-halal/) before ordering. The full [snack menu](/snack-menu/) shows the other snack items we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are the snack wings the same as the regular three wings?',
        a: 'Our data shows nearly the same calories and the same wing count. The main difference is the lower snack menu price in our data.',
      },
      {
        q: 'Are the snack wings still available?',
        a: 'The snack menu was not on the December 2026 menu we checked. Search the app for your branch before planning to order them.',
      },
      {
        q: 'Are the snack wings low carb?',
        a: 'Yes, our data lists only 0.2g of carbs in the three wings. Sides and sauces will add carbs, so choose them carefully.',
      },
      {
        q: 'Can I pick any spice for the snack wings?',
        a: 'Yes, our data shows every basting is available for the snack wings. Mild levels suit beginners, while Extra Hot is for real chilli fans.',
      },
    ],
  },

  'snack-quarter-leg': {
    h1: "Nando's Quarter Chicken Leg Snack Price and Calories",
    keyword: "Nando's 1/4 Chicken Leg Snack",
    secondary: [],
    intro:
      "Dark meat fans often want a small portion of chicken on the bone between meals. A Nando's 1/4 Chicken Leg Snack is listed at £5.25 in our menu data. It is a flame grilled quarter leg in your chosen basting, at 265 kcal. Snack prices are unconfirmed, so check confirmed dishes on our [Nando's prices](/) page.",
    sections: [
      {
        h: 'Quarter Leg Snack Price and Availability',
        p: [
          'The snack menu did not appear on the collection menu we checked in December 2026. So we cannot confirm this price, and some branches may no longer sell it.',
          'The confirmed 1/4 Chicken main costs £6.75 on that menu. If your branch sells the snack, it may save you £1.50.',
        ],
        table: {
          head: ['Dish', 'Price', 'Calories'],
          rows: [
            ['1/4 Chicken Leg Snack', '£5.25', '265 kcal'],
            ['[1/4 Chicken](/peri-peri-chicken/quarter-chicken/)', '£6.75', '289 kcal'],
            ['[3 Flame-Grilled Wings (Snack)](/snack-menu/snack-3-wings/)', '£5.25', '235 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Quarter Leg Snack',
        p: [
          'A quarter chicken leg is flame grilled on the bone and served hot. It is basted in whichever spice level you choose when you place your order.',
          'The leg includes the thigh and drumstick, which are juicier than breast meat. It comes on its own, without any sides or bread.',
        ],
      },
      {
        h: 'Calories in the Quarter Leg',
        p: [
          'The leg has slightly fewer calories than the 1/4 Chicken main on our data. We do not hold a full macro breakdown for this snack portion yet.',
          'Leg meat usually carries a little more fat than breast meat. Check the branch nutrition guide if you need exact protein and fat figures.',
        ],
      },
      {
        h: 'Quarter Leg Allergens',
        p: [
          'No major allergens are listed as ingredients in the chicken leg on our data. Shared grills mean milk, soya and gluten traces are still possible on the leg.',
          'Our dietary data lists the leg as gluten free when served plain. Coeliacs should confirm with staff and check our [allergen menu](/allergen-menu/) before ordering.',
        ],
      },
      {
        h: 'Quarter Leg or Snack Wings',
        p: [
          'The snack wings cost the same and have 30 kcal fewer on our data. Wings give more crispy edges, while the leg offers juicier, meatier bites.',
          'Choose the leg if you prefer one larger piece of chicken to eat. Choose the wings if you enjoy picking at smaller pieces with sauce.',
        ],
      },
      {
        h: 'Spice and Halal Notes for the Leg',
        p: [
          'Every basting is available for the leg, from Plain...ish up to Extra Hot. Lemon and Herb or Medium suit most people trying it for the first time.',
          'Halal chicken depends on your local branch, so read our [halal guide](/is-nandos-halal/) first. The [snack menu](/snack-menu/) page lists every snack item we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the quarter leg snack still sold?',
        a: 'We did not see it on the December 2026 collection menu at our reference branch. Other branches may still sell it, so check the app first.',
      },
      {
        q: 'Is the quarter leg snack gluten free?',
        a: 'Our dietary data marks the quarter leg gluten free as served. Shared grills mean traces are possible, so tell staff if you are coeliac.',
      },
      {
        q: 'Can I add a side to the quarter leg snack?',
        a: 'Yes, you can usually add any side at the regular price. A regular side costs £4.50 on the menu we checked.',
      },
      {
        q: 'Is the quarter leg juicier than breast?',
        a: 'Leg meat is usually juicier than breast because it carries a little more fat. Breast meat is leaner if you want fewer calories overall.',
      },
    ],
  },
};
