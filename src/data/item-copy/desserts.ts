import type { ItemCopy } from './types';

// Warm Chocolate Pud and the Vanilla, Chocolate and Coconut Gelados were not on the checked menu,
// so their pages say the price is unconfirmed.
const DESSERT_HEAD = ['Dessert', 'Price', 'Calories'];

export const DESSERT_COPY: Record<string, ItemCopy> = {
  'bottomless-soft-swirl': {
    h1: "Nando's Bottomless Soft Swirl Tub Price and Calories",
    keyword: "Nando's Bottomless Soft Swirl Tub",
    secondary: [],
    intro:
      "Dessert fans often ask whether the bottomless frozen yoghurt really means unlimited refills. Nando's Bottomless Soft Swirl Tub costs £3.75 on our current menu data. It is creamy vanilla frozen yoghurt with dine in refills, at 189 kcal per tub. Our [Nando's menu with prices](/) page lists every other dessert to compare.",
    sections: [
      {
        h: 'Soft Swirl Price',
        p: [
          'Our data lists the tub at this price for diners eating in the restaurant. It costs a little more than a scoop of gelado but less than the cakes.',
          'Refills are part of the deal when you dine in, according to our menu data. The table compares the tub with two other light desserts on the same menu.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Bottomless Soft Swirl Tub', '£3.75', '189 kcal'],
            ['[Vanilla Gelado](/desserts-menu/vanilla-gelado/)', '£3.50', '157 kcal'],
            ['[One Pastel de Nata](/desserts-menu/one-pastel-de-nata/)', '£2.50', '224 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Soft Swirl',
        p: [
          'It is creamy vanilla frozen yoghurt served as a soft swirl from the machine. Diners eating in can go back for refills, which is why it is called bottomless.',
          'Our data lists it as vegetarian and gluten free as served in the tub. Toppings are not listed in our data, so ask staff what your branch offers.',
        ],
      },
      {
        h: 'Soft Swirl Calories and Refills',
        p: [
          'Our calorie figure is for a single tub, before you go back for more. Each refill adds roughly the same again, so totals climb quickly with seconds.',
          'We do not hold a full macro breakdown for the frozen yoghurt yet. Frozen yoghurt is usually lighter than cake, but sugar still adds up over refills.',
        ],
      },
      {
        h: 'Soft Swirl Allergens',
        p: [
          'Our allergen data lists milk as the only ingredient allergen in the swirl. No trace allergens are flagged in our data, though shared machines still need care.',
          'Anyone with a dairy allergy should choose the mango sorbet gelado instead. Check our [allergen menu](/allergen-menu/) and ask staff to confirm the current frozen yoghurt recipe.',
        ],
      },
      {
        h: 'Takeaway and Dine In Rules',
        p: [
          'Unlimited refills apply only when you eat in the restaurant, according to our data. Takeaway and delivery orders cannot include refills, as there is no machine at home.',
          'Ask staff how refills work at your branch before you join the queue again. Some branches may limit refills or change the offer, so check on the day.',
        ],
      },
      {
        h: 'Who the Soft Swirl Suits',
        p: [
          'It suits families and groups who want a light, sweet finish after their chicken. Children under ten get a similar swirl as part of the [Nandinos set](/kids-menu/nandino-soft-swirl/) meal.',
          'Coeliacs may enjoy it too, as our data marks it gluten free. Our [desserts menu](/desserts-menu/) page compares the tub with every cake, tart and gelado.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the soft swirl really bottomless?',
        a: 'Our data says refills are unlimited when you dine in the restaurant. Branch rules can vary, so check with staff on the day.',
      },
      {
        q: 'Can I get the soft swirl as a takeaway?',
        a: 'Our data describes the swirl as a dine in dessert with refills. Check the app to see whether your branch lists it for collection.',
      },
      {
        q: 'Is the soft swirl gluten free?',
        a: 'Yes, our dietary data marks the frozen yoghurt as gluten free. Toppings or cones could change that, so check with staff first.',
      },
      {
        q: 'Is the soft swirl vegan?',
        a: 'No, the frozen yoghurt contains milk, so it is vegetarian only. The mango gelado is the dairy free dessert on our data.',
      },
    ],
  },

  'choc-a-lot-cake': {
    h1: "Nando's Choc-A-Lot Cake Price and Calories",
    keyword: "Nando's Choc-A-Lot Cake",
    secondary: [],
    intro:
      "Chocolate lovers often want one rich dessert that is worth saving room for. A slice of Nando's Choc-A-Lot Cake costs £5.95 at a standard branch outside London. It is a double chocolate sponge layered with thick fudge frosting, at 425 kcal. Our [Nando's prices](/) page lists every other dessert and its calories beside it.",
    sections: [
      {
        h: 'Chocolate Cake Price',
        p: [
          'We confirmed this cake price on the collection menu we checked in December 2026. It shares the top dessert price with the cheesecake and the brownie on that menu.',
          'London, airport and station branches may charge a little more than this standard figure. The table compares the cake with the other two premium desserts we list.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Choc-A-Lot Cake', '£5.95', '425 kcal'],
            ['[Gooey Caramel Cheesecake](/desserts-menu/gooey-caramel-cheesecake/)', '£5.95', '464 kcal'],
            ['[Ultimate Chocolate Brownie](/desserts-menu/ultimate-chocolate-brownie/)', '£5.95', '453 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Chocolate Cake',
        p: [
          'A rich double chocolate sponge is layered with thick chocolate fudge frosting. Every bite is dense and sweet, so many people share one slice between two.',
          'Our data lists the cake as vegetarian, though it is not suitable for vegans. There is no spice or heat, so it suits every member of the family.',
        ],
      },
      {
        h: 'Chocolate Cake Calories',
        p: [
          'The cake is slightly lighter than both the cheesecake and the brownie on our data. We do not hold a full macro breakdown for the cake yet.',
          'Sharing a slice between two people halves the calories for each person. Pairing it with a sugar free drink keeps the total for the meal lower.',
        ],
      },
      {
        h: 'Chocolate Cake Allergens',
        p: [
          'Our allergen data lists milk, eggs, gluten and soya as ingredients in the cake. Tree nut traces are also possible, so nut allergies need extra care with this dessert.',
          'That long list rules it out for vegans, coeliacs and several common allergies. Check our [allergen menu](/allergen-menu/) and speak to staff before you order a slice.',
        ],
      },
      {
        h: 'Chocolate Cake or Brownie',
        p: [
          'The [Ultimate Chocolate Brownie](/desserts-menu/ultimate-chocolate-brownie/) costs the same and is served warm on our data. It has 28 kcal more and a fudgier texture than the layered sponge cake.',
          'Choose the cake for soft sponge and thick frosting in every single slice. Choose the brownie if you prefer a warm, dense and fudgy dessert instead.',
        ],
      },
      {
        h: 'Who the Chocolate Cake Suits',
        p: [
          'It suits chocolate fans and anyone celebrating with a sweet finish to the meal. Two people can share a slice comfortably after a main course each.',
          'Lighter eaters might prefer a [Pastel de Nata](/desserts-menu/one-pastel-de-nata/) at 224 kcal instead. Our [desserts menu](/desserts-menu/) page sets the cake beside every tart and gelado we list.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Choc-A-Lot Cake vegetarian?',
        a: 'Yes, our dietary data lists the chocolate cake as vegetarian. It contains milk and eggs, so it is not suitable for vegans.',
      },
      {
        q: 'Does the chocolate cake contain nuts?',
        a: 'Nuts are not listed as an ingredient, but tree nut traces are possible. Anyone with a nut allergy should speak to staff first.',
      },
      {
        q: 'Can two people share the cake?',
        a: 'Yes, the slice is rich enough for two people after a main course. Sharing also halves the calories for each person at the table.',
      },
      {
        q: 'Is the chocolate cake served warm?',
        a: 'Our data does not say the cake is served warm. The brownie is the warm chocolate dessert listed on our menu data.',
      },
    ],
  },

  'gooey-caramel-cheesecake': {
    h1: "Nando's Gooey Caramel Cheesecake Price and Calories",
    keyword: "Nando's Gooey Caramel Cheesecake",
    secondary: [],
    intro:
      "Cheesecake fans often want to know how rich the caramel version really is. Nando's Gooey Caramel Cheesecake costs £5.95 at a standard branch outside London. It is vanilla cheesecake with salted caramel glaze on a biscuit base, at 464 kcal. Our [Nando's menu UK](/) page lists every other dessert with its price.",
    sections: [
      {
        h: 'Caramel Cheesecake Price',
        p: [
          'This cheesecake price comes from the collection menu we reviewed in December 2026. It costs the same as the chocolate cake and the brownie on that menu.',
          'Prices in London and at travel hubs may be slightly higher than this figure. The table compares the cheesecake with the other premium desserts on calories.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Gooey Caramel Cheesecake', '£5.95', '464 kcal'],
            ['[Choc-A-Lot Cake](/desserts-menu/choc-a-lot-cake/)', '£5.95', '425 kcal'],
            ['[Ultimate Chocolate Brownie](/desserts-menu/ultimate-chocolate-brownie/)', '£5.95', '453 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Caramel Cheesecake',
        p: [
          'A smooth and velvety vanilla cheesecake filling sits on a crunchy biscuit base. Salted caramel glaze is poured over the top for a sweet and salty finish.',
          'Our data lists it as vegetarian, but it is not suitable for vegans. The salty caramel works well after spicy PERi-PERi chicken earlier in the meal.',
        ],
      },
      {
        h: 'Cheesecake Calories',
        p: [
          'It has the most calories of the cake, brownie and cheesecake trio we list. We do not hold a full macro breakdown for the cheesecake yet.',
          'The caramel glaze and biscuit base both add sugar and fat to each slice. Sharing one slice between two people keeps the dessert total more moderate.',
        ],
      },
      {
        h: 'Cheesecake Allergens',
        p: [
          'Our allergen data lists milk, eggs, gluten and soya in this cheesecake. Tree nut traces are possible too, so anyone with a nut allergy should check first.',
          'The biscuit base brings gluten, which rules it out for coeliacs at the table. Read our [allergen menu](/allergen-menu/) and tell staff about allergies before ordering dessert.',
        ],
      },
      {
        h: 'Cheesecake or Chocolate Cake',
        p: [
          'The [Choc-A-Lot Cake](/desserts-menu/choc-a-lot-cake/) costs the same and has 39 kcal fewer on our data. It swaps caramel and vanilla for a rich double chocolate sponge and frosting.',
          'Choose the cheesecake if you like creamy textures and a salted caramel flavour. Choose the chocolate cake if you want a classic, dense chocolate dessert instead.',
        ],
      },
      {
        h: 'Who the Cheesecake Suits',
        p: [
          'It suits anyone who enjoys sweet and salty flavours together after a spicy meal. It also works well as a shared dessert for two at the end.',
          'Dairy free diners should choose the [Mango Gelado](/desserts-menu/mango-gelado/) instead of this cheesecake. Our [desserts menu](/desserts-menu/) page lists every dessert with its price and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the caramel cheesecake vegetarian?',
        a: 'Yes, our dietary data lists the caramel cheesecake as vegetarian. It contains milk and eggs, so vegans should choose the mango gelado.',
      },
      {
        q: 'Is the cheesecake gluten free?',
        a: 'No, the crunchy biscuit base contains gluten according to our data. Coeliacs could look at the gelados, which are marked gluten free.',
      },
      {
        q: 'Is the caramel salted?',
        a: 'Yes, our data describes it as a salted caramel glaze on top. That gives the cheesecake a sweet and slightly salty finish.',
      },
      {
        q: 'Can I share the cheesecake?',
        a: 'Yes, one slice is rich enough for two people after a main course. Ask staff for an extra spoon when you order your dessert.',
      },
    ],
  },

  'one-pastel-de-nata': {
    h1: "Nando's Pastel de Nata Price and Calories",
    keyword: "Nando's One Pastel de Nata",
    secondary: [],
    intro:
      "Many diners want a small sweet bite rather than a full slice of cake. Nando's One Pastel de Nata costs £2.50 at a standard branch outside London. It is a flaky Portuguese custard tart dusted with cinnamon, at 224 kcal. Our [Nando's price list](/) shows every other dessert and its price beside it.",
    sections: [
      {
        h: 'Single Tart Price',
        p: [
          'We confirmed this single tart price on the collection menu we checked in December 2026. It is the cheapest dessert on that menu by a clear margin.',
          'A box of four costs £9.00, saving £1.00 against four single tarts. The table compares the single tart with the box and the toffee apple version.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['One Pastel de Nata', '£2.50', '224 kcal'],
            ['[Four Pastel de Natas](/desserts-menu/four-pastel-de-natas/)', '£9.00', '896 kcal'],
            ['[Toffee Apple Pastel de Nata](/desserts-menu/toffee-apple-pastel-de-nata/)', '£2.75', '228 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Custard Tart',
        p: [
          'Flaky puff pastry holds a rich egg custard filling baked until golden on top. A light dusting of cinnamon finishes the tart in the traditional Portuguese style.',
          'Our data lists the tart as vegetarian, but it contains milk and eggs. It is small enough to enjoy after a full meal without feeling too heavy.',
        ],
      },
      {
        h: 'Custard Tart Calories',
        p: [
          'The tart is one of the lighter desserts we list on the whole menu. We do not hold a full macro breakdown for the custard tart yet.',
          'Two tarts together roughly match one slice of the chocolate cake on calories. One tart after lunch is a sensible treat for most calorie counters.',
        ],
      },
      {
        h: 'Custard Tart Allergens',
        p: [
          'Our allergen data lists milk, eggs and gluten as ingredients in the tart. Soya and tree nut traces are possible from shared preparation and baking areas.',
          'That rules it out for vegans, coeliacs and anyone with an egg allergy. Check our [allergen menu](/allergen-menu/) and confirm with staff if you have any allergy.',
        ],
      },
      {
        h: 'Single Tart or Box of Four',
        p: [
          'The [Four Pastel de Natas](/desserts-menu/four-pastel-de-natas/) box saves money if the table wants several tarts. Each tart in the box costs £2.25, compared with buying them one at a time.',
          'Choose a single tart for a quick sweet bite after your own meal. Choose the box when three or four people want a tart each after dinner.',
        ],
      },
      {
        h: 'Who the Custard Tart Suits',
        p: [
          'It suits anyone who wants a small, traditional Portuguese dessert after chicken. Children often enjoy the sweet custard, though the flaky pastry can get messy.',
          'Try the [Toffee Apple Pastel de Nata](/desserts-menu/toffee-apple-pastel-de-nata/) for a newer twist on this tart. Our [desserts menu](/desserts-menu/) page lists every tart, cake and gelado we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is a Pastel de Nata?',
        a: 'It is a traditional Portuguese custard tart with flaky puff pastry. This version is lightly dusted with ground cinnamon on top.',
      },
      {
        q: 'Is the Pastel de Nata vegetarian?',
        a: 'Yes, our dietary data lists the custard tart as vegetarian. The tart uses milk and eggs, so vegans should choose another dessert.',
      },
      {
        q: 'Is a box of four cheaper?',
        a: 'Yes, the box of four saves £1.00 compared with four single tarts. That works out at £2.25 for each tart in the box.',
      },
      {
        q: 'Is the custard tart served warm?',
        a: 'Our data does not say whether the tart is served warm or cold. Ask staff at your branch if you have a preference.',
      },
    ],
  },

  'four-pastel-de-natas': {
    h1: "Nando's Four Pastel de Natas Box Price and Calories",
    keyword: "Nando's Four Pastel de Natas",
    secondary: [],
    intro:
      "Groups often want a sweet finish that everyone at the table can share. A box of Nando's Four Pastel de Natas costs £9.00 at a standard branch. Four golden Portuguese custard tarts come in one box, at 896 kcal in total. Our [full Nando's menu](/) page lists every other dessert to compare.",
    sections: [
      {
        h: 'Box Price and Savings',
        p: [
          'We confirmed the box price on the collection menu we reviewed in December 2026. Four single tarts would cost £10.00 on that menu, so the box saves £1.00.',
          'That brings the price of each tart down to £2.25 inside the box. The table compares the box with single tarts and the toffee apple box.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Four Pastel de Natas', '£9.00', '896 kcal'],
            ['[One Pastel de Nata](/desserts-menu/one-pastel-de-nata/)', '£2.50', '224 kcal'],
            ['[Toffee Apple Pastel de Nata (box of 4)](/desserts-menu/toffee-apple-pastel-de-nata/)', '£9.00', '912 kcal'],
          ],
        },
      },
      {
        h: 'What Comes in the Box',
        p: [
          'The box holds four golden baked Portuguese custard tarts with flaky puff pastry. Each tart has a rich egg custard filling and a light dusting of cinnamon.',
          'A box makes it easy to share tarts around a table of four. Our data lists the tarts as vegetarian, though they are not vegan.',
        ],
      },
      {
        h: 'Box Calories per Tart',
        p: [
          'Each tart in the box comes to 224 kcal on our data. We do not hold a full macro breakdown for the tarts in the box.',
          'Eating all four alone would add more calories than most chicken mains on the menu. Sharing one tart each keeps the dessert course light for every person at the table.',
        ],
      },
      {
        h: 'Box Allergens',
        p: [
          'Our allergen data lists milk, eggs and gluten in every tart in the box. Traces of soya and tree nuts are possible from the shared baking areas.',
          'Check that nobody at the table has an egg or dairy allergy before sharing. Our [allergen menu](/allergen-menu/) lists the full allergen details for each dessert we cover.',
        ],
      },
      {
        h: 'Classic Box or Toffee Apple Box',
        p: [
          'The [Toffee Apple Pastel de Nata](/desserts-menu/toffee-apple-pastel-de-nata/) is also sold as a box of four. That box costs the same on our data and has 16 kcal more in total.',
          'Choose the classic box for the traditional custard and cinnamon taste everyone knows. Choose the toffee apple box if the table fancies something new and fruitier.',
        ],
      },
      {
        h: 'Who the Box Suits',
        p: [
          'It suits families and groups of four who each want a small dessert. It also works for taking a few tarts home to enjoy later in the day.',
          'Single diners can order [One Pastel de Nata](/desserts-menu/one-pastel-de-nata/) instead of the full box. Our [desserts menu](/desserts-menu/) page lists every dessert with its own price and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many tarts come in the box?',
        a: 'The box holds four Portuguese custard tarts on our menu data. Each tart has flaky pastry and a cinnamon topped custard filling.',
      },
      {
        q: 'Is the box cheaper than single tarts?',
        a: 'Yes, the box saves £1.00 against buying four single tarts separately. Each tart works out at £2.25 when you buy the box.',
      },
      {
        q: 'Can I mix classic and toffee apple tarts?',
        a: 'Our data does not say whether branches allow mixed boxes. Ask staff when ordering, as some branches may be flexible.',
      },
      {
        q: 'Are the tarts vegetarian?',
        a: 'Yes, our dietary data lists the custard tarts in the box as vegetarian. They contain milk and eggs, so vegans should choose the mango gelado.',
      },
    ],
  },

  'toffee-apple-pastel-de-nata': {
    h1: "Nando's Toffee Apple Pastel de Nata Price and Calories",
    keyword: "Nando's Toffee Apple Pastel de Nata",
    secondary: [],
    intro:
      "Custard tart fans often wonder whether the new toffee apple version is worth trying. Nando's Toffee Apple Pastel de Nata costs £2.75 at a standard branch outside London. It adds a layer of caramel apple to the classic tart, at 228 kcal. Our [Nando's UK menu prices](/) page lists every other dessert too.",
    sections: [
      {
        h: 'Toffee Apple Tart Price',
        p: [
          'We confirmed this tart price on the collection menu we checked in December 2026. It costs 25p more than the classic single custard tart on that menu.',
          'A box of four toffee apple tarts is also listed at £9.00 on our data. The table compares the single tart, the box and the classic custard tart.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Toffee Apple Pastel de Nata', '£2.75', '228 kcal'],
            ['Toffee Apple Pastel de Nata (box of 4)', '£9.00', '912 kcal'],
            ['[One Pastel de Nata](/desserts-menu/one-pastel-de-nata/)', '£2.50', '224 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Toffee Apple Tart',
        p: [
          'It starts with the traditional Portuguese custard tart and its flaky puff pastry. A layer of caramel apple is added, giving a fruity, toffee flavour to each bite.',
          'Our data calls this tart a new addition, so its recipe may still change. It is listed as vegetarian on our dietary data for the dessert menu.',
        ],
      },
      {
        h: 'Toffee Apple Tart Calories',
        p: [
          'The new tart has just 4 kcal more than the classic custard tart. We do not hold a full macro breakdown for this newer dessert yet.',
          'A box of four comes to 912 kcal on our data for sharing. One tart each after a meal keeps the dessert course fairly light.',
        ],
      },
      {
        h: 'Toffee Apple Tart Allergens',
        p: [
          'Our allergen data for this new tart says to check ingredients in store. The classic tart lists milk, eggs and gluten, so expect those allergens here too.',
          'Shared kitchen traces are also possible, as with every dessert on the menu. Ask staff for the current allergen sheet and see our [allergen menu](/allergen-menu/) before ordering.',
        ],
      },
      {
        h: 'Toffee Apple or Classic Tart',
        p: [
          'The classic [Pastel de Nata](/desserts-menu/one-pastel-de-nata/) is 25p cheaper and has a cinnamon topping. This version adds a layer of caramel apple for a sweeter, fruitier taste.',
          'Choose the classic tart if you love the traditional custard and cinnamon flavour. Choose the toffee apple tart if you want a newer, more indulgent twist.',
        ],
      },
      {
        h: 'Who the Toffee Apple Tart Suits',
        p: [
          'It suits dessert fans who enjoy fruity toffee flavours after spicy chicken. It also suits anyone wanting a small treat rather than a full slice of cake.',
          'Groups can order the [box of four](/desserts-menu/four-pastel-de-natas/) classic tarts for sharing instead. Our [desserts menu](/desserts-menu/) page compares this tart with every other dessert we list.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Toffee Apple Pastel de Nata new?',
        a: 'Our menu data lists this toffee apple tart as a new addition. New desserts can change, so check the app for the latest details.',
      },
      {
        q: 'Is there a box of four toffee apple tarts?',
        a: 'Yes, our data lists a box of four at £9.00 in total. That box comes to 912 kcal for the four tarts.',
      },
      {
        q: 'Does the toffee apple tart contain nuts?',
        a: 'Our data says to check the ingredients of this new tart in store. Ask staff about nut traces if you have an allergy.',
      },
      {
        q: 'Is the toffee apple tart vegetarian?',
        a: 'Yes, our dietary data lists the toffee apple tart as vegetarian. It is not marked vegan, so plant based diners should choose sorbet.',
      },
    ],
  },

  'warm-chocolate-pud': {
    h1: "Nando's Warm Chocolate Pud Price and Calories",
    keyword: "Nando's Warm Chocolate Pud",
    secondary: [],
    intro:
      "Diners craving a hot pudding often ask whether the chocolate fondant is still sold. Nando's Warm Chocolate Pud is listed at £6.00 in our menu data. The pudding was not on the menu we checked, so confirm it locally first. Our data shows 719 kcal, and our [Nando's menu and prices](/) page lists confirmed desserts.",
    sections: [
      {
        h: 'Chocolate Pud Price and Availability',
        p: [
          'Our December 2026 check of a collection menu outside London did not list this pudding. Our data notes it may be seasonal, so it could return at certain times.',
          'We have not confirmed the pudding price against any current official menu. The table compares it with two confirmed chocolate desserts on that menu.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Warm Chocolate Pud', '£6.00', '719 kcal'],
            ['[Choc-A-Lot Cake](/desserts-menu/choc-a-lot-cake/)', '£5.95', '425 kcal'],
            ['[Ultimate Chocolate Brownie](/desserts-menu/ultimate-chocolate-brownie/)', '£5.95', '453 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Chocolate Pud',
        p: [
          'It is a warm chocolate fondant pudding with a melting centre. Our data describes it as an indulgent finisher for the end of a meal.',
          'The pudding is listed as vegetarian, but it contains milk and eggs. There is no spice or heat, so it suits anyone with a sweet tooth.',
        ],
      },
      {
        h: 'Chocolate Pud Calories and Macros',
        p: [
          'This is the highest calorie dessert we list, with 37.4g of fat per pudding. Carbs reach 84.4g, with 3.8g of fibre in the same warm pudding.',
          'Protein comes to 10.1g, while salt stays low at just 0.7g per serving. Sharing one pudding between two people keeps the dessert total more reasonable.',
        ],
      },
      {
        h: 'Chocolate Pud Allergens',
        p: [
          'Our allergen data lists gluten, milk and eggs as ingredients in the pudding. Soya and tree nut traces are possible from shared preparation in the kitchen.',
          'Because the pudding is unconfirmed, ask staff for the current allergen sheet first. Our [allergen menu](/allergen-menu/) shows allergens for the confirmed desserts on the menu.',
        ],
      },
      {
        h: 'Confirmed Chocolate Alternatives',
        p: [
          'The [Ultimate Chocolate Brownie](/desserts-menu/ultimate-chocolate-brownie/) is confirmed and served warm on our data. It has 266 kcal fewer than the pudding and costs 5p less on our data.',
          'The [Choc-A-Lot Cake](/desserts-menu/choc-a-lot-cake/) is another confirmed chocolate dessert on the current menu. Both are good picks if your local branch no longer sells the warm pudding.',
        ],
      },
      {
        h: 'Who the Chocolate Pud Suits',
        p: [
          'It suits chocolate lovers who want a warm, rich pudding to finish the meal. Two people can share it easily after a main course and sides each.',
          'Check the app before you visit, as the pudding may be seasonal. Our [desserts menu](/desserts-menu/) page lists every dessert we hold, confirmed or not.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Warm Chocolate Pud still on the menu?',
        a: 'We did not find the pudding on the December 2026 collection menu we checked. Our data suggests it may return seasonally, so check the app.',
      },
      {
        q: 'Is the chocolate pudding vegetarian?',
        a: 'Yes, our dietary data lists the warm pudding as vegetarian on the menu. Milk and eggs in the recipe mean vegans should pick the mango sorbet.',
      },
      {
        q: 'How many calories are in the chocolate pud?',
        a: 'Our data lists 719 kcal for one pudding, the highest of any dessert. Sharing it between two people roughly halves that figure for each.',
      },
      {
        q: 'Is the pudding gluten free?',
        a: 'No, our allergen data lists gluten as an ingredient in the pudding. Coeliacs could choose a gelado, which our data marks gluten free.',
      },
    ],
  },

  'vanilla-gelado': {
    h1: "Nando's Vanilla Gelado Price and Calories",
    keyword: "Nando's Vanilla Gelado",
    secondary: [],
    intro:
      "Diners wanting a light, cold dessert often look at the ice cream tubs first. Nando's Vanilla Gelado is listed at £3.50 in our menu data. Gelados were not on the menu we checked, so confirm them at your branch. Our data shows 157 kcal, and our [Nando's food menu](/) page lists confirmed desserts.",
    sections: [
      {
        h: 'Vanilla Gelado Price and Availability',
        p: [
          'Our December 2026 menu check did not include the gelado range at that branch. The price we hold may have changed, so search the app before you visit.',
          'Gelados were cheaper than the cakes and brownie on our older menu data. The table compares the vanilla tub with the other gelado flavours we hold.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Vanilla Gelado', '£3.50', '157 kcal'],
            ['[Chocolate Gelado](/desserts-menu/chocolate-gelado/)', '£3.50', '139 kcal'],
            ['[Mango Gelado](/desserts-menu/mango-gelado/)', '£3.95', '93 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Vanilla Gelado',
        p: [
          'It is a smooth artisan ice cream made with Madagascan vanilla bean. It comes in a small tub, which makes it easy to eat or share.',
          'Our data lists the vanilla tub as vegetarian and gluten free as served. There is no spice, so it cools things down after hot PERi-PERi chicken.',
        ],
      },
      {
        h: 'Calories in the Vanilla Tub',
        p: [
          'A tub is one of the lighter desserts we list on the menu. We do not hold a full macro breakdown for this vanilla tub yet.',
          'It has fewer calories than a single custard tart on our data. That makes it a sensible choice if you want something sweet but light.',
        ],
      },
      {
        h: 'Vanilla Tub Allergens',
        p: [
          'Our allergen data lists milk as an ingredient in the vanilla ice cream. Egg, soya and tree nut traces are possible, so check the batch in store.',
          'Dairy free diners should choose the mango sorbet flavour instead of this tub. Ask staff about the current batch and see our [allergen menu](/allergen-menu/) for more detail.',
        ],
      },
      {
        h: 'Vanilla Tub or Soft Swirl',
        p: [
          'The [Bottomless Soft Swirl Tub](/desserts-menu/bottomless-soft-swirl/) costs a little more and offers refills when dining in. It has 32 kcal more per serving than the vanilla tub on our data.',
          'Choose the vanilla tub for a richer artisan ice cream without refills. Choose the soft swirl if you plan to go back for seconds in branch.',
        ],
      },
      {
        h: 'Who the Vanilla Tub Suits',
        p: [
          'It suits coeliacs, children and anyone wanting a simple, cold dessert after chicken. It is also light enough to enjoy after a large platter with friends.',
          'Check the app first, as the gelado range may not be at every branch. Our [desserts menu](/desserts-menu/) page lists every gelado flavour we hold with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the vanilla gelado gluten free?',
        a: 'Yes, our dietary data marks the vanilla tub as gluten free. Ask staff about the batch, as traces of other allergens are possible.',
      },
      {
        q: 'Is gelado the same as ice cream?',
        a: 'Gelado is simply the Portuguese word for ice cream or a frozen dessert. This vanilla version is described as an artisan ice cream on our data.',
      },
      {
        q: 'Is the vanilla gelado still sold?',
        a: 'The gelado range was missing from the menu we checked in December 2026. A few branches may still stock it, so look in the app before visiting.',
      },
      {
        q: 'Is the vanilla gelado vegan?',
        a: 'No, it contains milk, so it is vegetarian rather than vegan. The mango sorbet gelado is the dairy free choice on our data.',
      },
    ],
  },

  'mango-gelado': {
    h1: "Nando's Mango Gelado Price and Calories",
    keyword: "Nando's Mango Gelado",
    secondary: [],
    intro:
      "Dairy free diners often struggle to find a dessert they can enjoy safely. Nando's Mango Gelado costs £3.95 at a standard branch outside London. It is a refreshing Alphonso mango sorbet with a dairy free recipe, at 93 kcal. Our [Nando's menu prices](/) page lists every other dessert for you to compare.",
    sections: [
      {
        h: 'Mango Gelado Price',
        p: [
          'We confirmed this mango sorbet price on the collection menu we checked in December 2026. It costs 45p more than the other gelado flavours listed in our data.',
          'It is still one of the cheaper desserts compared with the cakes and brownie. The table compares the mango tub with two other light dessert options.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Mango Gelado', '£3.95', '93 kcal'],
            ['[Vanilla Gelado](/desserts-menu/vanilla-gelado/)', '£3.50', '157 kcal'],
            ['[Bottomless Soft Swirl Tub](/desserts-menu/bottomless-soft-swirl/)', '£3.75', '189 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Mango Sorbet',
        p: [
          'It is a sorbet made with tropical Alphonso mango for a fresh, fruity taste. The recipe is dairy free, which makes it different from the other gelados.',
          'Our data lists it as vegan and gluten free as served in the tub. It is a cooling, refreshing finish after hot PERi-PERi chicken.',
        ],
      },
      {
        h: 'Lowest Calorie Dessert',
        p: [
          'This sorbet is the lightest dessert we list on the whole menu. We do not hold a full macro breakdown for the mango sorbet yet.',
          'Sorbets usually contain sugar but very little fat, unlike cream based ice cream. It suits calorie counters who still want something sweet after their main meal.',
        ],
      },
      {
        h: 'Mango Sorbet Allergens',
        p: [
          'Our allergen data lists no ingredient allergens because the recipe is dairy free. Milk, egg and tree nut traces are still possible from shared equipment.',
          'Strict vegans and anyone with a severe milk allergy should check with staff first. Our [allergen menu](/allergen-menu/) lists trace warnings for every dessert we cover.',
        ],
      },
      {
        h: 'Mango Sorbet or Vanilla Tub',
        p: [
          'The [Vanilla Gelado](/desserts-menu/vanilla-gelado/) is cheaper on our older data but contains milk from the cream. It has 64 kcal more than the mango sorbet per tub.',
          'Choose the mango sorbet if you avoid dairy or want the lightest dessert. Choose the vanilla tub for a classic, creamy ice cream instead of sorbet.',
        ],
      },
      {
        h: 'Who the Mango Sorbet Suits',
        p: [
          'It suits vegans, coeliacs and anyone avoiding dairy at the end of a meal. Children often enjoy the sweet mango flavour after a mild chicken dish.',
          'It is also a smart choice for anyone counting calories on a night out. Our [desserts menu](/desserts-menu/) page sets the mango tub beside every cake and tart.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Mango Gelado vegan?',
        a: 'Yes, our dietary data lists the mango sorbet as vegan and gluten free. Traces of milk and eggs are possible, so strict vegans should ask staff.',
      },
      {
        q: 'Is the mango gelado dairy free?',
        a: 'Yes, our menu data describes the mango sorbet recipe as dairy free. Shared equipment means small milk traces are still possible in branch.',
      },
      {
        q: 'Is it the lightest dessert?',
        a: 'Yes, it has the fewest calories of any dessert we list right now. It suits anyone wanting a sweet finish without many calories.',
      },
      {
        q: 'Why does mango cost more than other gelados?',
        a: 'Our data lists it 45p higher than the other flavours. We do not know the reason, so check the app for current prices.',
      },
    ],
  },

  'chocolate-gelado': {
    h1: "Nando's Chocolate Gelado Price and Calories",
    keyword: "Nando's Chocolate Gelado",
    secondary: [],
    intro:
      "Chocolate fans who want something lighter than cake often look at the gelado tubs. Nando's Chocolate Gelado is listed at £3.50 in our menu data. The gelado range was absent from the menu we checked, so confirm it locally. Our data shows 139 kcal, and our [Nando's menu with prices](/) lists confirmed desserts.",
    sections: [
      {
        h: 'Chocolate Tub Price and Availability',
        p: [
          'The gelado range did not appear on the collection menu we checked in December 2026. So the price we hold for this chocolate tub is unconfirmed for now.',
          'Some branches may still sell gelados, so search the app before you travel. The table compares the chocolate tub with the cake and the vanilla flavour.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Chocolate Gelado', '£3.50', '139 kcal'],
            ['[Choc-A-Lot Cake](/desserts-menu/choc-a-lot-cake/)', '£5.95', '425 kcal'],
            ['[Vanilla Gelado](/desserts-menu/vanilla-gelado/)', '£3.50', '157 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Chocolate Tub',
        p: [
          'It is a rich ice cream made with Belgian cocoa and served in a tub. Our data describes it as a dairy gelado, unlike the mango sorbet flavour.',
          'This chocolate tub is listed as vegetarian and gluten free in our data. Our data also mentions a possible dairy free batch, so ask staff in branch.',
        ],
      },
      {
        h: 'Chocolate Tub Calories',
        p: [
          'The chocolate tub has 18 kcal fewer than the vanilla flavour on our data. We do not hold a full macro breakdown for this chocolate tub yet.',
          'It has far fewer calories than the chocolate cake or the warm brownie. That makes it a lighter way to enjoy chocolate after a filling meal.',
        ],
      },
      {
        h: 'Chocolate Tub Allergens',
        p: [
          'Our allergen data lists milk in the standard chocolate gelado recipe we hold. Soya and tree nut traces are possible from shared equipment in the kitchen.',
          'Ask staff whether a dairy free batch is available if you avoid milk. Check our [allergen menu](/allergen-menu/) before ordering if anyone has a food allergy.',
        ],
      },
      {
        h: 'Chocolate Tub or Chocolate Cake',
        p: [
          'The [Choc-A-Lot Cake](/desserts-menu/choc-a-lot-cake/) is confirmed on the current menu and costs more. It has 286 kcal more than this tub on our nutrition data.',
          'Choose the tub for a light, cold chocolate treat after spicy PERi-PERi chicken. Choose the cake for a rich, filling dessert to share with a friend.',
        ],
      },
      {
        h: 'Who the Chocolate Tub Suits',
        p: [
          'It suits chocolate fans, coeliacs and anyone wanting a light, cold dessert. Children usually enjoy a small tub of chocolate ice cream after their meal.',
          'Check the app first, since the gelado range may not be sold everywhere. Our [desserts menu](/desserts-menu/) page compares every chocolate dessert we hold on price.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the chocolate gelado dairy free?',
        a: 'The standard recipe contains milk according to our allergen data. Our data mentions a possible dairy free batch, so ask staff.',
      },
      {
        q: 'Is the chocolate gelado gluten free?',
        a: 'Yes, our dietary data marks the chocolate tub as gluten free. Traces of soya and tree nuts are still possible in branch.',
      },
      {
        q: 'Is the chocolate gelado still available?',
        a: 'It was not on the December 2026 collection menu that we checked. Some branches may still stock it, so check the app first.',
      },
      {
        q: 'Which is lighter, chocolate or vanilla gelado?',
        a: 'The chocolate tub is slightly lighter by 18 kcal on our data. Both are among the lightest desserts we list on the menu.',
      },
    ],
  },

  'coconut-gelado': {
    h1: "Nando's Coconut Gelado Price and Calories",
    keyword: "Nando's Coconut Gelado",
    secondary: [],
    intro:
      "Diners who love tropical flavours often ask about the coconut gelado on the menu. Nando's Coconut Gelado is listed at £3.50 in our older menu data. It is a creamy roasted coconut milk gelado, at 157 kcal per small tub. See confirmed desserts on our [Nando's prices](/) page, as gelados are unconfirmed.",
    sections: [
      {
        h: 'Coconut Tub Price and Availability',
        p: [
          'We did not find the gelado range on the collection menu checked in December. That means the coconut tub price on our data remains unconfirmed for now.',
          'A few branches may still offer gelados, so look in the app before visiting. The table compares the coconut tub with the mango and vanilla flavours.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Coconut Gelado', '£3.50', '157 kcal'],
            ['[Mango Gelado](/desserts-menu/mango-gelado/)', '£3.95', '93 kcal'],
            ['[Vanilla Gelado](/desserts-menu/vanilla-gelado/)', '£3.50', '157 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Coconut Tub',
        p: [
          'It is a creamy gelado made with roasted coconut milk for a tropical taste. Roasting the coconut gives the gelado a deeper and richer flavour overall.',
          'Our data lists it as vegetarian and gluten free, but not as vegan. It cools things down nicely after a hot PERi-PERi basting on chicken.',
        ],
      },
      {
        h: 'Coconut Tub Calories',
        p: [
          'It has exactly the same calories as the vanilla flavour on our current data. We do not hold a full macro breakdown for the coconut tub yet.',
          'Coconut milk adds richness, so it is creamier than the mango sorbet option. It still has far fewer calories than any of the cakes we list.',
        ],
      },
      {
        h: 'Coconut Tub Allergens',
        p: [
          'Our allergen data says to check the ingredients of this gelado in store. Milk, soya and tree nut traces are possible from shared equipment.',
          'Anyone with a coconut sensitivity should avoid this flavour and choose another dessert. Ask staff for the current allergen sheet and check our [allergen menu](/allergen-menu/) too.',
        ],
      },
      {
        h: 'Coconut or Mango',
        p: [
          'The [Mango Gelado](/desserts-menu/mango-gelado/) is dairy free and lighter on our current data. It costs 45p more but suits vegans better than the coconut tub.',
          'Choose the coconut tub for a creamy, tropical dessert with a roasted flavour. Choose mango for a lighter, fruity sorbet that contains no dairy at all.',
        ],
      },
      {
        h: 'Who the Coconut Tub Suits',
        p: [
          'It suits coeliacs and anyone who enjoys tropical flavours after spicy chicken. It also offers a creamy option for people tired of vanilla and chocolate.',
          'Check the app before visiting, since gelados may not be sold at every branch. Our [desserts menu](/desserts-menu/) page lists all four gelado flavours with prices and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the coconut gelado vegan?',
        a: 'Our dietary data lists the coconut tub as vegetarian rather than vegan. Milk traces are possible, so vegans should choose the mango sorbet instead.',
      },
      {
        q: 'Is the coconut gelado dairy free?',
        a: 'Our data does not confirm that the recipe is dairy free. Ask staff to check the ingredients in store before you order.',
      },
      {
        q: 'Is the coconut gelado gluten free?',
        a: 'Yes, our dietary data marks the coconut tub as gluten free. Coeliacs should still tell staff about their needs in branch.',
      },
      {
        q: 'Is the coconut gelado still sold?',
        a: 'Our December 2026 menu check did not find any gelado flavours. Some branches may still sell them, so check the app first.',
      },
    ],
  },

  'ultimate-chocolate-brownie': {
    h1: "Nando's Ultimate Chocolate Brownie Price and Calories",
    keyword: "Nando's Ultimate Chocolate Brownie",
    secondary: [],
    intro:
      "Brownie fans often want a warm chocolate dessert that feels like a proper weekend treat. Nando's Ultimate Chocolate Brownie costs £5.95 at a standard branch outside London. It is a fudgy dark chocolate brownie served warm, at 453 kcal on our data. Every other dessert appears on our [Nando's menu UK](/) page with prices.",
    sections: [
      {
        h: 'Brownie Price',
        p: [
          'This brownie price comes from the collection menu we reviewed in December 2026. It shares the top dessert price with the chocolate cake and the cheesecake.',
          'London, airport and station branches may charge slightly more than this standard price. The table compares the brownie with the cake and the unconfirmed warm pudding.',
        ],
        table: {
          head: DESSERT_HEAD,
          rows: [
            ['Ultimate Chocolate Brownie', '£5.95', '453 kcal'],
            ['[Choc-A-Lot Cake](/desserts-menu/choc-a-lot-cake/)', '£5.95', '425 kcal'],
            ['[Warm Chocolate Pud (unconfirmed)](/desserts-menu/warm-chocolate-pud/)', '£6.00', '719 kcal'],
          ],
        },
      },
      {
        h: 'What Is in the Brownie',
        p: [
          'It is a fudgy dark chocolate brownie served warm from the kitchen. It has more calories than the chocolate cake, so it is the heavier choice.',
          'Our data lists the brownie as vegetarian, though it is not vegan. There is no spice, so it is a sweet way to cool down after chicken.',
        ],
      },
      {
        h: 'Brownie Calories',
        p: [
          'The brownie has 28 kcal more than the chocolate cake on our data. We do not hold a full macro breakdown for the brownie yet.',
          'Sharing it between two people brings each portion down to about 227 kcal. That is very close to the calories in one Portuguese custard tart on our data.',
        ],
      },
      {
        h: 'Brownie Allergens',
        p: [
          'Our allergen data lists gluten, eggs, milk and soya as ingredients in the brownie. Tree nut traces are also possible from shared baking and preparation areas.',
          'That rules it out for vegans, coeliacs and anyone with egg or dairy allergies. Use our [allergen menu](/allergen-menu/) and speak to staff before ordering this dessert.',
        ],
      },
      {
        h: 'Brownie or Chocolate Cake',
        p: [
          'The [Choc-A-Lot Cake](/desserts-menu/choc-a-lot-cake/) costs the same and has a soft, frosted chocolate sponge. It has 28 kcal fewer and a lighter, softer texture than the brownie.',
          'Choose the brownie for a warm, fudgy dessert with a dense centre. Choose the cake for layers of sponge and thick frosting in every slice.',
        ],
      },
      {
        h: 'Who the Brownie Suits',
        p: [
          'It suits chocolate lovers who want something warm to finish the meal. Two people can share it comfortably after a main course and sides each.',
          'If the warm pudding is unavailable, the brownie is the closest confirmed alternative. Our [desserts menu](/desserts-menu/) page lists every warm and cold dessert we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the brownie served warm?',
        a: 'Yes, our menu data describes the brownie as served warm. That makes it the main warm dessert on the confirmed menu.',
      },
      {
        q: 'Is the Ultimate Chocolate Brownie vegetarian?',
        a: 'Yes, our dietary data lists the warm brownie as vegetarian on the menu. Eggs and milk are listed ingredients, so it is not suitable for vegans.',
      },
      {
        q: 'Does the brownie contain nuts?',
        a: 'Nuts are not listed as an ingredient in the brownie on our data. Tree nut traces are possible, so tell staff about any nut allergy.',
      },
      {
        q: 'Can I share the brownie?',
        a: 'Yes, it is rich enough for two people after a main course. Ask staff for an extra spoon so everyone can try some.',
      },
    ],
  },
};
