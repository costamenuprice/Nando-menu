import type { ItemCopy } from './types';

// Platter calories in our data cover the chicken only; sides and drinks are extra.
export const PLATTER_COPY: Record<string, ItemCopy> = {
  'all-in-platter': {
    h1: "Nando's All-in-Platter Price and What You Get",
    keyword: "Nando's All-in-Platter",
    secondary: [],
    intro:
      "Families often want one order that covers chicken, sides and drinks together. A Nando's All-in-Platter costs £35.50 at a standard branch outside London. It bundles a whole chicken, two large sides and two bottomless soft drinks. Our chicken figure is 1,157 kcal, and our [Nando's food menu](/) lists every other dish.",
    sections: [
      {
        h: 'All-in-Platter Price Compared',
        p: [
          'This price comes from a collection menu we reviewed for a branch outside London. It costs £5.55 more than the Full Platter, which has no drinks included.',
          'That extra covers two bottomless soft drinks for the whole table. Prices at London and travel sites may be a little higher than this figure.',
        ],
        table: {
          head: ['Platter', 'Price', 'Chicken kcal'],
          rows: [
            ['All-in-Platter', '£35.50', '1,157 kcal'],
            ['[Full Platter](/platters-menu/full-platter/)', '£29.95', '1,159 kcal'],
            ['[Family Platter](/platters-menu/family-platter/)', '£59.95', '2,317 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Platter',
        p: [
          'A whole PERi-PERi chicken arrives cut into four quarters for the table. Two large sides come with it, chosen from the sides menu when ordering.',
          'Two bottomless soft drinks complete the bundle for the whole group. You choose one spice level for the whole chicken, from mild up to Extra Hot.',
        ],
      },
      {
        h: 'Bottomless Drinks in the Platter',
        p: [
          'Bottomless refills depend on the branch and on current drink rules. Recent menus show some full sugar drinks are no longer offered as bottomless.',
          'Ask staff which drinks you can refill before choosing them. Our [drinks menu](/drinks-menu/) lists the soft drinks we have on record. Drink choices can also differ between restaurant and delivery orders.',
        ],
      },
      {
        h: 'Calories and Nutrition for Sharing',
        p: [
          'Our calorie figure covers the chicken only, not the sides or the drinks. The whole bird provides around 157g of protein for the whole group to share.',
          'Two large sides can add several hundred calories each, depending on your choice. Sugar free drinks keep the total lower than full sugar options.',
        ],
      },
      {
        h: 'Allergens and Halal Notes',
        p: [
          'The chicken lists no major allergens, though grills are shared with other dishes. Each side has its own allergens, so check every choice on our [allergen menu](/allergen-menu/).',
          'Milk, soya and gluten traces are possible from the kitchen. Only some branches serve halal chicken, so read our [halal guide](/is-nandos-halal/) before ordering.',
        ],
      },
      {
        h: 'Who the All-in-Platter Suits',
        p: [
          'It suits families of three or four who want one simple order with drinks. Couples may find the [Full Platter](/platters-menu/full-platter/) better value if they skip drinks.',
          'Bigger groups can choose the [Family Platter](/platters-menu/family-platter/) with two whole chickens. Order in branch or through the app, as delivery menus may differ from branch menus.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I swap the large sides for regular ones?',
        a: 'Our data lists two large sides as part of this platter. Ask staff if your branch allows a swap to regular sides instead.',
      },
      {
        q: 'Is it cheaper than buying the items separately?',
        a: 'Large side prices were not on the menu we checked, so we cannot compare exactly. The platter is still simpler when ordering for a group.',
      },
      {
        q: 'How many people does it feed?',
        a: 'It suits two to four people, depending on how hungry everyone is. Add extra regular sides if there are bigger eaters at the table.',
      },
      {
        q: 'Which spice level should a family choose?',
        a: 'Lemon and Herb or Medium suit most mixed groups with children. Anyone wanting more heat can add hot sauce at the table.',
      },
    ],
  },

  'full-platter': {
    h1: "Nando's Full Platter Price and What You Get",
    keyword: "Nando's Full Platter",
    secondary: [],
    intro:
      "Groups often struggle to find the cheapest way to share chicken. A Nando's Full Platter costs £29.95 at a standard branch outside London. It pairs a whole chicken with two large or four regular sides. Our 1,159 kcal figure covers the chicken only, before any sides are added. See every sharing option on our [Nando's menu prices](/) page.",
    sections: [
      {
        h: 'Full Platter Price and Value',
        p: [
          'Our December 2026 menu check listed the Full Platter at this price. A whole chicken alone costs £17.25, so the sides add £12.70 to the bill.',
          'Four regular sides bought separately would cost £18.00 at £4.50 each. That means the platter saves £5.30 against buying everything separately. Prices in London and at airports may be higher than this one.',
        ],
        table: {
          head: ['Platter', 'Price', 'Chicken kcal'],
          rows: [
            ['Full Platter', '£29.95', '1,159 kcal'],
            ['[All-in-Platter](/platters-menu/all-in-platter/)', '£35.50', '1,157 kcal'],
            ['[XL Wing Platter](/platters-menu/xl-wing-platter/)', '£29.95', '1,178 kcal'],
          ],
        },
      },
      {
        h: 'What Comes With the Platter',
        p: [
          'You get one whole flame grilled chicken, cut into quarters for sharing. On top of that, you choose two large sides or four regular sides.',
          'The chicken is marinated for 24 hours and basted in your chosen spice level. Drinks are not included, so order them separately if your group needs them.',
        ],
      },
      {
        h: 'How Many People It Feeds',
        p: [
          'A whole chicken shares well between two hungry adults or up to four people. Four regular sides give everyone at a table of four their own side.',
          'Two large sides work better if two people want bigger portions to share. Larger groups can step up to the [Family Platter](/platters-menu/family-platter/) with two whole chickens.',
        ],
      },
      {
        h: 'Platter Calories and Nutrition',
        p: [
          'The chicken alone provides 157.3g of protein and 58.1g of fat across the bird. Side calories vary a lot, from broccoli at 32 kcal to chips at 498 kcal.',
          'Four regular portions of chips would add 1,992 kcal to the shared total. Mixing light and heavy sides keeps each share more balanced.',
        ],
      },
      {
        h: 'Allergens and Halal for the Platter',
        p: [
          'The chicken has no major allergens listed, though the grills are shared with other dishes. Milk, soya and gluten traces are possible, and each side has its own allergens.',
          'Check every side you choose on our [allergen menu](/allergen-menu/) before ordering. Halal chicken depends on the branch, so read our [halal guide](/is-nandos-halal/) first.',
        ],
      },
      {
        h: 'Choosing Sides for the Platter',
        p: [
          '[PERi-Salted Chips](/sides-menu/peri-salted-chips/) and [Spicy Rice](/sides-menu/spicy-rice/) are filling picks for a hungry group. [Rainbow Slaw](/sides-menu/rainbow-slaw/) and [Corn on the Cob](/sides-menu/corn-on-the-cob/) add lighter, fresher choices.',
          'Large side prices were missing from the menu we checked, so ask in branch. Order the platter at the counter, in the app or online for collection.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the Full Platter include drinks?',
        a: 'No, drinks are not part of this platter on our data. The [All-in-Platter](/platters-menu/all-in-platter/) adds two drinks and costs £35.50 in total.',
      },
      {
        q: 'Can I choose different spice levels on the platter?',
        a: 'One whole chicken is normally basted in a single spice level. Ask staff if you want to split the heat across the quarters.',
      },
      {
        q: 'Can I swap the whole chicken for wings?',
        a: 'The [XL Wing Platter](/platters-menu/xl-wing-platter/) offers 15 wings with sides at the same £29.95. Choose it if your group prefers wings to chicken on the bone.',
      },
      {
        q: 'How many people does the Full Platter feed?',
        a: 'It suits two to four people, depending on appetite and side choices. Hungry groups of four may want to add an extra side.',
      },
    ],
  },

  'boneless-platter': {
    h1: "Nando's Boneless Platter Price and What You Get",
    keyword: "Nando's Boneless Platter",
    secondary: [],
    intro:
      "Groups who dislike bones often want a sharing option that is easy to eat. A Nando's Boneless Platter costs £31.25 at a standard branch outside London. It combines a Chicken Butterfly and four thighs with two large or four regular sides. The chicken comes to 1,037 kcal, and our [Nando's menu UK](/) lists every other platter.",
    sections: [
      {
        h: 'Boneless Platter Price',
        p: [
          'The collection menu we reviewed in December 2026 listed the platter at this price. The chicken alone would cost £21.00 bought as a Butterfly plus four thighs.',
          'Four regular sides at £4.50 each would add another £18.00 on top. That means the platter saves £7.75 compared with ordering everything separately.',
        ],
        table: {
          head: ['Platter', 'Price', 'Chicken kcal'],
          rows: [
            ['Boneless Platter', '£31.25', '1,037 kcal'],
            ['[Full Platter](/platters-menu/full-platter/)', '£29.95', '1,159 kcal'],
            ['[XL Wing Platter](/platters-menu/xl-wing-platter/)', '£29.95', '1,178 kcal'],
          ],
        },
      },
      {
        h: 'What Comes on the Boneless Platter',
        p: [
          'A [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/) gives you two lean breasts joined together. [Four boneless thighs](/peri-peri-chicken/4-boneless-chicken-thighs/) add juicier, richer meat for the table.',
          'You choose two large sides or four regular sides to go with them. Everything is boneless, so it suits children and anyone who dislikes bones. Every piece can be cut and shared easily at the table.',
        ],
      },
      {
        h: 'Boneless Platter Protein and Calories',
        p: [
          'The Butterfly and thighs together provide about 144.8g of protein. Fat comes to roughly 47.3g across both chicken items on the platter.',
          'Our calorie figure covers the chicken only, so the sides add more. Light sides like broccoli keep the shared total much lower. Each of four sharers gets about 259 kcal of chicken before sides.',
        ],
      },
      {
        h: 'Allergens and Halal Information',
        p: [
          'Neither chicken item lists a major allergen in our allergen data. Shared grills mean milk, soya or gluten traces can still reach the plate.',
          'Every side you pick has its own allergens, so check our [allergen menu](/allergen-menu/). Halal chicken is only available at some branches, as our [halal guide](/is-nandos-halal/) explains.',
        ],
      },
      {
        h: 'How Many People the Boneless Platter Feeds',
        p: [
          'The chicken shares well between three or four people with a few sides. Each person can try both lean breast meat and juicy thigh meat.',
          'Four regular sides let everyone at a table of four choose one each. Hungry pairs can also split it as a generous meal for two people.',
        ],
      },
      {
        h: 'Choosing Sides for Boneless Chicken',
        p: [
          '[Spicy Rice](/sides-menu/spicy-rice/) and [Creamy Mash](/sides-menu/creamy-mash/) are filling sides for sharing. [Macho Peas](/sides-menu/macho-peas/) and broccoli keep the meal lighter and fresher for everyone.',
          'Pick one spice level for all the chicken when you place the order. You can order the platter at the counter, in the app or online for collection.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can the Butterfly and thighs have different spices?',
        a: 'Ask staff when ordering, as branches may allow different bastings. It is not guaranteed, so confirm the details before you pay.',
      },
      {
        q: 'Is the Boneless Platter good for kids?',
        a: 'The boneless chicken is easier for children to eat than chicken on the bone. Choose a mild spice such as Lemon and Herb for younger diners.',
      },
      {
        q: 'Does the Boneless Platter include drinks?',
        a: 'No, drinks are ordered separately on the menu data we hold. The All-in-Platter is the only platter we list with drinks included.',
      },
      {
        q: 'Is the Boneless Platter better than the Full Platter?',
        a: 'It costs £1.30 more, but every piece is boneless and easy to share. The Full Platter has slightly more chicken protein on our data.',
      },
    ],
  },

  'family-platter': {
    h1: "Nando's Family Platter Price and What You Get",
    keyword: "Nando's Family Platter",
    secondary: [],
    intro:
      "Big family dinners raise one question first, which is how much food to order. A Nando's Family Platter costs £59.95 at a standard branch outside London. It includes two whole chickens and five large sides for a big group. The chicken alone is 2,317 kcal, and our [Nando's price list](/) shows other platters.",
    sections: [
      {
        h: 'Family Platter Price',
        p: [
          'This price comes from a collection menu outside London that we checked in December 2026. Two whole chickens alone would cost £34.50 at £17.25 each.',
          'That leaves £25.45 for the five large sides in the bundle. Large side prices were not on the menu we checked, so exact savings are unclear.',
        ],
        table: {
          head: ['Platter', 'Price', 'Chicken kcal'],
          rows: [
            ['Family Platter', '£59.95', '2,317 kcal'],
            ['[Full Platter](/platters-menu/full-platter/)', '£29.95', '1,159 kcal'],
            ['[All-in-Platter](/platters-menu/all-in-platter/)', '£35.50', '1,157 kcal'],
          ],
        },
      },
      {
        h: 'What Comes in the Family Platter',
        p: [
          'Two whole chickens arrive cut into quarters, giving eight pieces in total. Five large sides are chosen from the sides menu when you place the order.',
          'Each chicken is basted in the spice level you choose at the counter. Drinks are not included, so add them separately for the whole group.',
        ],
      },
      {
        h: 'How Many People the Family Platter Feeds',
        p: [
          'Eight quarters suit a group of six to eight people with sides. Five large sides give plenty of choice for a mixed table.',
          'Two adults per whole chicken works well for hungrier groups. For smaller groups, the [Full Platter](/platters-menu/full-platter/) with one chicken may be enough. Add a few regular sides if your group has big appetites.',
        ],
      },
      {
        h: 'Family Platter Calories and Protein',
        p: [
          'The two chickens provide about 314.6g of protein in total. Split eight ways, each quarter lands near 290 kcal before any sides.',
          'Large sides can add a lot, so mix chips with lighter salads. Sugar free drinks help keep the group total lower as well. Our figure covers both chickens only, not the five large sides.',
        ],
      },
      {
        h: 'Allergens and Halal for Groups',
        p: [
          'The chicken has no major allergens listed, but the grills are shared across the kitchen. Each large side has its own allergens, so check every choice.',
          'Use our [allergen menu](/allergen-menu/) if anyone in your group has an allergy. Halal chicken is only served at some branches, so see our [halal guide](/is-nandos-halal/).',
        ],
      },
      {
        h: 'Ordering a Family Platter',
        p: [
          'You can order it at the counter, in the app or online for collection. Collection avoids delivery fees, which can add up on a large order.',
          'Choose milder spices if children are eating, and add hot sauce at the table. Plan the meal with our [nutrition calculator](/nutrition-calculator/) if anyone tracks calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can each chicken have a different spice?',
        a: 'With two whole chickens, you can often ask for a different spice on each. Confirm this with staff when you place the order at the counter.',
      },
      {
        q: 'Does the Family Platter include drinks?',
        a: 'No, our data lists two chickens and five large sides only. Drinks are added separately, or choose the All-in-Platter for a smaller group.',
      },
      {
        q: 'Is it enough for eight people?',
        a: 'Eight people get one quarter each plus a share of five large sides. Very hungry groups may want to add extra sides or wings.',
      },
      {
        q: 'Is the Family Platter good value?',
        a: 'Two Full Platters would cost £59.90, with four large sides instead of five. So the Family Platter adds one more large side for just 5p.',
      },
    ],
  },

  'xl-wing-platter': {
    h1: "Nando's XL Wing Platter Price and What You Get",
    keyword: "Nando's XL Wing Platter",
    secondary: [],
    intro:
      "Wing fans in a group often ask if a big platter beats separate orders. A Nando's XL Wing Platter costs £29.95 at a standard branch outside London. It brings 15 flame grilled wings with two large or four regular sides. The wings come to 1,178 kcal, and our [Nando's menu with prices](/) lists the rest.",
    sections: [
      {
        h: 'Wing Platter Price and Savings',
        p: [
          'This price comes from the collection menu we reviewed outside London in December 2026. Ten wings alone cost £13.00, and five more cost £7.75 on that same menu.',
          'Add four regular sides at £18.00, and the separate items would total £38.75. The platter saves about £8.80 compared with ordering everything separately.',
        ],
        table: {
          head: ['Platter', 'Price', 'Chicken kcal'],
          rows: [
            ['XL Wing Platter', '£29.95', '1,178 kcal'],
            ['[Full Platter](/platters-menu/full-platter/)', '£29.95', '1,159 kcal'],
            ['[Boneless Platter](/platters-menu/boneless-platter/)', '£31.25', '1,037 kcal'],
          ],
        },
      },
      {
        h: 'What Comes in the Wing Platter',
        p: [
          'You get 15 flame grilled chicken wings, all cooked on the bone to order. Two large sides or four regular sides come with the wings as standard.',
          'The wings are marinated for 24 hours before grilling to order. One spice level is usually chosen for all the wings on the platter.',
        ],
      },
      {
        h: 'Wing Platter Calories and Protein',
        p: [
          'Fifteen wings provide about 159.6g of protein based on our wing data. Fat comes to roughly 58.8g across all the wings together.',
          'Our calorie figure covers the wings only, so sides add more. Split three ways, each person gets five wings and about 393 kcal. Lighter sides help keep every single share under 600 kcal.',
        ],
      },
      {
        h: 'Allergens and Halal for the Wings',
        p: [
          'Plain wings list no major allergens, but the grills are shared. Milk, soya and gluten traces are possible, and sides carry their own allergens.',
          'Check each side on our [allergen menu](/allergen-menu/) before you order. Halal wings depend on the branch, so read our [halal guide](/is-nandos-halal/) first. Tell staff about any allergies before your platter is prepared.',
        ],
      },
      {
        h: 'How Many People the Wing Platter Feeds',
        p: [
          'Fifteen wings share well between three people, with five wings for each. Two very hungry adults can also split it as a generous main meal.',
          'Four regular sides let a small group mix and match different flavours. For bigger groups, add the [Wings Roulette](/peri-peri-chicken/wings-roulette/) for extra wings in mixed spices.',
        ],
      },
      {
        h: 'Sides That Suit a Wing Platter',
        p: [
          '[PERi-Salted Chips](/sides-menu/peri-salted-chips/) and [Garlic Bread](/sides-menu/garlic-bread/) are classic partners for wings. [Coleslaw](/sides-menu/coleslaw/) and [Corn on the Cob](/sides-menu/corn-on-the-cob/) cool things down after hot bastings.',
          'Pick the spice level for the wings when you order the platter. Order at the counter, through the app or online for collection. Each regular side costs £4.50 if you want to add more.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I mix spices on the XL Wing Platter?',
        a: 'Ask staff, as some branches may split the basting across the wings. The Wings Roulette is the guaranteed way to get mixed heat.',
      },
      {
        q: 'Does the wing platter include drinks?',
        a: 'No, drinks are added separately according to the menu data we hold. Only the All-in-Platter includes drinks in the price we list.',
      },
      {
        q: 'Is it better than the Full Platter?',
        a: 'Both cost £29.95, but this one has wings instead of a whole chicken. The wings carry a few more calories and slightly more protein.',
      },
      {
        q: 'Can I order the XL Wing Platter for delivery?',
        a: 'Check the delivery app for your branch to see whether the platter is listed. Collection through the app uses the standard menu price we quote.',
      },
    ],
  },
};
