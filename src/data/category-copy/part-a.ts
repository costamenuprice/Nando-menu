import type { CategoryCopy } from './types';

export const COPY_A: Record<string, CategoryCopy> = {
  snack: {
    intro: [
      "Searching for the Nando's snack menu usually means you want something small and quick. You may not need a full plate, or you want a light bite. This page shows the snack dishes, their pictures and the choices nearby.",
      "The three snacks here were not on the branch order menu we checked in December. Some other restaurants may still sell them, so ask staff before you travel. Below you will also find verified small options with prices you can compare.",
    ],
    guideTitle: "What Is on the Nando's Snack Menu?",
    guideIntro: "The snack list on this site has a loaded box, three wings and a leg. Each one suits a different level of hunger and a different taste. It sits beside the wider Nando's menu with prices for UK diners.",
    rows: [
      {
        h: 'Loaded Snack Box',
        img: 'loaded-snack-box',
        p: [
          "The Loaded Snack Box puts flame grilled chicken tenders on top of spiced chips. A rich garlic dip adds flavour and makes the box feel like a proper treat. It works well when you want chips and chicken in one container.",
          "This is the heaviest snack here, so it can replace a light lunch. Ask your branch about the current price and calories before you decide.",
        ],
      },
      {
        h: 'Three Flame Grilled Wings',
        img: 'snack-3-wings',
        p: [
          "Three wings are a simple choice when you only want a taste of grilled chicken. You can have them basted in your chosen spice from the PERi-ometer list. Start mild if you are not sure how hot you like your food.",
          "On the checked menu, [3 Chicken Wings](/peri-peri-chicken/3-chicken-wings/) cost £5.95 and have about 236 kcal. That regular portion is a good backup if your branch does not list snacks.",
        ],
      },
      {
        h: 'Quarter Chicken Leg Snack',
        img: 'snack-quarter-leg',
        p: [
          "The leg snack gives you juicy dark meat on the bone in a smaller portion. Leg meat often stays moist on the grill, and many diners enjoy its richer taste. Eat it alone or share a side with a friend.",
          "The regular [1/4 Chicken](/peri-peri-chicken/quarter-chicken/) costs £6.75 on its own and has about 289 kcal. You can choose leg or breast, which gives you more control over your plate.",
        ],
      },
    ],
    tipsTitle: 'How to Build a Small Meal',
    tipsIntro: "A small order can still feel complete if you choose your extras with care. Use the price list below to compare Nando's prices across the UK.",
    tips: [
      {
        h: 'Add one side',
        p: "Most regular [sides](/sides-menu/) cost £4.50, including chips, Spicy Rice and corn on the cob. Long stem broccoli is the lightest choice, with only 32 kcal per regular portion. Adding just one side often turns a small snack into a proper lunch.",
      },
      {
        h: 'Try a starter instead',
        p: "Spicy Mixed Olives cost £4.50 and have about 138 kcal for a sharing portion. Halloumi Sticks cost £5.50 and add warm cheese to your table. Browse the [starters menu](/starter-menu/) if you would like more small plates.",
      },
      {
        h: 'Keep an eye on dips',
        p: "A pot of [PERinaise](/sauces/perinaise-dip/) adds about 159 kcal and costs £1.25 on the checked menu. Chilli Jam costs the same amount but is much lighter at 61 kcal. Count dips when you want to keep your snack small.",
      },
      { h: "Pick a drink that fits", p: "Still or sparkling water costs £3.75 and adds no calories to your order. RUBRO iced teas cost £3.95 and have about 51 kcal per bottle. The [drinks menu](/drinks-menu/) lists more cold choices for a light visit." },
    ],
    faqs: [
      { question: "Does every Nando's sell snack dishes?", answer: "No, the three snacks were missing from the menu we checked in Manchester. Ask your own restaurant or use the Nando's app to see what is available." },
      { question: 'What is the cheapest chicken option nearby?', answer: "Three Chicken Wings cost £5.95 on the checked menu and have about 236 kcal. A 1/4 Chicken costs £6.75 if you would like a little more meat." },
      { question: 'Can I pick a spice level for a snack?', answer: "Grilled chicken can usually be basted in your chosen spice from the PERi-ometer list. Our [spice levels guide](/nandos-spice-levels/) explains every level from mild to hot." },
      { question: 'Are snack calories confirmed on this page?', answer: "The calories shown on the snack cards were not checked against the December menu. Treat them as a guide only and confirm the latest figures with your branch." },
    ],
    conclusion: "The Nando's snack menu suits small appetites, quick visits and light lunches between bigger meals. Availability differs across the UK, so check your branch before you plan an order. If snacks are missing, wings, a quarter chicken or one side make simple swaps.",
  },

  starter: {
    intro: [
      "People searching for Nando's starters want to know the cost and what can be shared. Some want cheese, some want vegan plates, and some just want a quick nibble. This page answers each of those needs with pictures, prices and calories.",
      "Most starters cost £4.50 or £5.50 on the order menu we checked in December. Dare to Share lets you pick any three of them for £12.95. Use the cards and table below to build a spread for your table.",
    ],
    guideTitle: "Nando's Starters Menu With Prices",
    guideIntro: "Starters arrive before your main and suit two or three people sharing. Here are the main groups and what each one offers your table. Plates can cost more in some UK locations, such as airports.",
    rows: [
      {
        h: 'Halloumi and Cheesy Plates',
        img: 'halloumi-sticks-dip',
        p: [
          "Halloumi Sticks with Chilli Jam cost £5.50 and have about 458 kcal in total. The version with PERi-Honey also costs £5.50 and carries about 526 kcal. Both give you warm grilled cheese with a sweet and spicy dip.",
          "The [Cheesy Garlic Pitta](/starter-menu/cheesy-garlic-pitta/) costs £5.50 and has 597 kcal. It is a soft, garlicky choice for people who love melted cheese. Many tables order it first because it is simple to tear and share.",
        ],
      },
      {
        h: 'Vegan Sharing Starters',
        img: 'houmous-peri-drizzle',
        p: [
          "Houmous with PERi-PERi Drizzle costs £5.50 and comes with warm pitta strips for dipping. It has about 792 kcal and about 25g of protein for the whole plate. Share it between two or three people to spread the energy.",
          "[Sweet Potato Wedges](/starter-menu/sweet-potato-wedges/) cost £5.50, with 398 kcal and a Garlic PERinaise dip. Nando's says that 10p from every plate of wedges goes to charity.",
        ],
      },
      {
        h: 'Olives and PERi-PERi Nuts',
        img: 'spicy-mixed-olives',
        p: [
          "Spicy Mixed Olives cost £4.50 and are the lightest starter, with about 138 kcal. Garlic, chilli and peppers give them a bright taste before a heavier main course. They are listed without gluten ingredients in our menu data.",
          "[PERi-PERi Nuts](/starter-menu/peri-peri-nuts/) also cost £4.50 but pack about 793 kcal. They contain tree nuts, so keep them away from anyone with a nut allergy.",
        ],
      },
    ],
    tipsTitle: 'How to Order Starters Well',
    tipsIntro: "A few simple choices help you get more value and less waste at the table. These ideas use the starter prices we checked for UK diners outside London.",
    tips: [
      { h: 'Use Dare to Share', p: "[Dare to Share](/starter-menu/dare-to-share/) gives any three starters for £12.95 on the order menu. Three £5.50 plates bought alone would cost £16.50 in total. That saves about £3.55 for a table that likes variety." },
      { h: 'Balance rich and light', p: "Pair one cheesy plate with olives to keep the spread from feeling heavy. Add vegetables from the [sides menu](/sides-menu/) if your group wants something fresher. This keeps enough room for chicken or burgers when the mains arrive." },
      { h: 'Think about allergies', p: "Several starters contain milk, gluten, nuts or other major allergens, so read carefully. Tell staff about any allergy before ordering and check the [allergen guide](/allergen-menu/). Kitchens share equipment, so small traces of other ingredients are always possible." },
      { h: "Plan around your mains", p: "Hungry groups can order three starters while smaller tables may need only one. A [1/2 Chicken](/peri-peri-chicken/half-chicken/) with sides is already a very filling plate. Order extra plates later if everyone still feels hungry after the first round." },
    ],
    faqs: [
      { question: 'How much are starters at Nando\'s?', answer: "Most starters cost £5.50, while olives and PERi-PERi Nuts cost £4.50 each. These prices come from the December 2026 menu we checked outside London." },
      { question: 'What is the lowest calorie starter?', answer: "Spicy Mixed Olives have about 138 kcal, which is the lowest figure on this page. Sweet Potato Wedges follow at about 398 kcal for the sharing plate." },
      { question: 'Which starters are vegan?', answer: "Houmous, Sweet Potato Wedges, Spicy Mixed Olives and PERi-PERi Nuts are tagged vegan here. Always confirm sauces and shared fryers with staff if this matters to you." },
      { question: 'How many people can share one starter?', answer: "Most starters on the page are listed to serve two people comfortably. Houmous and nuts are listed for two or three, depending on appetite." },
      { question: "Can I order starters on their own?", answer: "Yes, you can order one or several starters without choosing a main dish. Two plates and a drink can make a relaxed light meal for two." },
    ],
    conclusion: "Nando's starters work best when a table shares them before mains arrive hot. Choose one cheesy plate, one fresh option and one crunchy snack for variety. Check the price list on this page, then ask your UK branch about allergies.",
  },

  chicken: {
    intro: [
      "Looking up the Nando's chicken menu means you want prices, sizes and calories fast. You may be choosing between a quarter, a half, wings or a whole bird. This page lays out every chicken cut so you can compare them easily.",
      "All figures are for the dish on its own at a branch outside London. Prices can differ by restaurant, so confirm yours in the app or at the till. Use the filters and table below to sort by price or protein.",
    ],
    guideTitle: "Nando's PERi-PERi Chicken Menu Prices",
    guideIntro: "Chicken is grilled over flames and basted with your chosen spice level. These three groups cover most orders, from solo plates to shared birds. This section works as a Nando's chicken menu with prices for UK diners.",
    rows: [
      {
        h: 'Quarter, Half and Whole Chicken',
        img: 'half-chicken',
        p: [
          "A [1/4 Chicken](/peri-peri-chicken/quarter-chicken/) costs £6.75 and has about 289 kcal on its own. The [1/2 Chicken](/peri-peri-chicken/half-chicken/) costs £9.75, with 579 kcal and about 79g of protein. It gives you a breast and a leg on the bone.",
          "The Whole Chicken costs £17.25 and has about 1,159 kcal in total. Two or three people can share it with sides from the menu. It often works out well when everyone enjoys both white and dark meat.",
        ],
      },
      {
        h: 'Butterfly and Boneless Thighs',
        img: 'chicken-butterfly',
        p: [
          "The [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/) costs £10.50 and has only 332 kcal with about 59g of protein. It is two joined breasts with no bones to work around. That makes it a tidy option for a light but filling plate.",
          "Four Boneless Chicken Thighs also cost £10.50, with 706 kcal and about 85g of protein. Thigh meat tends to be juicier, so it suits people with bigger appetites.",
        ],
      },
      {
        h: 'Wings and Extra Saucy Wings',
        img: '5-chicken-wings',
        p: [
          "Three wings cost £5.95, five cost £7.75 and ten cost £13.00 on the menu. Calories are about 236, 393 and 786 for those three portion sizes. Wing Roulette gives ten mixed spice wings for £13.00 and 893 kcal.",
          "Extra Saucy Wings cost £8.25 for five and £13.50 for ten. The smaller set has 513 kcal, so sauce adds a noticeable amount of energy.",
        ],
      },
    ],
    tipsTitle: 'How to Choose Your Chicken',
    tipsIntro: "Think about hunger, spice and sides before you place your order at the table. The figures help you plan around Nando's prices anywhere in the UK.",
    tips: [
      { h: 'Match the spice', p: "Levels run from Plain...ish to Extra Hot on the PERi-ometer at your branch. Lemon and Herb and PERi-Tamer stay gentle, while Medium and Hot bring more heat. Read our [spice levels guide](/nandos-spice-levels/) before you choose a stronger basting." },
      { h: 'Add the right sides', p: "Most regular sides cost £4.50, so a Butterfly with broccoli totals £15.00. Spicy Rice adds about 246 kcal, while chips add nearly 500. You can compare every portion and its calories on the [sides menu](/sides-menu/)." },
      { h: 'Check halal and allergens', p: "Only selected restaurants serve halal chicken, and the official list has more than 100. Check our [halal guide](/is-nandos-halal/) before you travel to a particular branch. Grills are shared between dishes, so please mention any allergy early on." },
      { h: "Work out your total", p: "Add the chicken price, each side and your drink before you order anything. A 1/2 Chicken with chips and water comes to £18.00 on these figures. The [nutrition calculator](/nutrition-calculator/) can add up the calories for the same plate." },
    ],
    faqs: [
      { question: "How much is a half chicken at Nando's?", answer: "A 1/2 Chicken costs £9.75 on its own at the branch we checked. It has about 579 kcal in Plain...ish, and sides cost extra." },
      { question: 'Which chicken has the most protein?', answer: "The Whole Chicken has about 157g of protein, though it is meant for sharing. For one person, Four Boneless Thighs give about 85g of protein." },
      { question: 'Are wing prices the same everywhere?', answer: "No, London, airport and other branches may charge different amounts for wings. Check the Nando's app for your restaurant before you set your budget." },
      { question: 'What does the Livers dish include?', answer: "Chicken Livers with a Portuguese Roll cost £9.75 and have about 653 kcal. Livers come in a PERi-PERi gravy, so it is a rich choice." },
      { question: "Which is better, breast or leg?", answer: "Breast meat is leaner and firm, while leg meat stays softer and richer. Choose by taste, since a quarter chicken costs £6.75 for either cut." },
    ],
    conclusion: "The Nando's chicken menu has a size for everyone, from wings to whole birds. Start with your protein goal and budget, then add one or two sides. Use this UK price list and calorie table to decide before ordering.",
  },

  burgers: {
    intro: [
      "Searching for Nando's burgers usually means you want a handheld meal with a clear price. You may be comparing a burger, a wrap and a pitta side by side. This page shows each one with its calories, protein and allergens.",
      "Grilled chicken burgers, wraps and pittas start at £8.95 on the menu we checked. Double versions cost more and add plenty of protein to your plate. Use the table below to sort every option before you order.",
    ],
    guideTitle: "Nando's Burger Menu With Prices",
    guideIntro: "The range covers classic chicken burgers, richer signature builds and lighter wraps. Here are the main groups and the figures that matter most. Burger prices in some UK locations may be higher than shown here.",
    rows: [
      {
        h: 'Grilled Chicken Burger, Wrap and Pitta',
        img: 'grilled-chicken-burger',
        p: [
          "The [Grilled Chicken Burger](/burgers-pittas-wraps/grilled-chicken-burger/) costs £8.95 and has about 448 kcal with 35g of protein. The wrap has about 514 kcal and the pitta has about 508 kcal. All three of these cost exactly the same when ordered on their own.",
          "Double versions cost £12.95 each and bring roughly 63g to 65g of protein. The double burger is the lightest of them at about 586 kcal.",
        ],
      },
      {
        h: 'Butterfly, Sunset and Churrasco',
        img: 'butterfly-burger',
        p: [
          "The Butterfly Burger costs £13.25 and has 651 kcal, with about 66g of protein. It carries a new recipe tag on the order menu we checked recently. The [Sunset Burger](/burgers-pittas-wraps/sunset-burger/) costs £10.50 and comes layered with cheddar and chutney.",
          "The Garlic Churrasco Burger costs £11.25 and has about 787 kcal. Choose it if you enjoy garlic and a bolder, richer taste. It also suits anyone who finds a plain grilled fillet a little simple.",
        ],
      },
      {
        h: 'Fino Pitta and Seasonal Picks',
        img: 'fino-pitta',
        p: [
          "The [Fino Pitta](/burgers-pittas-wraps/fino-pitta/) costs £10.50 and is the biggest pitta here at 838 kcal. It offers about 63g of protein for people who want a hearty lunch. You may only need to add a side if you are very hungry.",
          "The Christmas Cracker is a festive burger from £13.25 with about 705 kcal. Some dishes vary by branch or region, so check before ordering.",
        ],
      },
    ],
    tipsTitle: 'How to Pick Your Handheld',
    tipsIntro: "A little planning helps you match the bread, filling and sides to your hunger. These tips use the same UK figures as the cards and table above.",
    tips: [
      { h: 'Compare bread styles', p: "A burger uses a soft roll, while a wrap rolls everything into a tortilla. A pitta holds fillings in warm flatbread and feels easy to eat. Any of these three works well when you want a quick, tidy meal." },
      { h: 'Choose sides carefully', p: "Chips add about 496 kcal, while long stem broccoli adds only about 32 kcal. Nando's also offers meals with sides at a set price. Compare the meal price with separate items at your branch before paying." },
      { h: 'Add extras with care', p: "Grilled halloumi costs £2.50 for two slices and adds about 267 kcal. Half an avocado costs £2.25 and adds about 149 kcal. You can see the full list on our [sauces and extras](/sauces/) page." },
      { h: "Plan the full meal", p: "A Grilled Chicken Burger with chips and water comes to £17.20 on these prices. Swapping chips for broccoli keeps the price and removes more than 400 kcal. Check any current meal offer first, because it may cost less than this." },
    ],
    faqs: [
      { question: "How much is a Nando's burger on its own?", answer: "The Grilled Chicken Burger costs £8.95 on its own at the branch we checked. Larger builds such as the Butterfly Burger reach £13.25 each." },
      { question: 'Which burger has the fewest calories?', answer: "The Grilled Chicken Burger has about 448 kcal, the lowest verified figure here. Sauces and sides will raise that total, so add them up carefully." },
      { question: 'Are vegetarian burgers on the menu?', answer: "Beanie dishes and The Big Cheese are listed on the [vegan and veggie menu](/vegan-menu/). The Great Imitator Wrap is the plant based option we checked." },
      { question: 'Can I change the spice level?', answer: "You can usually choose your basting from the PERi-ometer for grilled chicken fillings. Ask your server if a burger comes with a fixed sauce already." },
      { question: "What is the difference between a wrap and pitta?", answer: "A wrap folds the filling inside a soft tortilla that travels very neatly. A pitta is an open pocket of flatbread with a slightly thicker bite." },
    ],
    conclusion: "Nando's burgers, wraps and pittas offer plenty of choice from light to very filling. Pick your bread, spice and sides to match your budget and your appetite. Check this price list with calories, then confirm details at your UK branch.",
  },
};
