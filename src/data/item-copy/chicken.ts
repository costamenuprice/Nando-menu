import type { ItemCopy } from './types';

export const CHICKEN_COPY: Record<string, ItemCopy> = {
  'half-chicken': {
    h1: "Nando's 1/2 Chicken Price and Calories",
    keyword: "Nando's half chicken",
    secondary: ['half chicken calories'],
    intro:
      "Ordering a Nando's half chicken is easier when you know the cost and calories first. It costs £9.75 at a standard branch outside London before any extras. You get one breast and one leg, which comes to 579 kcal on its own. You can compare it with our full [Nando's menu with prices](/).",
    sections: [
      {
        h: 'Half Chicken Price and Size Options',
        p: [
          'We checked the 1/2 Chicken price on the official collection menu in December 2026. London, airport and station branches often charge more than this standard price.',
          'Your local price shows in the app once you choose a restaurant. The table below compares all three chicken sizes from the same menu.',
        ],
        table: {
          head: ['Size', 'Price', 'Calories'],
          rows: [
            ['[1/4 Chicken](/peri-peri-chicken/quarter-chicken/)', '£6.75', '289 kcal'],
            ['1/2 Chicken', '£9.75', '579 kcal'],
            ['[Whole Chicken](/peri-peri-chicken/whole-chicken/)', '£17.25', '1,159 kcal'],
          ],
        },
      },
      {
        h: 'What Comes in a Half Chicken',
        p: [
          'Both pieces stay on the bone, so expect to use a knife or your hands. The chicken is marinated for 24 hours before it reaches the grill.',
          'It is then flame grilled to order and basted in your chosen spice. The leg stays juicier, while the breast gives you leaner white meat.',
        ],
      },
      {
        h: 'Half Chicken Calories and Macros',
        p: [
          'The half chicken calories cover about 29 percent of a 2,000 kcal adult day. Each portion gives you 78.7g of protein and less than 1g of carbs.',
          'Fat comes to 29.1g, with 1.4g of fibre and 1.7g of salt. Extra sauces poured on at the table will add a few more calories.',
        ],
      },
      {
        h: 'Allergens and Dietary Notes',
        p: [
          'Our allergen data lists no major allergens in the chicken recipe itself. Shared grills may still pass on traces of milk, soya or gluten.',
          'That suits many gluten free diners, but coeliacs should speak to staff first. Halal chicken is served only at selected UK branches, so check our [halal guide](/is-nandos-halal/).',
        ],
      },
      {
        h: 'Spice Levels You Can Choose',
        p: [
          'You can pick any of six spice levels when you order the chicken. Plain...ish has no added heat, while Lemon and Herb stays gentle and zesty.',
          'PERi-Tamer is mild, while Medium adds a steady kick for most people. Hot and Extra Hot suit diners who enjoy strong chilli heat. Our [spice levels guide](/nandos-spice-levels/) explains each basting in more detail.',
        ],
        list: ['Plain...ish', 'Lemon & Herb', 'PERi-Tamer', 'Medium', 'Hot', 'Extra Hot'],
      },
      {
        h: 'Sides That Go With the Half Chicken',
        p: [
          'Each regular side costs £4.50, and calories vary a lot between them. [Tenderstem® Broccoli](/sides-menu/long-stem-broccoli/) adds just 32 kcal for a lighter plate.',
          '[Spicy Rice](/sides-menu/spicy-rice/) adds 246 kcal and keeps the meal gluten free. [PERi-Salted Chips](/sides-menu/peri-salted-chips/) are the heaviest of the three at 498 kcal. Two sides turn the half chicken into a full and filling meal.',
        ],
      },
      {
        h: 'Half Chicken Value for Money',
        p: [
          'Two 1/4 Chickens cost £13.50 together, so the half saves you £3.75 overall. It works out at roughly 8g of protein for every pound spent.',
          'For one hungry adult, it is a more filling choice than a quarter. It also costs 75p less than the [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/), which sells for £10.50.',
        ],
      },
      {
        h: 'How to Order a Half Chicken',
        p: [
          "You can order through the Nando's app, the website or at your [nearest restaurant](/locations/). Delivery apps such as Deliveroo can set higher prices than collection orders.",
          'Choose your sides before checkout, because each one adds to the final bill. Then plan the full meal with our [nutrition calculator](/nutrition-calculator/) before you pay.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the half chicken come with sides?',
        a: 'No, sides and drinks are not included in the listed price. You can add as many regular sides as you like when ordering.',
      },
      {
        q: 'Is a half chicken enough for two people?',
        a: 'It works best as one main for one adult with a side or two. Two people can share the Whole Chicken or order a half each.',
      },
      {
        q: 'Can I order the half chicken as a takeaway?',
        a: 'Yes, you can order it for collection or delivery through the app. Our [takeaway guide](/nandos-takeaway-menu/) covers ordering tips and how delivery prices can differ.',
      },
      {
        q: 'Does the spice level change the price?',
        a: 'No, every basting from Plain...ish to Extra Hot costs the same. The heat changes the flavour of the chicken but not what you pay.',
      },
      {
        q: 'Is the half chicken a healthy choice?',
        a: 'It suits high protein diets, but the skin adds a fair amount of fat. Watch the salt if you add salted chips and extra table sauces.',
      },
    ],
  },

  'quarter-chicken': {
    h1: "Nando's 1/4 Chicken Price and Calories",
    keyword: "Nando's quarter chicken",
    secondary: ['quarter chicken calories'],
    intro:
      "Picking between breast and leg is the first choice with a Nando's quarter chicken. It costs £6.75 at a standard branch outside London, before sides or drinks. Our listed figure is 289 kcal, the lightest of the three chicken sizes. Every other dish sits on our [Nando's prices](/) page for quick comparison.",
    sections: [
      {
        h: 'Quarter Chicken Price and Nearby Options',
        p: [
          'This price comes from the official collection menu we reviewed in December 2026. Expect a higher figure at London, airport and station restaurants.',
          'The table compares the 1/4 Chicken with two other light mains on this menu. Your exact local price appears in the app once you pick a branch.',
        ],
        table: {
          head: ['Dish', 'Price', 'Calories'],
          rows: [
            ['1/4 Chicken', '£6.75', '289 kcal'],
            ['[3 Chicken Wings](/peri-peri-chicken/3-chicken-wings/)', '£5.95', '236 kcal'],
            ['[Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/)', '£10.50', '332 kcal'],
          ],
        },
      },
      {
        h: 'Breast or Leg Quarter',
        p: [
          'The menu lists one price whichever cut you choose for your quarter. A breast quarter gives you lean white meat that suits lighter eaters.',
          'A leg quarter is darker and juicier, with the thigh and drumstick together. Both cuts arrive on the bone, so a knife makes eating them easier.',
        ],
      },
      {
        h: 'Quarter Chicken Calories and Protein',
        p: [
          'The quarter chicken calories come to about 14 percent of a 2,000 kcal day. You still get 39.3g of protein, with barely any carbs at 0.3g.',
          'Fat sits at 14.5g, and salt stays low at 0.9g per portion. These numbers cover the chicken alone, without any sides or extra table sauces.',
        ],
      },
      {
        h: 'Allergens and Halal Notes',
        p: [
          'No major allergens appear in the chicken recipe on our allergen data. Milk, soya and gluten traces can still come from shared grills and tongs.',
          'Coeliac diners should ask staff how the chicken is handled at their branch. For halal chicken, read our [halal guide](/is-nandos-halal/) to see which branches serve it.',
        ],
      },
      {
        h: 'How the Quarter Chicken Is Cooked',
        p: [
          'Each quarter is marinated for a full 24 hours, then flame grilled when you order. Your chosen basting is brushed on during cooking for an even coat.',
          'Heat runs from Plain...ish up to Extra Hot on the PERi-ometer scale. See our [spice levels guide](/nandos-spice-levels/) if you are unsure where to start.',
        ],
      },
      {
        h: 'Sides for a Quarter Chicken',
        p: [
          'A quarter is a small main, so most diners add one or two sides. Each regular side costs £4.50 at the branch we checked.',
          '[Macho Peas](/sides-menu/macho-peas/) add 155 kcal, while [Creamy Mash](/sides-menu/creamy-mash/) adds 308 kcal to the plate. [Corn on the Cob](/sides-menu/corn-on-the-cob/) is lighter still at 142 kcal per portion.',
        ],
      },
      {
        h: 'When a Quarter Chicken Makes Sense',
        p: [
          'It suits a light lunch or a smaller appetite wanting chicken on the bone. Stepping up to the [1/2 Chicken](/peri-peri-chicken/half-chicken/) costs £3.00 more and doubles the meat.',
          'Two quarters cost more than one half, so choose the half when sharing. You can order it through the app or at your [nearest branch](/locations/).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a quarter chicken enough for one adult?',
        a: 'It works for a light meal, especially with two regular sides added. Hungrier diners may find the half chicken far more filling.',
      },
      {
        q: 'How many calories does it have with chips?',
        a: 'Adding a regular portion of PERi-Salted Chips brings the plate to 787 kcal. Swapping the chips for Macho Peas keeps the total near 444 kcal.',
      },
      {
        q: 'Can children order a quarter chicken?',
        a: 'Yes, but the [Nandinos menu](/kids-menu/) offers child sized mains at £6.95 each. Those portions are planned for under 10s, so check them first.',
      },
      {
        q: 'Which spice level suits a first visit?',
        a: 'Lemon and Herb or Medium are safe picks for most first timers. You can try hotter sauces from the table bottles without changing your order.',
      },
    ],
  },

  'whole-chicken': {
    h1: "Nando's Whole Chicken Price and Calories",
    keyword: "Nando's whole chicken",
    secondary: ['whole chicken calories'],
    intro:
      "Feeding a family or a group means working out how far one bird will stretch. A Nando's whole chicken costs £17.25 at a standard branch outside London. It arrives cut into quarters and totals 1,159 kcal before any sides. Our [Nando's menu UK](/) page lists every other dish for comparison.",
    sections: [
      {
        h: 'Whole Chicken Price and Size Comparison',
        p: [
          'We confirmed this price on the official collection menu during December 2026. Branches in London and at travel hubs usually charge a little more than this.',
          'The table sets this full bird against the smaller sizes on the same menu. Your own local price appears in the app after you choose a restaurant.',
        ],
        table: {
          head: ['Size', 'Price', 'Calories'],
          rows: [
            ['Whole Chicken', '£17.25', '1,159 kcal'],
            ['[1/2 Chicken](/peri-peri-chicken/half-chicken/)', '£9.75', '579 kcal'],
            ['[1/4 Chicken](/peri-peri-chicken/quarter-chicken/)', '£6.75', '289 kcal'],
          ],
        },
      },
      {
        h: 'How Many People a Whole Chicken Feeds',
        p: [
          'Cut into four quarters, it shares neatly between two to four people. Two hungry adults can split it as two generous halves with sides.',
          'A table of four gets one quarter each, so add plenty of sides. Each person then gets either a breast or a leg piece on the bone.',
        ],
      },
      {
        h: 'Whole Chicken Calories and Nutrition',
        p: [
          'The whole chicken calories cover more than half of one adult daily reference intake. Split four ways, each quarter lands at roughly 290 kcal per person.',
          'The full bird holds 157.3g of protein and 58.1g of fat in total. Carbs stay close to zero at 1.1g, with 3.4g of salt overall.',
        ],
      },
      {
        h: 'Allergens and Dietary Information',
        p: [
          'The chicken recipe lists no major allergens on our allergen data. Shared grills mean milk, soya or gluten traces are still possible in any order.',
          'Tell staff about any allergy in your group before the order is placed. Halal chicken is only served at selected branches, so check our [halal guide](/is-nandos-halal/) first.',
        ],
      },
      {
        h: 'Choosing a Spice Level for Sharing',
        p: [
          'The full bird is usually basted in one single spice level from start to finish. Groups with mixed tastes often pick Lemon and Herb or Medium.',
          'Fans of strong heat can add Hot or Extra Hot sauce at the table. Our [spice levels guide](/nandos-spice-levels/) compares all six levels side by side.',
        ],
      },
      {
        h: 'Sides to Order With a Whole Chicken',
        p: [
          'Sides are not included, so plan two or three for the whole table. [PERi-Salted Chips](/sides-menu/peri-salted-chips/) and [Garlic Bread](/sides-menu/garlic-bread/) are filling choices that share easily between several people.',
          'For balance, add [Rainbow Slaw](/sides-menu/rainbow-slaw/) or a portion of Tenderstem broccoli. Our [platters menu](/platters-menu/) also lists bundles built around a full bird with large sides.',
        ],
      },
      {
        h: 'Whole Chicken Cost per Person',
        p: [
          'Shared between four people, the chicken costs about £4.31 each before sides. Add one regular side each at £4.50, and every person pays roughly £8.81.',
          'That beats ordering four separate quarters, which would cost £27.00 in total before sides. Two hungry people splitting it pay about £8.63 each for half a bird.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a whole chicken cheaper than two halves?',
        a: 'Yes, two halves cost £19.50 together on the menu we checked. Buying the full bird saves you £2.25 for the same amount of meat.',
      },
      {
        q: 'Can I get two spice levels on one whole chicken?',
        a: 'Some branches may split the basting if you ask when ordering. It is not guaranteed, so confirm with staff before you pay.',
      },
      {
        q: 'Does the whole chicken come with sides?',
        a: 'No, the listed price is for the chicken on its own. Platter bundles with sides are shown separately on the platters page.',
      },
      {
        q: 'How is the whole chicken served?',
        a: 'It arrives already cut into four quarters, ready to share at the table. You still need a knife, as every piece stays on the bone.',
      },
      {
        q: 'Can I order a whole chicken for delivery?',
        a: 'Yes, branches that deliver normally list it on their delivery menu. Delivery prices can be higher, so compare them with collection first.',
      },
    ],
  },

  'chicken-butterfly': {
    h1: "Nando's Chicken Butterfly Price and Calories",
    keyword: "Nando's Chicken Butterfly",
    secondary: ['Chicken Butterfly calories'],
    intro:
      "Lean eaters often want a low calorie chicken main without giving up protein. A Nando's Chicken Butterfly costs £10.50 at a standard branch outside London. It is two chicken breasts joined together, coming to 332 kcal on its own. Compare it with every dish on our [Nando's menu and prices](/) page.",
    sections: [
      {
        h: 'Butterfly Price Against Other Chicken Mains',
        p: [
          'We took this price from the official collection menu back in December 2026. City centre and travel branches can charge more, so check the app first.',
          'The table shows how the Butterfly sits against two other chicken mains on price. It also shows how much the calories change between the three dishes.',
        ],
        table: {
          head: ['Dish', 'Price', 'Calories'],
          rows: [
            ['Chicken Butterfly', '£10.50', '332 kcal'],
            ['[1/2 Chicken](/peri-peri-chicken/half-chicken/)', '£9.75', '579 kcal'],
            ['[4 Boneless Chicken Thighs](/peri-peri-chicken/4-boneless-chicken-thighs/)', '£10.50', '706 kcal'],
          ],
        },
      },
      {
        h: 'What You Get on the Plate',
        p: [
          'Two breasts are opened out and joined, so the portion looks wide and flat. There are no bones to work around, which makes it quick to eat.',
          'Being all breast meat, it carries far less fat than thighs or legs. Each one is marinated for 24 hours and flame grilled when you order.',
        ],
      },
      {
        h: 'Chicken Butterfly Calories and Macros',
        p: [
          'The Chicken Butterfly calories make up about 17 percent of a 2,000 kcal day. It delivers 59.3g of protein with just 10.1g of fat.',
          'Carbs sit at only 0.2g, so it fits most low carb eating plans. Salt is a modest 1.3g before you add any sides or extra table sauce.',
        ],
      },
      {
        h: 'Protein Value for the Price',
        p: [
          'You get roughly 5.6g of protein for every pound spent on this dish. The 1/2 Chicken gives more protein per pound, but also far more fat.',
          'Thighs at the same price carry more protein, though they are fattier too. Choose the Butterfly when keeping fat low matters more than total protein.',
        ],
      },
      {
        h: 'Allergens and Dietary Notes for the Butterfly',
        p: [
          'Our allergen data shows no major allergens in the breasts themselves. Shared grills can still add traces of milk, soya or gluten to any order.',
          'It often suits gluten free diners, but coeliacs should check with staff first. Halal status depends on the branch, so see our [halal guide](/is-nandos-halal/) before ordering.',
        ],
      },
      {
        h: 'Best Sides for a Lean Meal',
        p: [
          'Light sides keep the whole plate lean while still making the meal feel filling. [Tenderstem® Broccoli](/sides-menu/long-stem-broccoli/) adds 32 kcal, and [Rainbow Slaw](/sides-menu/rainbow-slaw/) adds 132 kcal.',
          'Together they bring the full plate to around 496 kcal in total. Each regular side costs £4.50, so two sides add £9.00 to the bill.',
        ],
      },
      {
        h: 'Spice Levels and Ordering',
        p: [
          'Pick any basting from Plain...ish to Extra Hot at no extra cost. Lemon and Herb is a gentle start, while Hot suits regular chilli eaters.',
          'Order in the restaurant, on the app or through the website for collection. Plan the full meal first with our [nutrition calculator](/nutrition-calculator/) if you track calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is it the leanest chicken dish on the menu?',
        a: 'Among our listed chicken mains, it has the lowest fat per portion. Three wings come close, but they give you far less protein.',
      },
      {
        q: 'Can I get it in a burger?',
        a: 'Yes, the [Butterfly Burger](/burgers-pittas-wraps/butterfly-burger/) puts breast fillets in a Portuguese roll. It costs £13.25 and comes to 651 kcal with its toppings.',
      },
      {
        q: 'Does it come with sides?',
        a: 'No, the listed price is for the chicken served on its own. Sides cost extra and are chosen when you place the order.',
      },
      {
        q: 'Is it enough for two people?',
        a: 'It is a single portion meant for one adult diner. For sharing, the [Whole Chicken](/peri-peri-chicken/whole-chicken/) is a far better fit.',
      },
    ],
  },

  '4-boneless-chicken-thighs': {
    h1: "Nando's 4 Boneless Chicken Thighs Price and Calories",
    keyword: "Nando's boneless chicken thighs",
    secondary: [],
    intro:
      "Diners who want plenty of juicy meat often ask what Nando's boneless chicken thighs cost. Four thighs come to £10.50 at a standard branch outside London. The portion holds 706 kcal and over 85g of protein, with no bones. Our [Nando's price list](/) shows how it compares with every other dish.",
    sections: [
      {
        h: 'Thighs Price on the Menu',
        p: [
          'We checked the 4 Boneless Chicken Thighs price on the official collection menu. That check took place in December 2026 at a branch outside London.',
          'Prices in London and travel locations tend to run a little higher. The table compares the thighs with two chicken mains at a similar price.',
        ],
        table: {
          head: ['Dish', 'Price', 'Calories'],
          rows: [
            ['4 Boneless Chicken Thighs', '£10.50', '706 kcal'],
            ['[Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/)', '£10.50', '332 kcal'],
            ['[1/2 Chicken](/peri-peri-chicken/half-chicken/)', '£9.75', '579 kcal'],
          ],
        },
      },
      {
        h: 'What Makes Thighs Different',
        p: [
          'Thigh meat is darker and juicier than breast, so it stays moist on the grill. These thighs are skinless and boneless, so there is nothing to cut around.',
          'They are marinated for 24 hours before being flame grilled to order. The extra fat gives a richer taste than the leaner breast cuts.',
        ],
      },
      {
        h: 'Calories and Protein in Four Thighs',
        p: [
          'Four thighs supply 85.5g of protein, which is more than the half chicken gives. Fat comes to 37.2g, so this is richer than breast based dishes.',
          'Carbs are only 0.3g, with 1.4g of fibre and 2.1g of salt. The whole portion covers about 35 percent of a 2,000 kcal day.',
        ],
      },
      {
        h: 'Allergens and Halal Check',
        p: [
          'The thighs contain no major allergens according to the allergen data we hold. Traces of milk, soya and gluten are possible because the grills are shared between dishes.',
          'Anyone with a severe allergy should speak to staff before placing an order. Our [halal guide](/is-nandos-halal/) explains which UK branches serve halal chicken.',
        ],
      },
      {
        h: 'Sides That Suit Juicy Thighs',
        p: [
          'Rich thigh meat pairs nicely with fresh or lighter choices from the sides menu. [Rainbow Slaw](/sides-menu/rainbow-slaw/) adds 132 kcal and a crunchy contrast to the meat.',
          '[Spicy Rice](/sides-menu/spicy-rice/) adds 246 kcal if you want something more filling with them. Every regular side costs £4.50 at the branch outside London we checked.',
        ],
      },
      {
        h: 'Spice and Ordering Tips for Thighs',
        p: [
          'Thigh meat takes on basting well, so stronger spice levels suit it nicely. Pick from six levels on the PERi-ometer at no extra charge.',
          'Order in the restaurant, through the app or online for collection. Delivery apps may charge more than the restaurant menu shows for this dish. Our [nutrition calculator](/nutrition-calculator/) can total the full meal before you order.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I order fewer than four thighs?',
        a: 'The menu we checked lists four thighs as the standard portion here. Single extra chicken cuts appear on our [dips and extras](/sauces/) page.',
      },
      {
        q: 'Are thighs healthier than chicken breast?',
        a: 'Breast is leaner, while thighs carry more fat and a little more protein. The [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/) has roughly a quarter of the fat.',
      },
      {
        q: 'How many calories are there with chips?',
        a: 'With a regular portion of PERi-Salted Chips, the meal reaches 1,204 kcal. That is well over half of a 2,000 kcal daily reference intake.',
      },
      {
        q: 'Are the thighs spicy?',
        a: 'Only if you choose a hot basting when you place the order. Plain...ish keeps them mild, with just the marinade flavour coming through.',
      },
      {
        q: 'Can I get chicken thighs in a burger?',
        a: 'Yes, the [Sunset Burger](/burgers-pittas-wraps/sunset-burger/) uses two boneless thighs with melted cheddar. It costs £10.50 and comes to 723 kcal in total.',
      },
    ],
  },

  '3-chicken-wings': {
    h1: "Nando's 3 Chicken Wings Price and Calories",
    keyword: "Nando's 3 Chicken Wings",
    secondary: [],
    intro:
      "Small appetites often want a cheap chicken bite rather than a full plate of food. Nando's 3 Chicken Wings cost £5.95 at a standard branch outside London. The three wings come to 236 kcal, the lightest chicken choice we list. Check the rest of our [Nando's UK menu prices](/) before deciding what to add.",
    sections: [
      {
        h: 'Wing Prices by Portion Size',
        p: [
          'We read this price from the official collection menu during our December 2026 check. Larger portions bring the cost per wing down, as the table below shows.',
          'Three wings work out at about £1.98 each, against £1.30 each for ten. London and travel branches can charge more, so confirm the local price in the app.',
        ],
        table: {
          head: ['Portion', 'Price', 'Calories'],
          rows: [
            ['3 Chicken Wings', '£5.95', '236 kcal'],
            ['[5 Chicken Wings](/peri-peri-chicken/5-chicken-wings/)', '£7.75', '393 kcal'],
            ['[10 Chicken Wings](/peri-peri-chicken/10-chicken-wings/)', '£13.00', '786 kcal'],
          ],
        },
      },
      {
        h: 'What Three Wings Look Like on the Plate',
        p: [
          'Each wing is cooked on the bone and flame grilled until the edges char nicely. Like the other chicken, the wings sit in a marinade for 24 hours.',
          'Three wings make a handy starter, a light snack or an extra. Most people eat them by hand, so grab a few napkins for the table.',
        ],
      },
      {
        h: 'Calories and Protein in Three Wings',
        p: [
          'Three wings give you 31.9g of protein for a modest calorie cost. That is around 12 percent of a 2,000 kcal adult reference intake.',
          'Fat comes to 11.8g, while carbs stay almost at zero with just 0.2g. Salt is 1.4g, which rises quickly if you add salted chips or extra sauce.',
        ],
      },
      {
        h: 'Allergens and Halal Information for Wings',
        p: [
          'Our allergen data lists no major allergens in plain basted chicken wings. Milk, soya and gluten traces may still appear because the grills are shared.',
          'People with coeliac disease should ask staff how the wings are prepared on site. Halal wings are only available at certain branches, which our [halal guide](/is-nandos-halal/) explains.',
        ],
      },
      {
        h: 'Spice Choices for Small Wings',
        p: [
          'Wings are small, so each bite carries a lot of basting compared with bigger cuts. If you are new to the PERi-ometer, start with Lemon and Herb or Medium.',
          'To try several heats at once, the [Wings Roulette](/peri-peri-chicken/wings-roulette/) mixes ten wings across the range. Our [spice levels guide](/nandos-spice-levels/) explains how hot each basting gets.',
        ],
      },
      {
        h: 'Adding Three Wings to Your Order',
        p: [
          'Three wings can sit alongside a burger or a bowl as a tasty extra. Two people can also share them while waiting for their mains to arrive.',
          'Order them in the restaurant, through the app or on the website for collection. Our [nutrition calculator](/nutrition-calculator/) shows how much they add to your meal total.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are three wings enough for a meal?',
        a: 'For most adults, three wings work better as a starter or a snack. Add two sides or step up to five wings for a fuller meal.',
      },
      {
        q: 'How many calories are in one wing?',
        a: 'Each plain wing works out at roughly 79 kcal, based on our listed figures. Extra sauce or creamy dips will push that number a little higher.',
      },
      {
        q: 'Do these wings come with sides?',
        a: 'No, the listed price covers the three wings and nothing else on the plate. Sides and drinks are chosen and paid for separately when you order.',
      },
    ],
  },

  '5-chicken-wings': {
    h1: "Nando's 5 Chicken Wings Price and Calories",
    keyword: "Nando's 5 Chicken Wings",
    secondary: [],
    intro:
      "Five wings sit between a snack and a full main, which makes portion choice tricky. Nando's 5 Chicken Wings cost £7.75 at a standard branch outside London. The portion comes to 393 kcal and works well with one or two sides. Browse the [full Nando's menu](/) to compare other mains at a similar price.",
    sections: [
      {
        h: 'Five Wing Price and Value',
        p: [
          'This price matches the official collection menu we checked in December 2026. Five wings cost about £1.55 each, which is cheaper per wing than three.',
          'Ten wings drop that to around £1.30 each if you are happy to share. Travel and London branches may list a higher price, so check your local menu.',
        ],
        table: {
          head: ['Portion', 'Price', 'Calories'],
          rows: [
            ['[3 Chicken Wings](/peri-peri-chicken/3-chicken-wings/)', '£5.95', '236 kcal'],
            ['5 Chicken Wings', '£7.75', '393 kcal'],
            ['[10 Chicken Wings](/peri-peri-chicken/10-chicken-wings/)', '£13.00', '786 kcal'],
          ],
        },
      },
      {
        h: 'Five Wings as a Main Meal',
        p: [
          'Five wings make a lighter main than the half chicken but more than a snack. Adding one regular side turns the portion into a filling plate for one adult.',
          'The wings are flame grilled on the bone after a 24 hour marinade. Expect sticky fingers, as most people eat wings by hand rather than with cutlery.',
        ],
      },
      {
        h: 'Calories and Macros for Five Wings',
        p: [
          'Five wings deliver 53.2g of protein, which suits a high protein meal plan. Fat sits at 19.6g, and carbs are just 0.4g across the whole portion.',
          'Salt reaches 2.3g, so watch salty sides if you are cutting back. The portion covers about 20 percent of a 2,000 kcal adult day.',
        ],
      },
      {
        h: 'Allergen and Halal Notes for Five Wings',
        p: [
          'The plain wing recipe has no major allergens listed in our allergen data. Traces of milk, soya and gluten can come from shared grills and kitchen tools.',
          'Always mention a serious allergy to staff before you order any food or drinks. Our [halal guide](/is-nandos-halal/) covers which branches serve halal chicken wings.',
        ],
      },
      {
        h: 'Sides to Pair With Five Wings',
        p: [
          'Each regular side costs £4.50 and lets you build the plate exactly your way. [Spicy Rice](/sides-menu/spicy-rice/) adds 246 kcal and soaks up the extra basting nicely.',
          '[Corn on the Cob](/sides-menu/corn-on-the-cob/) adds 142 kcal and keeps the whole meal fairly light. With chips instead, the plate climbs to 891 kcal in total.',
        ],
      },
      {
        h: 'Spice and Ordering Tips for Five Wings',
        p: [
          'All six spice levels cost the same, from Plain...ish to Extra Hot. Medium is a balanced middle choice if you want flavour with gentle heat.',
          'You can order them in branch, on the app or through the website for collection. Read our [spice levels guide](/nandos-spice-levels/) before trying the hottest bastings.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are five wings enough for one person?',
        a: 'Five wings with a side make a reasonable meal for most adults. Very hungry diners might prefer ten wings or the half chicken instead.',
      },
      {
        q: 'Can two people share five wings?',
        a: 'Two people can share them as a starter before their main dishes arrive. For sharing as a main, ten wings give better value per piece.',
      },
      {
        q: 'Can I mix spice levels on five wings?',
        a: 'Ask staff when ordering, as some branches may be able to split the basting. For guaranteed variety, the Wings Roulette mixes spices by design.',
      },
      {
        q: 'How many calories are in five wings with rice?',
        a: 'Five wings with a regular Spicy Rice come to 639 kcal in total. Swap the rice for Corn on the Cob to bring it down to 535 kcal.',
      },
    ],
  },

  '10-chicken-wings': {
    h1: "Nando's 10 Chicken Wings Price and Calories",
    keyword: "Nando's 10 Chicken Wings",
    secondary: [],
    intro:
      "Groups and big eaters often ask whether ten wings are worth the money. Nando's 10 Chicken Wings cost £13.00 at a standard branch outside London. The full portion comes to 786 kcal, with more than 100g of protein. Our [Nando's menu with prices](/) page lists every other sharing option too.",
    sections: [
      {
        h: 'Ten Wing Price Compared With Smaller Portions',
        p: [
          'This price was taken from the official collection menu during December 2026. Ten wings cost about £1.30 each, the lowest per wing of any plain portion.',
          'Buying two portions of five would cost £15.50, so ten wings save £2.50. Prices at London and travel branches can be higher than this figure.',
        ],
        table: {
          head: ['Portion', 'Price', 'Calories'],
          rows: [
            ['10 Chicken Wings', '£13.00', '786 kcal'],
            ['[5 Chicken Wings](/peri-peri-chicken/5-chicken-wings/)', '£7.75', '393 kcal'],
            ['[3 Chicken Wings](/peri-peri-chicken/3-chicken-wings/)', '£5.95', '236 kcal'],
          ],
        },
      },
      {
        h: 'Sharing Ten Wings',
        p: [
          'Ten wings split neatly between two people as a main with a few sides. A group of four can share them as a starter before larger dishes arrive.',
          'Every wing is flame grilled on the bone after marinating for 24 hours. Order extra napkins, because ten wings get messy fast at a busy table.',
        ],
      },
      {
        h: 'Calories and Protein in Ten Wings',
        p: [
          'Ten wings provide 106.4g of protein, which is plenty for two people sharing. Fat comes to 39.2g, while carbs stay below 1g across the portion.',
          'Salt adds up to 4.6g, so splitting the plate keeps each share moderate. Each person sharing equally takes in around 393 kcal from the wings alone.',
        ],
      },
      {
        h: 'Allergens and Halal for Ten Wings',
        p: [
          'Our allergen data shows no major allergens in plain wings without extra sauce. Shared grills mean milk, soya and gluten traces cannot be fully ruled out.',
          'Check with the team if anyone in your group has a serious allergy. Halal wings depend on the branch, and our [halal guide](/is-nandos-halal/) shows where to look.',
        ],
      },
      {
        h: 'Choosing a Spice for Ten Wings',
        p: [
          'Ten wings are usually basted in the one spice level you choose at the till. Groups with mixed tastes often go for Lemon and Herb or Medium.',
          'If your group wants variety, the [Wings Roulette](/peri-peri-chicken/wings-roulette/) costs the same and mixes heats. Sauce bottles on the table let everyone add more heat to taste.',
        ],
      },
      {
        h: 'Sides for a Ten Wing Order',
        p: [
          'Plan at least two sides when ten wings are the main dish for two people. [PERi-Salted Chips](/sides-menu/peri-salted-chips/) and [Garlic Bread](/sides-menu/garlic-bread/) are hearty picks for sharing.',
          '[Rainbow Slaw](/sides-menu/rainbow-slaw/) adds 132 kcal and a fresh crunch next to the sticky wings. Every regular side costs £4.50 at the branch outside London we used.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are ten wings enough for two people?',
        a: 'Yes, with two or three sides they make a fair main for two adults. Hungry pairs may want to add a starter or an extra side as well.',
      },
      {
        q: 'Are the wings spicy by default?',
        a: 'No, you choose the spice when you order, starting from Plain...ish upward. Plain...ish adds no extra heat beyond the flavour of the marinade itself.',
      },
      {
        q: 'Can I order ten wings for delivery?',
        a: 'Yes, they normally appear on the delivery menu wherever your branch delivers. Delivery apps can charge more, so compare against the collection price.',
      },
      {
        q: 'How many calories do ten wings and chips have?',
        a: 'Ten wings with one regular portion of PERi-Salted Chips reach 1,284 kcal. Shared between two people, that is about 642 kcal each.',
      },
    ],
  },

  'wings-roulette': {
    h1: "Nando's Wings Roulette Price and Calories",
    keyword: "Nando's Wings Roulette",
    secondary: [],
    intro:
      "Choosing one spice level is hard when your table likes very different amounts of heat. A Nando's Wings Roulette costs £13.00 at a standard branch outside London. It brings ten wings in a mix of spice levels, totalling 893 kcal. Compare it with other sharing dishes on our [Nando's prices](/) page.",
    sections: [
      {
        h: 'Wings Roulette Price and Value',
        p: [
          'We checked the Wings Roulette (10 Wings) price on the collection menu in December. It costs exactly the same as ten plain wings, so the mixed spice adds nothing.',
          'Each wing works out at about £1.30 before any sides or drinks. London and station branches may list higher prices, so check the app first.',
        ],
        table: {
          head: ['Dish', 'Price', 'Calories'],
          rows: [
            ['Wings Roulette', '£13.00', '893 kcal'],
            ['[10 Chicken Wings](/peri-peri-chicken/10-chicken-wings/)', '£13.00', '786 kcal'],
            ['[5 Chicken Wings](/peri-peri-chicken/5-chicken-wings/)', '£7.75', '393 kcal'],
          ],
        },
      },
      {
        h: 'How the Spice Mix Works',
        p: [
          'The ten wings come in a spread of spice levels rather than just one. The range runs from Lemon and Herb at the mild end up to Extra Hot.',
          'That makes it a fun pick for groups who want to test their heat limits. You cannot choose a single basting here, as the mix is already set.',
        ],
      },
      {
        h: 'Wings Roulette Calories and Protein',
        p: [
          'The whole portion supplies 106.6g of protein and 42.2g of fat in total. That is 107 kcal more than ten plain wings on our nutrition data.',
          'Carbs reach 1.7g, and salt comes to 5.3g across all ten of the wings. Split between two people, each share lands at roughly 447 kcal.',
        ],
      },
      {
        h: 'Allergens and Halal Notes for Roulette',
        p: [
          'No major allergens are listed for these wings in our allergen data. Shared grills can still pass on traces of milk, soya or gluten.',
          'Mention any allergy before ordering so staff can advise on the mixed bastings. Halal chicken depends on the branch, so read our [halal guide](/is-nandos-halal/) before visiting.',
        ],
      },
      {
        h: 'Who the Wings Roulette Suits',
        p: [
          'It works well for two to four people sharing as a starter or main. Chilli fans can compare levels side by side without ordering several portions.',
          'Anyone who dislikes heat should skip it, since some wings will be Extra Hot. Plain [10 Chicken Wings](/peri-peri-chicken/10-chicken-wings/) let you choose one milder spice instead.',
        ],
      },
      {
        h: 'Sides and Drinks to Cool the Heat',
        p: [
          'Creamy sides help balance the hotter wings in the mix for most diners. [Creamy Mash](/sides-menu/creamy-mash/) adds 308 kcal and softens the spice between bites.',
          '[Coleslaw](/sides-menu/coleslaw/) adds 233 kcal and brings a cool, creamy crunch to the whole table. Each regular side costs £4.50, and drinks are ordered separately from the food.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How hot is the Wings Roulette?',
        a: 'It includes some Extra Hot wings, so expect real heat in a few bites. Keep a drink and a creamy side nearby if you are sensitive to chilli.',
      },
      {
        q: 'Is it good for one person?',
        a: 'One hungry adult can finish ten wings, but it suits sharing much better. Splitting it also lets each person try the full spice range.',
      },
      {
        q: 'Is it cheaper than two separate spice portions?',
        a: 'Yes, two portions of five wings would cost £15.50 together on our menu. The Roulette saves you £2.50 and still gives a mix of heats.',
      },
      {
        q: 'Can I order the Wings Roulette for delivery?',
        a: 'It depends on your branch, so search for it in the delivery app. If it is missing, ten plain wings are the closest alternative.',
      },
    ],
  },

  '3-extra-saucy-wings': {
    h1: "Nando's 3 Extra Saucy Wings Price and Calories",
    keyword: "Nando's Extra Saucy Wings",
    secondary: [],
    intro:
      "Wing fans who like a thick glaze often ask how the saucy version differs. Nando's Extra Saucy Wings are listed at £5.75 for three in our menu data. This size was missing from the menu we checked, so confirm it locally. Three saucy wings come to 333 kcal, and our [Nando's menu UK](/) lists the rest.",
    sections: [
      {
        h: 'Price for Three Extra Saucy Wings',
        p: [
          'The 3 Extra Saucy Wings price comes from earlier menu data, not our December check. The branch menu we reviewed only showed the larger saucy portions.',
          'Some branches may still sell the three wing size, so check your local app. The table shows the listed prices for all three saucy portion sizes.',
        ],
        table: {
          head: ['Portion', 'Price', 'Calories'],
          rows: [
            ['3 Extra Saucy Wings', '£5.75', '333 kcal'],
            ['[5 Extra Saucy Wings](/peri-peri-chicken/5-extra-saucy-wings/)', '£8.25', '513 kcal'],
            ['[10 Extra Saucy Wings](/peri-peri-chicken/10-extra-saucy-wings/)', '£13.50', '958 kcal'],
          ],
        },
      },
      {
        h: 'What Makes These Wings Extra Saucy',
        p: [
          'These wings are flame grilled first, then coated in a rich extra PERi-PERi sauce. The thicker coating adds more flavour than the light basting on plain wings.',
          'Expect messy fingers, as the glaze clings to every part of each wing. Three pieces suit a starter or an extra alongside a burger or bowl.',
        ],
      },
      {
        h: 'Calories and Macros for Three Saucy Wings',
        p: [
          'The sauce lifts the calories well above the three plain wings at 236 kcal. Three saucy wings carry 32.5g of protein and 19.2g of fat.',
          'Carbs reach 7.2g, compared with almost none on the plain basted wings. Salt comes to 2.4g, which is high for such a small portion of food.',
        ],
      },
      {
        h: 'Allergens in the Extra Saucy Sauce',
        p: [
          'Unlike plain wings, these contain eggs, milk and mustard according to our allergen data. Gluten and soya traces may also be present because the grills are shared.',
          'That rules them out for anyone with an egg, milk or mustard allergy. Read our [allergen menu](/allergen-menu/) and speak to staff before you place your order.',
        ],
      },
      {
        h: 'Saucy or Plain Wings',
        p: [
          'Plain [3 Chicken Wings](/peri-peri-chicken/3-chicken-wings/) are lighter and free from listed major allergens. The saucy version suits diners who want a bolder, stickier coating on every bite.',
          'Halal status depends on the branch, so check our [halal guide](/is-nandos-halal/) for either type. Both options make a quick add on next to a main dish.',
        ],
      },
      {
        h: 'Ordering Three Saucy Wings',
        p: [
          'Order them in the restaurant, through the app or online if your branch lists them. If three are not offered, five saucy wings are the next size up at £8.25.',
          'Delivery menus can differ from the restaurant, so check both before you choose. Use our [nutrition calculator](/nutrition-calculator/) to see how they change your meal total.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are extra saucy wings spicy?',
        a: 'Yes, the coating is a PERi-PERi sauce, so expect at least some warmth. Our data shows a spice choice too, so ask how hot your branch makes them.',
      },
      {
        q: 'Do extra saucy wings cost more than plain wings?',
        a: 'At five and ten wings, the saucy versions cost 50p more than plain portions. The three wing listing of £5.75 still needs checking against a current menu.',
      },
      {
        q: 'Are extra saucy wings gluten free?',
        a: 'Gluten is not a listed ingredient, but traces are possible from shared grills. Coeliacs should take advice from staff at the branch before ordering them.',
      },
      {
        q: 'How many calories does each saucy wing have?',
        a: 'Each saucy wing works out at about 111 kcal on our listed figures. That is roughly 32 kcal more than a plain basted wing.',
      },
    ],
  },

  '5-extra-saucy-wings': {
    h1: "Nando's 5 Extra Saucy Wings Price and Calories",
    keyword: "Nando's 5 Extra Saucy Wings",
    secondary: [],
    intro:
      "Five saucy wings make a bigger snack or a light main for one hungry person. Nando's 5 Extra Saucy Wings cost £8.25 at a standard branch outside London. The portion comes to 513 kcal, thanks to its rich sauce coating. See how it compares with other dishes on our [Nando's price list](/) page.",
    sections: [
      {
        h: 'Five Saucy Wing Price',
        p: [
          'Our team confirmed this price on the official collection menu in December 2026. Five saucy wings cost 50p more than five plain wings on the same menu.',
          'That works out at about £1.65 per wing before sides or drinks. Prices can run higher in London and at airports, so check locally.',
        ],
        table: {
          head: ['Dish', 'Price', 'Calories'],
          rows: [
            ['5 Extra Saucy Wings', '£8.25', '513 kcal'],
            ['[5 Chicken Wings](/peri-peri-chicken/5-chicken-wings/)', '£7.75', '393 kcal'],
            ['[10 Extra Saucy Wings](/peri-peri-chicken/10-extra-saucy-wings/)', '£13.50', '958 kcal'],
          ],
        },
      },
      {
        h: 'The Extra Saucy Coating',
        p: [
          'Each wing is flame grilled before being smothered in a thick PERi-PERi glaze. The glaze makes them richer and stickier than the standard basted wings.',
          'Five pieces give a hungry person a proper portion without ordering a full platter. You will want napkins, because the sauce coats your fingers very quickly.',
        ],
      },
      {
        h: 'Calories and Macros for Five Saucy Wings',
        p: [
          'Five saucy wings provide 54.3g of protein alongside 33.3g of fat. Carbs reach 12.7g, which mostly comes from the sauce rather than the chicken.',
          'Salt is high at 4g, so lighter sides help balance out the whole meal. The portion covers roughly a quarter of a 2,000 kcal adult day.',
        ],
      },
      {
        h: 'Allergens in Five Saucy Wings',
        p: [
          'Our allergen data lists eggs, milk and mustard in the saucy wings. Traces of gluten and soya are possible because the grills and tools are shared.',
          'Diners with these allergies should choose plain wings instead and confirm with staff first. Our [allergen menu](/allergen-menu/) explains the main allergens across the full menu.',
        ],
      },
      {
        h: 'Sides for Saucy Wings',
        p: [
          'Fresh sides cut through the rich glaze and help keep the whole plate balanced. [Rainbow Slaw](/sides-menu/rainbow-slaw/) adds 132 kcal and a crisp, cool bite to the meal.',
          '[Tenderstem® Broccoli](/sides-menu/long-stem-broccoli/) adds just 32 kcal for a lighter meal overall. Regular sides cost £4.50 each at the branch we based this guide on.',
        ],
      },
      {
        h: 'Ordering Five Saucy Wings',
        p: [
          'You can order them at the counter, through the app or on the website. Halal chicken is only served at some branches, so read our [halal guide](/is-nandos-halal/) first.',
          'Delivery apps can show different prices from the restaurant menu. Check your total in our [nutrition calculator](/nutrition-calculator/) before adding chips or dessert.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are five saucy wings a full meal?',
        a: 'With one or two sides, five saucy wings make a filling meal for one. On their own, they suit a large snack or a shared starter.',
      },
      {
        q: 'How do they compare with ten saucy wings?',
        a: 'Ten saucy wings cost £13.50, which is about £1.35 per wing. That is cheaper per piece if two people are sharing the plate.',
      },
      {
        q: 'Can I choose the spice on saucy wings?',
        a: 'Our data shows a spice choice for these wings as well as plain ones. Ask staff how the sauce and basting combine at your branch.',
      },
      {
        q: 'Are saucy wings gluten free?',
        a: 'Gluten is not listed as an ingredient in the saucy wings. Traces are still possible, so coeliacs should check with the team first.',
      },
    ],
  },

  '10-extra-saucy-wings': {
    h1: "Nando's 10 Extra Saucy Wings Price and Calories",
    keyword: "Nando's 10 Extra Saucy Wings",
    secondary: [],
    intro:
      "Sharing a big plate of sticky wings raises questions about cost and calories. Nando's 10 Extra Saucy Wings cost £13.50 at a standard branch outside London. The full portion reaches 958 kcal, so splitting it makes sense for most people. Compare other sharing dishes on our [Nando's menu and prices](/) page.",
    sections: [
      {
        h: 'Ten Saucy Wing Price and Value',
        p: [
          'This price was confirmed on the official collection menu during our December 2026 check. Ten saucy wings cost just 50p more than ten plain wings.',
          'Each wing works out at about £1.35, the best value of the saucy sizes. Prices may be higher in London, at airports and in station branches.',
        ],
        table: {
          head: ['Dish', 'Price', 'Calories'],
          rows: [
            ['10 Extra Saucy Wings', '£13.50', '958 kcal'],
            ['[10 Chicken Wings](/peri-peri-chicken/10-chicken-wings/)', '£13.00', '786 kcal'],
            ['[5 Extra Saucy Wings](/peri-peri-chicken/5-extra-saucy-wings/)', '£8.25', '513 kcal'],
          ],
        },
      },
      {
        h: 'A Sharing Plate of Saucy Wings',
        p: [
          'Ten wings in extra PERi-PERi sauce make a messy, fun plate for two or more. They work as a shared starter or as a main with a few sides.',
          'Each wing is flame grilled first and then covered in the thick glaze. Ask for extra napkins, as the sauce gets everywhere at a busy table.',
        ],
      },
      {
        h: 'Calories and Nutrition for Ten Saucy Wings',
        p: [
          'The full portion delivers 108g of protein and 60.6g of fat in total. Carbs reach 22.4g, which comes mainly from the sauce coating on each wing.',
          'Salt totals 7.7g, which is well above the 6g daily guideline for adults. Split evenly between two people, each share comes to about 479 kcal.',
        ],
      },
      {
        h: 'Allergens to Know Before Sharing',
        p: [
          'The sauce brings eggs, milk and mustard into this dish, according to our allergen data. Gluten and soya traces may also appear because the grills are shared.',
          'Anyone at the table with these allergies should choose plain wings instead. Speak to staff and see our [allergen menu](/allergen-menu/) if you need more detail.',
        ],
      },
      {
        h: 'Sides That Balance Rich Wings',
        p: [
          'Lighter sides help a heavy wing platter feel less overwhelming for the table. [Corn on the Cob](/sides-menu/corn-on-the-cob/) adds 142 kcal per portion and is easy to share.',
          '[Macho Peas](/sides-menu/macho-peas/) add 155 kcal and bring a fresh green contrast. Each regular side costs £4.50, so two sides add £9.00 to the order.',
        ],
      },
      {
        h: 'Spice and Ordering Tips for Saucy Wings',
        p: [
          'Our data lists a spice choice for these wings, so ask how it works locally. Order through the app, the website or in the restaurant for the menu price.',
          'Halal availability varies, and our [halal guide](/is-nandos-halal/) explains how to check your branch. Delivery apps may add fees on top of the listed price.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can one person eat ten saucy wings?',
        a: 'It is possible, but nearly 1,000 kcal is a lot for one sitting. Sharing between two or more people is the more sensible choice.',
      },
      {
        q: 'Is there a smaller saucy portion?',
        a: 'Yes, [5 Extra Saucy Wings](/peri-peri-chicken/5-extra-saucy-wings/) cost £8.25 on the menu we checked. A three wing size also appears in our older menu data.',
      },
      {
        q: 'Do the saucy wings come with sides?',
        a: 'No, the price covers the ten wings only, with sides charged separately. Plan at least two sides if the wings are your main meal.',
      },
      {
        q: 'Why do saucy wings have more carbs?',
        a: 'The thick sauce coating adds carbs that plain basting does not contain. Ten plain wings have under 1g of carbs in the whole portion.',
      },
    ],
  },

  'nandos-x-fanta-wings': {
    h1: "Nando's x Fanta Wings Price and Calories",
    keyword: 'Nando’s x Fanta Wings',
    secondary: [],
    intro:
      "Limited edition dishes often vanish before people get a chance to try them. The Nando’s x Fanta Wings were listed at £7.50 in our earlier menu data. We could not confirm them on the December 2026 menu, so check before visiting. Our data lists 415 kcal, and our [Nando's menu prices](/) page shows current dishes.",
    sections: [
      {
        h: 'Fanta Wings Price and Availability',
        p: [
          'This dish was a limited edition, so many branches may no longer sell it. The price we hold has not been confirmed against a current official menu.',
          'Open the app and search your branch to see whether the wings are still listed. If they are gone, plain or extra saucy wings are the closest options.',
        ],
      },
      {
        h: 'What the Fanta Glaze Adds',
        p: [
          'The wings are flame grilled and finished with a citrus glaze inspired by Fanta Orange. That gives a sweet and tangy flavour that differs from the usual basting.',
          'The glaze also adds sugar, which shows up clearly in the carb figure. Our data also lists a spice choice, so the heat level can still vary.',
        ],
      },
      {
        h: 'Fanta Wings Calories and Macros',
        p: [
          'Our listed portion has 34g of protein alongside 21.6g of fat. Carbs reach 21.8g, far higher than plain wings because of the sweet glaze.',
          'Salt comes to 2.6g, with 5g of fibre in the same serving. These figures come from launch data, so treat them as a rough guide only.',
        ],
      },
      {
        h: 'Fanta Wings Allergen Information',
        p: [
          'We do not hold confirmed allergen details for this limited edition glaze. Ask staff for the current allergen sheet before ordering if you have any allergy.',
          'Plain wings have clearer allergen data, with only possible traces from shared grills. Our [allergen menu](/allergen-menu/) covers the dishes we can confirm right now.',
        ],
      },
      {
        h: 'Fanta Wings Compared With Plain Wings',
        p: [
          'The Fanta portion has 22 kcal more than five plain wings on our data. Its carbs are over fifty times higher, since plain wings have almost none.',
          'Protein is lower too, at 34g against 53.2g for five plain wings. That makes plain wings the better pick for high protein and low sugar eating.',
        ],
      },
      {
        h: 'Alternatives if Fanta Wings Are Gone',
        p: [
          '[5 Chicken Wings](/peri-peri-chicken/5-chicken-wings/) cost £7.75 and are on the current collection menu. For a sticky coating, try the [5 Extra Saucy Wings](/peri-peri-chicken/5-extra-saucy-wings/) at £8.25 instead.',
          'Both of these sizes were confirmed on the collection menu we checked in December. Halal options vary by branch, so read our [halal guide](/is-nandos-halal/) before you visit.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are Fanta Wings spicy?',
        a: 'The glaze leans sweet and tangy rather than properly hot. Our data shows a spice choice, so ask staff what heat comes with it.',
      },
      {
        q: 'Can I still get a citrus flavour on wings?',
        a: 'Lemon and Herb basting gives plain wings a light, zesty citrus taste. It is available every day at no extra cost on any wing order.',
      },
      {
        q: 'Why do Fanta Wings have more sugar?',
        a: 'The orange glaze is sweet, so it adds carbs that plain basting does not. Our data shows 21.8g of carbs per portion as a result.',
      },
      {
        q: 'Will Fanta Wings come back?',
        a: 'We have no confirmed news about a return of this limited edition dish. Check the app or the official Nando\'s site for current specials.',
      },
    ],
  },

  'chicken-livers-roll': {
    h1: "Nando's Chicken Livers and Portuguese Roll Price",
    keyword: "Nando's chicken livers",
    secondary: [],
    intro:
      "Not everyone knows what to expect from the chicken livers on the menu. Nando's chicken livers cost £9.75 with a roll at a standard branch outside London. The dish comes to 653 kcal, including the crusty Portuguese roll on the side. You can compare it with other mains on our [Nando's food menu](/) page.",
    sections: [
      {
        h: 'Chicken Livers Price',
        p: [
          'We checked the Chicken Livers & Portuguese Roll price on the collection menu in December. It costs the same as the half chicken, though the two dishes are very different.',
          'London and travel branches may charge more, so check the app first. The table compares it with two chicken mains on the same menu.',
        ],
        table: {
          head: ['Dish', 'Price', 'Calories'],
          rows: [
            ['Chicken Livers & Portuguese Roll', '£9.75', '653 kcal'],
            ['[1/2 Chicken](/peri-peri-chicken/half-chicken/)', '£9.75', '579 kcal'],
            ['[1/4 Chicken](/peri-peri-chicken/quarter-chicken/)', '£6.75', '289 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Chicken Livers Dish',
        p: [
          'The livers are pan seared and then simmered in a rich PERi-PERi gravy. A crusty Portuguese roll comes with it, ideal for mopping up the sauce.',
          'The texture is soft and rich, quite unlike grilled pieces of chicken. You choose the spice level, so the gravy can be mild or properly hot.',
        ],
      },
      {
        h: 'Calories and Nutrition Notes',
        p: [
          'We do not hold a full macro breakdown for this dish yet. The roll adds most of the carbs, while the livers bring protein and iron.',
          'NHS guidance advises pregnant women to avoid liver because of its vitamin A content. Check the nutrition sheet in store if you track macros closely.',
        ],
      },
      {
        h: 'Allergens and Dietary Notes for Livers',
        p: [
          'Our allergen data lists gluten from wheat in this dish as it is served. Milk and soya traces are also possible from shared kitchen equipment.',
          'Coeliac diners should avoid it unless staff can confirm a safe alternative. Halal chicken is only served at some branches, so see our [halal guide](/is-nandos-halal/) first.',
        ],
      },
      {
        h: 'Who Should Order Chicken Livers',
        p: [
          'It suits diners who enjoy offal and want something different from grilled chicken. The gravy and bread make it a warming, filling plate on its own.',
          'If you prefer plain chicken, the [1/4 Chicken](/peri-peri-chicken/quarter-chicken/) costs less and keeps things simple. Pair the livers with [Rainbow Slaw](/sides-menu/rainbow-slaw/) for a fresh crunch.',
        ],
      },
      {
        h: 'Ordering Tips for Chicken Livers',
        p: [
          'Choose your spice level carefully, as it flavours the whole gravy in the dish. You can order it in branch, on the app or on the website.',
          'Regular sides cost £4.50 each if you want more than the roll alone. Use our [nutrition calculator](/nutrition-calculator/) to plan sides around the livers.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are chicken livers spicy?',
        a: 'They can be, as the gravy uses the spice level you pick. Choose Lemon and Herb or Medium if you want a gentler sauce.',
      },
      {
        q: 'Is the Portuguese roll included?',
        a: 'Yes, the roll comes as part of the dish at the listed price. Extra bread such as Garlic Bread costs more as a regular side.',
      },
      {
        q: 'Is it a big portion?',
        a: 'It works as a main for one adult, especially with a side added. The roll and gravy make it more filling than its size may suggest.',
      },
      {
        q: 'What do chicken livers taste like?',
        a: 'Livers have a deep, earthy flavour that pairs well with the spicy gravy. People who enjoy pâté often like them, as the taste is similar.',
      },
    ],
  },
};
