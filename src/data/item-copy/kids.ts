import type { ItemCopy } from './types';

const KIDS_TABLE_HEAD = ['Kids main', 'Price', 'Calories'];

export const KIDS_COPY: Record<string, ItemCopy> = {
  'nandino-burger': {
    h1: "Nando's Nandino Burger Price and Calories",
    keyword: "Nando's Nandino Burger",
    secondary: [],
    intro:
      "Parents often need a quick answer on what a kids burger costs and contains. A Nando's Nandino Burger is listed at £6.95 as a Nandinos set meal. It has a mini chicken breast fillet in a soft Portuguese roll, at 285 kcal. Our [Nando's menu with prices](/) page shows every other kids main too.",
    sections: [
      {
        h: 'Nandino Burger Price and Set Meal',
        p: [
          'Every Nandinos main shares one set price in our data for children under ten. Our data says the set adds two sides plus a drink or a dessert.',
          'The exact set can vary by branch, so check the app before you order. The table compares the burger with the other kids mains on calories.',
        ],
        table: {
          head: KIDS_TABLE_HEAD,
          rows: [
            ['Nandino Burger', '£6.95', '285 kcal'],
            ['[Nandino Little Pitta](/kids-menu/nandino-little-pitta/)', '£6.95', '302 kcal'],
            ['[Nandino Chicken Breast Fillet](/kids-menu/nandino-chicken-breast/)', '£6.95', '138 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Kids Burger',
        p: [
          'A mini flame grilled chicken breast fillet sits inside a soft Portuguese roll. It is a smaller, simpler version of the adult chicken burger for little hands.',
          'The calorie figure covers the burger itself, before any sides or drinks are added. Sauces can be added at the table if your child enjoys extra flavour.',
        ],
      },
      {
        h: 'Spice Choices for Children',
        p: [
          'Kids chicken comes in gentle bastings such as Plain...ish, PERi-Tamer or Lemon and Herb. Most children start with Plain...ish, which has flavour but almost no heat.',
          'Our [spice levels guide](/nandos-spice-levels/) explains each basting if you want to compare them. You can always ask staff for the mildest option for very young children.',
        ],
      },
      {
        h: 'Kids Burger Allergens',
        p: [
          'Our allergen data lists gluten, eggs and celery as ingredients in this burger. Soya and milk traces are also possible because preparation areas in the kitchen are shared.',
          'Celery is a less common allergen, so check it if your child reacts. Use our [allergen menu](/allergen-menu/) and speak to staff before ordering.',
        ],
      },
      {
        h: 'Sides for a Nandinos Meal',
        p: [
          'Two sides come with the set, so pick a good balance for your child. [Corn on the Cob](/sides-menu/corn-on-the-cob/) and [Macho Peas](/sides-menu/macho-peas/) are lighter choices with some vegetables.',
          'Chips are a common favourite but add far more calories than corn or peas do. Mixing one of each keeps the meal fun without being too heavy.',
        ],
      },
      {
        h: 'Who the Nandino Burger Suits',
        p: [
          'It suits children who like a familiar burger shape and soft bread. Kids who prefer chicken without bread might enjoy the plain breast fillet instead.',
          'Only certain branches serve halal chicken, so read our [halal guide](/is-nandos-halal/) if you need it. The full [kids menu](/kids-menu/) lists every Nandinos main in one place.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What age is the Nandinos menu for?',
        a: 'Our data describes the Nandinos menu as a set menu for under tens. Older children may prefer an adult dish such as a quarter chicken.',
      },
      {
        q: 'Is the Nandino Burger spicy?',
        a: 'It can be ordered in a very mild basting such as Plain...ish. Ask staff for the mildest choice if your child dislikes any heat.',
      },
      {
        q: 'Does the kids burger contain cheese?',
        a: 'Cheese is not listed in our data for this burger. Milk traces are possible, though, so mention any dairy allergy when ordering.',
      },
      {
        q: 'How many calories are in the Nandino Burger?',
        a: 'Our data lists 285 kcal for the burger before any sides. Lighter sides like corn or peas keep the full kids meal moderate.',
      },
    ],
  },

  'nandino-3-wings': {
    h1: "Nando's Nandino 3 Chicken Wings Price and Calories",
    keyword: "Nando's Nandino 3 Chicken Wings",
    secondary: [],
    intro:
      "Parents of wing loving kids often ask whether the Nandinos wings are mild enough. A Nando's Nandino 3 Chicken Wings meal is listed at £6.95 on our data. It has three flame grilled wings in a mild or plain basting, at 235 kcal. You can see the full kids range on our [Nando's menu prices](/) page.",
    sections: [
      {
        h: 'Kids Wings Price and Set Meal',
        p: [
          'All Nandinos mains share one set price on our menu data for under tens. Our data shows that the set includes two sides plus a drink or dessert.',
          'Branches may change what the set includes, so check the app before ordering. The table compares the wings with two other chicken mains for kids.',
        ],
        table: {
          head: KIDS_TABLE_HEAD,
          rows: [
            ['Nandino 3 Chicken Wings', '£6.95', '235 kcal'],
            ['[Nandino Chicken Breast Fillet](/kids-menu/nandino-chicken-breast/)', '£6.95', '138 kcal'],
            ['[Nandino Burger](/kids-menu/nandino-burger/)', '£6.95', '285 kcal'],
          ],
        },
      },
      {
        h: 'What Comes With the Kids Wings',
        p: [
          'Three flame grilled chicken wings make up the main, sized for children under ten. They are cooked on the bone, so younger kids may need a little help.',
          'The wings come in a mild or plain basting rather than the hotter adult levels. Two sides and a drink or dessert complete the set meal.',
        ],
      },
      {
        h: 'Protein and Calories for Kids',
        p: [
          'Our data lists 31.9g of protein and 11.8g of fat in the three wings. Carbs are almost zero at 0.2g, as the wings have no coating or bread.',
          'Salt comes to 1.4g, which is worth noting for younger children and toddlers. Pairing the wings with corn or peas keeps the whole meal more balanced.',
        ],
      },
      {
        h: 'Kids Wings Allergens',
        p: [
          'No major allergens are listed as ingredients in the wings on our data. Milk, soya and gluten traces are still possible because the grills are shared.',
          'The wings are also marked gluten free in our dietary data for this dish. Coeliac children should still be checked with staff, and our [allergen menu](/allergen-menu/) has more detail.',
        ],
      },
      {
        h: 'Kids Wings or Adult Wings',
        p: [
          'The adult [3 Chicken Wings](/peri-peri-chicken/3-chicken-wings/) are sold on their own without sides or a drink. The kids version bundles sides and a drink or dessert into one price.',
          'Adult wings also offer every spice level, up to Extra Hot. For children under ten, the Nandinos version is usually the simpler and milder choice.',
        ],
      },
      {
        h: 'Choosing Sides for the Kids Wings',
        p: [
          '[Spicy Rice](/sides-menu/spicy-rice/) is fairly mild despite its name and pairs well with kids wings. [Creamy Mash](/sides-menu/creamy-mash/) suits younger children who prefer soft, gentle food.',
          'Halal chicken is limited to certain UK branches, as our [halal guide](/is-nandos-halal/) explains. Order the set at the counter, in the app or online for collection.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are the kids wings spicy?',
        a: 'No, our data lists them in a mild or plain basting only. That keeps them suitable for most children who are new to the flavour.',
      },
      {
        q: 'Do the Nandino wings have bones?',
        a: 'Yes, the wings are cooked on the bone like the adult version. Younger children may need help, or try the boneless breast fillet instead.',
      },
      {
        q: 'How much protein is in the kids wings?',
        a: 'Our data lists 31.9g of protein across the three wings. That is a strong amount for a child, with almost no carbs.',
      },
      {
        q: 'Are the kids wings gluten free?',
        a: 'They are marked gluten free on our dietary data as served. Shared grills mean traces are possible, so check with staff for coeliac children.',
      },
    ],
  },

  'nandino-chicken-breast': {
    h1: "Nando's Nandino Chicken Breast Fillet Price and Calories",
    keyword: "Nando's Nandino Chicken Breast Fillet",
    secondary: [],
    intro:
      "Parents often want a plain, lean option for fussy eaters on the kids menu. A Nando's Nandino Chicken Breast Fillet meal is listed at £6.95 on our data. It has tender flame grilled breast strips in a gentle basting, at 138 kcal. Our home page [Nando's price list](/) shows every other main.",
    sections: [
      {
        h: 'Kids Chicken Breast Price and Set Meal',
        p: [
          'This main costs the same set price as every other Nandinos main on our data. Two sides plus a drink or a dessert are included, according to our menu data.',
          'What the set contains may vary at your branch, so confirm it in the app. The table shows it is the lightest kids main we list by far.',
        ],
        table: {
          head: KIDS_TABLE_HEAD,
          rows: [
            ['Nandino Chicken Breast Fillet', '£6.95', '138 kcal'],
            ['[Nandino 3 Chicken Wings](/kids-menu/nandino-3-wings/)', '£6.95', '235 kcal'],
            ['[Nandino Mac & Cheese](/kids-menu/nandino-mac-cheese/)', '£6.95', '435 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Chicken Breast Fillet',
        p: [
          'Tender strips of flame grilled chicken breast are served without bread or a coating. That makes it the simplest chicken main on the Nandinos menu we list.',
          'The strips have no bones, so they are easy for younger children to eat. Two sides and a drink or dessert turn it into a full meal.',
        ],
      },
      {
        h: 'Basting Choices for the Fillet',
        p: [
          'Our data lists three gentle bastings, Plain...ish, PERi-Tamer and Lemon and Herb. Plain...ish suits children who dislike any heat at all in their food.',
          'Lemon and Herb adds a citrus flavour with only a little warmth. PERi-Tamer is a mild kids option, so ask staff how it tastes at your branch.',
        ],
      },
      {
        h: 'Lean Protein for Children',
        p: [
          'At 138 kcal, the fillet is a light main that leaves room for two sides. We do not hold a full macro breakdown for the kids portion yet.',
          'Chicken breast is naturally lean, so most of its calories come from protein. Check the branch nutrition guide if you need exact figures for your child.',
        ],
      },
      {
        h: 'Kids Chicken Breast Allergens',
        p: [
          'No major allergens are listed as ingredients in this fillet on our data. Milk, soya and gluten traces may still reach it from shared grills.',
          'It is marked gluten free on our dietary data, which helps some families. Children with allergies should still be checked against our [allergen menu](/allergen-menu/) and with staff.',
        ],
      },
      {
        h: 'Sides for Fussy Eaters',
        p: [
          '[Corn on the Cob](/sides-menu/corn-on-the-cob/) is sweet and easy to hold, which many children enjoy. [Creamy Mash](/sides-menu/creamy-mash/) is soft and mild for very young eaters.',
          'Halal chicken is served only at certain branches, as our [halal guide](/is-nandos-halal/) explains. The full [kids menu](/kids-menu/) lists every Nandinos dish we hold, with prices and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the kids chicken breast spicy?',
        a: 'No, it comes in gentle bastings such as Plain...ish or Lemon and Herb. Neither basting should be too hot for most young children.',
      },
      {
        q: 'Is it the healthiest kids main?',
        a: 'It has the fewest calories of the kids mains we list. The sides you choose will make the biggest difference to the total.',
      },
      {
        q: 'Is the chicken breast fillet boneless?',
        a: 'Yes, the breast strips are boneless and easy to eat. That makes them a good choice for younger children who struggle with wings.',
      },
      {
        q: 'Is the kids chicken breast gluten free?',
        a: 'It is marked gluten free on our dietary data as served. Traces can still come from shared grills, so speak to staff for coeliac children.',
      },
    ],
  },

  'nandino-mac-cheese': {
    h1: "Nando's Nandino Mac and Cheese Price and Calories",
    keyword: "Nando's Nandino Mac & Cheese",
    secondary: [],
    intro:
      "Families with vegetarian children often look for a kids main that has no chicken. A Nando's Nandino Mac & Cheese is listed at £6.95 as a Nandinos set meal. It is warm macaroni in creamy cheddar sauce, at 435 kcal on our data. Compare it with every other dish on our [Nando's menu UK](/) page.",
    sections: [
      {
        h: 'Kids Mac Price and Set Meal',
        p: [
          'All Nandinos mains share one set price in our data, including this pasta dish. That price includes two sides plus a drink or dessert, according to our data.',
          'Your branch may offer a slightly different set, so check the app first. The table compares it with two chicken mains on the kids menu.',
        ],
        table: {
          head: KIDS_TABLE_HEAD,
          rows: [
            ['Nandino Mac & Cheese', '£6.95', '435 kcal'],
            ['[Nandino Burger](/kids-menu/nandino-burger/)', '£6.95', '285 kcal'],
            ['[Nandino Little Pitta](/kids-menu/nandino-little-pitta/)', '£6.95', '302 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Kids Mac',
        p: [
          'Warm macaroni pasta is folded into a creamy cheddar cheese sauce. There is no chicken and no spice, which suits children who prefer plain food.',
          'It is listed as vegetarian on our dietary data for the kids menu. It is also the only kids main without any chicken at all.',
        ],
      },
      {
        h: 'Calories in the Pasta Dish',
        p: [
          'At 435 kcal, it is the highest calorie kids main we list right now. Cheese sauce and pasta make it filling but fairly rich for a small child.',
          'Our data has no full macro breakdown for this pasta yet. Pairing it with corn or peas adds vegetables and keeps the meal balanced.',
        ],
      },
      {
        h: 'Kids Mac Allergens',
        p: [
          'Our allergen data lists milk, gluten and mustard as ingredients in this dish. Soya traces are also possible from shared preparation surfaces in the kitchen.',
          'The cheese sauce rules it out for children with a dairy allergy. Coeliac children should avoid it too, so check our [allergen menu](/allergen-menu/) before ordering.',
        ],
      },
      {
        h: 'Kids Mac or Adult PERi Mac',
        p: [
          'The adult [PERi-Mac & Cheese](/sides-menu/peri-mac-cheese/) side costs £5.50 and has a spiced breadcrumb topping. The kids version has no spiced crumb, which makes it milder.',
          'The adult side is sold without a drink or extra sides. For children under ten, the Nandinos set is usually the better fit for one meal.',
        ],
      },
      {
        h: 'Sides for a Vegetarian Kids Meal',
        p: [
          '[Macho Peas](/sides-menu/macho-peas/) bring some green vegetables to balance the rich cheese sauce. [Corn on the Cob](/sides-menu/corn-on-the-cob/) is another easy side that many children enjoy eating.',
          'Order the set at the counter, through the app or online for collection. Our [veggie and vegan menu](/vegan-menu/) lists more meat free dishes for older children.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Nandino Mac and Cheese vegetarian?',
        a: 'Yes, our dietary data lists it as vegetarian with no chicken inside. It does contain milk in the cheese sauce, so it is not vegan.',
      },
      {
        q: 'Is the kids mac and cheese spicy?',
        a: 'No, our data shows no spice choice for this dish. The cheddar sauce is creamy and mild for younger children.',
      },
      {
        q: 'Does the kids mac contain gluten?',
        a: 'Yes, our allergen data lists gluten from the macaroni pasta. Coeliac children should choose a gluten free kids main instead.',
      },
      {
        q: 'Is the kids mac and cheese filling?',
        a: 'It is the most filling kids main we list, thanks to the cheese sauce. With two sides, it suits hungry children well at dinner.',
      },
    ],
  },

  'nandino-little-pitta': {
    h1: "Nando's Nandino Little Pitta Price and Calories",
    keyword: "Nando's Nandino Little Pitta",
    secondary: [],
    intro:
      "Parents often want a kids main that is easy to hold and less messy. A Nando's Nandino Little Pitta is listed at £6.95 as a Nandinos set meal. It is a mini toasted pitta with flame grilled chicken and lettuce, at 302 kcal. See all kids mains on our [full Nando's menu](/) page.",
    sections: [
      {
        h: 'Little Pitta Price and Set Meal',
        p: [
          'This pitta shares the same set price as every other Nandinos main on our data. Two sides plus a drink or dessert come with it, our menu data shows.',
          'Branch sets can differ slightly, so confirm the details in the app. The table compares the pitta with two other kids mains on calories.',
        ],
        table: {
          head: KIDS_TABLE_HEAD,
          rows: [
            ['Nandino Little Pitta', '£6.95', '302 kcal'],
            ['[Nandino Burger](/kids-menu/nandino-burger/)', '£6.95', '285 kcal'],
            ['[Nandino Mac & Cheese](/kids-menu/nandino-mac-cheese/)', '£6.95', '435 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Little Pitta',
        p: [
          'A mini toasted pitta pocket is filled with flame grilled chicken and crisp lettuce. The pocket shape keeps the filling inside, which helps reduce mess at the table.',
          'It is a smaller version of the adult chicken pitta, sized for children under ten. Two sides and a drink or dessert make it a full meal.',
        ],
      },
      {
        h: 'Mild Bastings for the Pitta',
        p: [
          'Our data shows a spice choice for this pitta, limited to the milder kids bastings. Plain...ish suits children who have never tried PERi-PERi flavours before.',
          'Lemon and Herb adds a light citrus taste with very little heat. Ask staff for the gentlest option if your child is sensitive to spice.',
        ],
      },
      {
        h: 'Little Pitta Allergens',
        p: [
          'Our allergen data lists gluten, milk and celery as ingredients in this pitta. Soya traces are also possible because kitchen preparation areas are shared with other dishes.',
          'Children with a dairy or celery allergy should choose a different kids main. Check our [allergen menu](/allergen-menu/) and tell staff about any allergy when ordering.',
        ],
      },
      {
        h: 'Little Pitta or Nandino Burger',
        p: [
          'The [Nandino Burger](/kids-menu/nandino-burger/) has 17 kcal fewer and uses a soft Portuguese roll. The pitta adds lettuce and a toasted pocket that some children prefer.',
          'Both mains use flame grilled chicken breast and share the same set price. Pick the one that matches the bread your child usually likes best at home.',
        ],
      },
      {
        h: 'Sides and Halal Notes for Kids',
        p: [
          '[Spicy Rice](/sides-menu/spicy-rice/) and [Corn on the Cob](/sides-menu/corn-on-the-cob/) are easy side choices for most children. Each side in the set is a regular portion on our data.',
          'Halal chicken depends on the branch, so families should read our [halal guide](/is-nandos-halal/) first. You can order the kids set in branch, in the app or online.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Nandino Little Pitta spicy?',
        a: 'It comes in the mild kids bastings such as Plain...ish or Lemon and Herb. Ask staff for the mildest option if your child avoids heat.',
      },
      {
        q: 'Does the Little Pitta contain dairy?',
        a: 'Yes, our allergen data lists milk as an ingredient in this pitta. Children with a dairy allergy should choose another main such as the wings.',
      },
      {
        q: 'Is the Little Pitta good for toddlers?',
        a: 'The pocket shape makes it easier to hold than a burger. Very young children may still need help cutting it into smaller pieces.',
      },
      {
        q: 'How many calories are in the Little Pitta?',
        a: 'Our data lists 302 kcal for the pitta before any sides. Lighter sides such as corn keep the full kids meal moderate.',
      },
    ],
  },

  'nandino-soft-swirl': {
    h1: "Nando's Nandino Bottomless Soft Swirl Calories",
    keyword: "Nando's Nandino Bottomless Soft Swirl",
    secondary: [],
    intro:
      "Kids usually ask about dessert before the main course has even arrived. A Nando's Nandino Bottomless Soft Swirl is a dessert option within the Nandinos set meal. It is a creamy vanilla frozen yoghurt swirl, at 189 kcal per serving. Browse every other kids dish on our [Nando's UK menu prices](/) page.",
    sections: [
      {
        h: 'Soft Swirl in the Kids Set',
        p: [
          'Our data lists this swirl as included in the Nandinos set meal, priced at £6.95. Families choose either a drink or a dessert as part of that set.',
          'It is not a separately priced kids dessert in our data. Check the app at your branch, as set choices and drink rules can change.',
        ],
        table: {
          head: ['Item', 'Price', 'Calories'],
          rows: [
            ['Nandino Bottomless Soft Swirl', 'In set', '189 kcal'],
            ['[Pip Organic Cloudy Apple Juice](/kids-menu/pip-apple-juice/)', '£2.50', '77 kcal'],
            ['[Pip Pineapple and Mango Smoothie](/kids-menu/pip-pineapple-mango/)', '£2.50', '95 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Soft Swirl',
        p: [
          'It is a creamy vanilla frozen yoghurt, served as a soft swirl from the machine. The word bottomless suggests refills, which usually apply only when dining in.',
          'Our calorie figure is for one serving, so each refill adds roughly the same again. Ask staff how refills work at your branch before your child goes back.',
        ],
      },
      {
        h: 'Soft Swirl Allergens',
        p: [
          'Our allergen data lists milk as the only ingredient allergen in this swirl. No other allergens are flagged as possible traces in our allergen data.',
          'Children with a dairy allergy should choose a drink instead of the dessert. Check our [allergen menu](/allergen-menu/) and ask staff to confirm the current recipe in branch.',
        ],
      },
      {
        h: 'Soft Swirl or a Drink',
        p: [
          'A Pip juice is a lighter choice in the set, at 77 to 95 kcal. The swirl adds a sweet, creamy treat at the end of the meal instead.',
          'Families watching sugar may prefer water or a small juice for younger children. Older children often pick the swirl as their favourite part of the meal.',
        ],
      },
      {
        h: 'Adult Version of the Swirl',
        p: [
          'Adults can order the [Bottomless Soft Swirl Tub](/desserts-menu/bottomless-soft-swirl/) from the dessert menu. Our data lists it at £3.75, priced separately rather than included in a set meal.',
          'The full [kids menu](/kids-menu/) lists every Nandinos main that the swirl can follow. Our [desserts menu](/desserts-menu/) shows cakes and tarts for adults at the table.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the kids soft swirl really bottomless?',
        a: 'The name suggests refills, which usually apply when dining in. Ask staff how refills work at your branch before ordering.',
      },
      {
        q: 'Is the soft swirl vegetarian?',
        a: 'Yes, our dietary data lists the frozen yoghurt swirl as vegetarian. It contains milk, so it is not suitable for vegans or dairy allergies.',
      },
      {
        q: 'Can I buy the soft swirl without a kids meal?',
        a: 'The adult tub is sold on the dessert menu as a separate item. The kids version is part of the Nandinos set meal.',
      },
      {
        q: 'How many calories are in the kids soft swirl?',
        a: 'Our data lists 189 kcal for one serving of the swirl. Each refill adds roughly the same amount again to the total.',
      },
    ],
  },

  'pip-apple-juice': {
    h1: "Pip Organic Cloudy Apple Juice Price and Calories at Nando's",
    keyword: "Pip Organic Cloudy Apple Juice",
    secondary: [],
    intro:
      "Parents often want a drink for children that is not a fizzy soft drink. A Pip Organic Cloudy Apple Juice costs £2.50 on the kids menu in our data. It is a 180ml carton of pure pressed organic apple juice, at 77 kcal. Our [Nando's menu and prices](/) page lists every other drink and kids item.",
    sections: [
      {
        h: 'Apple Juice Price and Set Meal',
        p: [
          'Our data lists the carton at £2.50 when bought on its own. It is also shown as a drink option inside the £6.95 Nandinos set meal.',
          'Branch prices and set choices may vary, so check the app before you order. The table compares it with the other kids drink and the dessert option.',
        ],
        table: {
          head: ['Item', 'Price', 'Calories'],
          rows: [
            ['Pip Organic Cloudy Apple Juice', '£2.50', '77 kcal'],
            ['[Pip Pineapple and Mango Smoothie](/kids-menu/pip-pineapple-mango/)', '£2.50', '95 kcal'],
            ['[Nandino Bottomless Soft Swirl](/kids-menu/nandino-soft-swirl/)', 'In set', '189 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Apple Juice',
        p: [
          'The carton holds 180ml of pure pressed organic cloudy apple juice. Our data describes it as 100 percent juice, with no other drink mixed in.',
          'Cloudy juice keeps more of the apple pulp than clear juice usually does. The small carton size suits children under ten alongside a main meal.',
        ],
      },
      {
        h: 'Calories and Sugar in the Juice',
        p: [
          'At 77 kcal, it is the lightest kids drink option we list. All of its calories come from the natural sugars found in the apples.',
          'Fruit juice still counts towards sugar intake, so water is the lowest sugar choice. One small carton with a meal is a reasonable treat for most children.',
        ],
      },
      {
        h: 'Apple Juice Allergens and Diet',
        p: [
          'No allergens are listed for this juice in our allergen data. It is marked vegan and gluten free on our dietary data as well.',
          'That makes it one of the safest drink choices for children with allergies. Still check our [allergen menu](/allergen-menu/) and confirm with staff if allergies are severe.',
        ],
      },
      {
        h: 'Apple Juice or Smoothie',
        p: [
          'The Pip smoothie costs the same but has 18 kcal more per carton. It blends pineapple and mango for a thicker, tropical taste instead of apple.',
          'Pick the apple juice for a lighter, familiar flavour that most children know. Our [drinks menu](/drinks-menu/) lists soft drinks and juices for the adults too.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Pip apple juice organic?',
        a: 'Yes, our data describes it as pure pressed organic cloudy apple juice. It comes in a small 180ml carton sized for younger children.',
      },
      {
        q: 'Can adults order the Pip apple juice?',
        a: 'It is listed on the kids menu, but adults can usually buy one too. Check the app or ask staff at your local branch first.',
      },
      {
        q: 'Is the apple juice included in the kids meal?',
        a: 'Our data shows it as a drink option within the Nandinos set meal. Check the app, as set choices can vary by branch.',
      },
      {
        q: 'Does the apple juice have added sugar?',
        a: 'Our data describes it as 100 percent pressed apple juice. Its sugar comes from the fruit, but it still counts towards daily sugar.',
      },
    ],
  },

  'pip-pineapple-mango': {
    h1: "Pip Organic Pineapple and Mango Smoothie Price and Calories at Nando's",
    keyword: "Pip Organic Pineapple & Mango Smoothie",
    secondary: [],
    intro:
      "Children who find plain juice boring often enjoy a fruity smoothie with their meal. A Pip Organic Pineapple & Mango Smoothie costs £2.50 on the kids menu. It is a 180ml carton of pressed pineapple and mango, at 95 kcal. See every kids dish on our [Nando's food menu](/) page.",
    sections: [
      {
        h: 'Smoothie Price and Set Meal',
        p: [
          'The carton is listed at £2.50 when you buy it separately. Our data also shows it as a drink option within the £6.95 Nandinos set.',
          'Prices and set contents can differ by branch, so check the app first. The table compares it with the apple juice and the soft swirl dessert.',
        ],
        table: {
          head: ['Item', 'Price', 'Calories'],
          rows: [
            ['Pip Pineapple and Mango Smoothie', '£2.50', '95 kcal'],
            ['[Pip Organic Cloudy Apple Juice](/kids-menu/pip-apple-juice/)', '£2.50', '77 kcal'],
            ['[Nandino Bottomless Soft Swirl](/kids-menu/nandino-soft-swirl/)', 'In set', '189 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Smoothie',
        p: [
          'Pressed pineapple and tropical mango are blended into a smooth, thick fruit drink. It comes in a 180ml carton that is easy for children to hold.',
          'The texture is thicker than juice, which some children find more filling. There is no added dairy listed, so it is not a milkshake at all.',
        ],
      },
      {
        h: 'Calories and Sugar in the Smoothie',
        p: [
          'One carton is slightly higher in calories than the apple juice. The calories come from natural fruit sugars in the pineapple and mango.',
          'Smoothies still count towards daily sugar, so one small carton with a meal is plenty. Water remains the lowest sugar drink for children at any meal of the day.',
        ],
      },
      {
        h: 'Smoothie Allergens and Diet',
        p: [
          'Our allergen data lists no allergens for this smoothie at all. It is marked vegan and gluten free in our dietary data for kids drinks too.',
          'That makes it a good fit for many children with food allergies. For severe allergies, confirm with staff and check our [allergen menu](/allergen-menu/) before ordering.',
        ],
      },
      {
        h: 'Smoothie or Apple Juice',
        p: [
          'The apple juice is the same price and 18 kcal lighter per carton. The smoothie offers a tropical flavour and a thicker texture instead of apple.',
          'Let your child pick the flavour they enjoy most, as both are organic fruit drinks. Adults can browse soft drinks and juices on our [drinks menu](/drinks-menu/) too.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the Pip smoothie contain milk?',
        a: 'No milk is listed in our allergen data for this smoothie. It is made from pressed pineapple and mango fruit only.',
      },
      {
        q: 'Is the Pip smoothie vegan?',
        a: 'Yes, our dietary data marks it as vegan and gluten free. It suits most children with common dietary needs or allergies.',
      },
      {
        q: 'How big is the Pip smoothie carton?',
        a: 'Each carton holds 180ml, the same size as the apple juice. That is a sensible portion for children under ten with a meal.',
      },
      {
        q: 'Can the smoothie be part of a kids meal?',
        a: 'Our data lists it as a drink choice in the Nandinos set meal. Check the app to see which drinks your branch includes.',
      },
      {
        q: 'Is the smoothie sweeter than the apple juice?',
        a: 'It has slightly more calories than the apple juice per carton. Both get their sweetness from fruit rather than added sugar on our data.',
      },
    ],
  },
};
