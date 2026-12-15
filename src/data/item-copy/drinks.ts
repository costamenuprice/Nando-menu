import type { ItemCopy } from './types';

// Soft drinks. Bottomless drink prices and the Northern Ireland and Scotland drinks were not on the
// checked menu, so those pages say the price is unconfirmed. Alcohol lives in alcohol.ts.
const DRINK_HEAD = ['Drink', 'Price', 'Calories'];

export const DRINK_COPY: Record<string, ItemCopy> = {
  'bottomless-coca-cola': {
    h1: "Nando's Bottomless Coca-Cola Price and Calories",
    keyword: "Nando's Bottomless Coca-Cola",
    secondary: [],
    intro:
      "Diners often ask whether they can still get unlimited refills of full sugar cola. Nando's Bottomless Coca-Cola is listed at £3.95 in our older menu data. That price was not on the menu we checked, so treat it as unconfirmed. Our data shows 126 kcal per glass, and our [full Nando's menu](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Full Sugar Refills May Have Ended',
        p: [
          'The official Gatwick menu from June 2026 says unlimited full sugar Coca-Cola Classic has ended. It links the change to the UK rules on foods high in sugar.',
          'Our December 2026 branch check did not list a refill price for any soft drink. Ask staff whether your branch still pours full sugar cola from the fountain.',
        ],
      },
      {
        h: 'Cola Refill Price in Our Data',
        p: [
          'Our older data prices the refill cola the same as the zero sugar refills. We have not confirmed that cola figure against any current official menu.',
          'The table compares the full sugar cola with the two zero sugar colas. All three figures are for a single dine in glass with refills.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Bottomless Coca-Cola', '£3.95', '126 kcal'],
            ['[Bottomless Diet Coke](/drinks-menu/bottomless-diet-coke/)', '£3.95', '1 kcal'],
            ['[Bottomless Coke Zero](/drinks-menu/bottomless-coke-zero/)', '£3.95', '1 kcal'],
          ],
        },
      },
      {
        h: 'Sugar and Calories in Each Glass',
        p: [
          'Our calorie figure covers a single glass, so every refill adds the same again. Three glasses of full sugar cola can add more calories than a side of slaw.',
          'Zero sugar colas have almost no calories, which is why many diners switch to them. Our data lists no full macro breakdown for the fountain cola.',
        ],
      },
      {
        h: 'Cola Allergens and Diet',
        p: [
          'Our allergen data lists no ingredient allergens for the fountain cola. It is marked vegan and gluten free as served from the soft drink machine.',
          'Cola contains caffeine, so it may not suit young children or diners who are pregnant. Check our [allergen menu](/allergen-menu/) for details on every drink we list.',
        ],
      },
      {
        h: 'Zero Sugar Refill Alternatives',
        p: [
          'Where full sugar refills have stopped, Diet Coke and Coke Zero are the closest swaps. Both keep the cola taste with almost no sugar at all.',
          'Fanta Zero and Sprite Zero are other zero sugar refill choices in our data. Our [drinks menu](/drinks-menu/) page lists every soft drink with prices and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is bottomless full sugar Coca-Cola still available?',
        a: 'The official June 2026 Gatwick menu says it is no longer offered. Ask staff at your branch, as local menus can differ.',
      },
      {
        q: 'Why did full sugar refills stop?',
        a: 'That Gatwick menu links the change to UK rules on foods high in sugar. Zero sugar refills are not affected by those rules, according to that menu.',
      },
      {
        q: 'Can I take bottomless cola away?',
        a: 'Our data describes refills as a dine in offer at the drinks machine. Takeaway orders usually come with a single cup or bottle.',
      },
      {
        q: 'Is the fountain cola vegan?',
        a: 'Our dietary data marks the fountain cola as vegan and gluten free. Check the drinks machine label in branch for the latest details.',
      },
    ],
  },

  'bottomless-diet-coke': {
    h1: "Nando's Bottomless Diet Coke Price and Calories",
    keyword: "Nando's Bottomless Diet Coke",
    secondary: [],
    intro:
      "Diet cola fans often ask whether unlimited refills are still part of a meal. Nando's Bottomless Diet Coke is listed at £3.95 in our menu data. Refill prices were not on the menu we checked, so confirm in branch. Each glass has just 1 kcal, and our [Nando's UK menu prices](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Diet Cola Refill Price',
        p: [
          'Our December 2026 collection menu check did not show prices for dine in refills. The figure we hold comes from older data, so it may have changed.',
          'Our data shows the same price for every refill drink on the fountain. The table compares the diet cola with the other cola refills we hold.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Bottomless Diet Coke', '£3.95', '1 kcal'],
            ['[Bottomless Coke Zero](/drinks-menu/bottomless-coke-zero/)', '£3.95', '1 kcal'],
            ['[Bottomless Coca-Cola](/drinks-menu/bottomless-coca-cola/)', '£3.95', '126 kcal'],
          ],
        },
      },
      {
        h: 'How Diet Coke Refills Work',
        p: [
          'You buy one glass and refill it from the drinks machine while you eat in. Our data describes the refills as unlimited for diners staying in the restaurant.',
          'Refill rules may vary by branch, so ask staff how it works locally. Takeaway and delivery orders do not include refills from the machine.',
        ],
      },
      {
        h: 'Almost Zero Calories',
        p: [
          'Diet cola has almost no calories, so refills barely change your meal total. Sweeteners replace the sugar found in the full sugar cola on the menu.',
          'That makes it a popular choice for diners counting calories with their chicken. Our data does not hold a full macro breakdown for the fountain drink.',
        ],
      },
      {
        h: 'Diet Cola Allergens and Caffeine',
        p: [
          'Our allergen data flags no ingredient allergens in the fountain diet cola. It is marked vegan and gluten free in our dietary data for drinks.',
          'Diet cola contains caffeine and sweeteners, which some diners prefer to limit or avoid. See our [allergen menu](/allergen-menu/) and check the machine label for full ingredients.',
        ],
      },
      {
        h: 'Diet Coke or Coke Zero',
        p: [
          'The [Bottomless Coke Zero](/drinks-menu/bottomless-coke-zero/) costs the same and has the same calories in our data. Coke Zero aims to taste closer to classic cola than diet cola does.',
          'Pick whichever taste you prefer, as both are free from sugar. Our [drinks menu](/drinks-menu/) page lists every refill drink and bottled drink we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many calories are in a Diet Coke refill?',
        a: 'Our data lists just 1 kcal for each glass of diet cola. Refills add almost nothing to your total for the meal.',
      },
      {
        q: 'Are Diet Coke refills still offered?',
        a: 'The official Gatwick menu from June 2026 only ended full sugar cola refills. Ask staff to confirm which refills your local branch still offers today.',
      },
      {
        q: 'Is the diet cola vegan?',
        a: 'Our dietary data marks the diet cola as vegan and gluten free. Check the drinks machine label in branch for the latest ingredients.',
      },
      {
        q: 'Does Diet Coke contain caffeine?',
        a: 'Yes, diet cola contains caffeine like the full sugar version does. Choose a cloudy lemonade or bottled water if you avoid caffeine.',
      },
    ],
  },

  'bottomless-coke-zero': {
    h1: "Nando's Bottomless Coke Zero Price and Calories",
    keyword: "Nando's Bottomless Coke Zero",
    secondary: [],
    intro:
      "Diners who want classic cola taste without sugar often reach for Coke Zero refills. Nando's Bottomless Coke Zero is listed at £3.95 in our older menu data. We could not confirm refill prices on the menu we checked. A glass has 1 kcal, and our [Nando's menu and prices](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Coke Zero Refill Price',
        p: [
          'The collection menu we reviewed in December 2026 did not include dine in refill prices. Our figure comes from older data and may not match your branch.',
          'Every refill drink in our data shares the same price for a glass. The table compares Coke Zero with two other zero sugar refill drinks.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Bottomless Coke Zero', '£3.95', '1 kcal'],
            ['[Bottomless Fanta Zero](/drinks-menu/bottomless-fanta-zero/)', '£3.95', '9 kcal'],
            ['[Bottomless Sprite Zero](/drinks-menu/bottomless-sprite-zero/)', '£3.95', '3 kcal'],
          ],
        },
      },
      {
        h: 'What Coke Zero Tastes Like',
        p: [
          'Coke Zero is made to taste close to classic cola but without any sugar. Sweeteners give it sweetness, while the fizz and cola flavour stay familiar.',
          'It pairs well with spicy chicken, as the cold fizz cools your mouth down. Many diners pick it when full sugar cola refills are not available.',
        ],
      },
      {
        h: 'Zero Sugar Calories',
        p: [
          'A glass of Coke Zero adds almost no calories to your meal at all. You can refill several times without making a real difference to your total.',
          'That makes it a smart drink for anyone tracking calories or sugar intake. Our data does not include a fuller nutrition breakdown for the drink.',
        ],
      },
      {
        h: 'Coke Zero Allergens and Caffeine',
        p: [
          'No ingredient allergens are flagged for Coke Zero in our allergen data. It is listed as vegan and gluten free on our dietary data for drinks.',
          'The drink contains caffeine and sweeteners, so check the label if you limit either. Our [allergen menu](/allergen-menu/) covers every drink and dish we list.',
        ],
      },
      {
        h: 'Who Coke Zero Suits',
        p: [
          'It suits cola lovers who want the classic taste without sugar or calories. It also suits diners staying a while and planning to refill more than once.',
          'Children may prefer a caffeine free refill such as Fanta Zero or Sprite Zero. Our [drinks menu](/drinks-menu/) page compares every soft drink we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Coke Zero the same as Diet Coke?',
        a: 'Both are sugar free colas, but Coke Zero aims to taste more like classic cola. They have exactly the same calories per glass in our menu data.',
      },
      {
        q: 'Are Coke Zero refills unlimited?',
        a: 'Our data describes refills as unlimited while you dine in. Ask staff whether your branch still offers refills from the drinks machine.',
      },
      {
        q: 'Does Coke Zero contain caffeine?',
        a: 'Yes, Coke Zero contains caffeine just like the other colas on the fountain. Fanta Zero or Sprite Zero are caffeine free refill choices.',
      },
      {
        q: 'Can I get Coke Zero with a takeaway?',
        a: 'Takeaway orders do not include refills from the drinks machine. Check the app to see which bottled drinks your branch offers for collection.',
      },
    ],
  },

  'bottomless-fanta-zero': {
    h1: "Nando's Bottomless Fanta Zero Price and Calories",
    keyword: "Nando's Bottomless Fanta Zero",
    secondary: [],
    intro:
      "Diners who prefer orange fizz to cola often ask about the Fanta refills. Nando's Bottomless Fanta Zero is listed at £3.95 in our older menu data. Refill prices were not shown on the menu we checked, so confirm locally. Our data shows 9 kcal per glass, and our [Nando's food menu](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Orange Refill Price',
        p: [
          'We did not find refill prices on the collection menu we checked in December 2026. The figure in our data is older and may differ at your branch.',
          'All refill drinks share one price in our data for a single glass. The table compares this orange refill with the other zero sugar refills.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Bottomless Fanta Zero', '£3.95', '9 kcal'],
            ['[Bottomless Sprite Zero](/drinks-menu/bottomless-sprite-zero/)', '£3.95', '3 kcal'],
            ['[Bottomless Coke Zero](/drinks-menu/bottomless-coke-zero/)', '£3.95', '1 kcal'],
          ],
        },
      },
      {
        h: 'What Fanta Zero Tastes Like',
        p: [
          'It is a crisp, sugar free orange soda with a bright and fruity fizz. The orange flavour is lighter than juice and works well with spicy chicken.',
          'Many children prefer it to cola because it is sweet and caffeine free. It also suits adults who want something fruity without any added sugar.',
        ],
      },
      {
        h: 'Fanta Zero Calories',
        p: [
          'A glass has a few calories, but still far fewer than any juice or quencher. Refills add little to your meal total, even after several glasses.',
          'Sweeteners replace sugar, which keeps the calories so low in each glass. Our data does not hold a full macro breakdown for this orange refill.',
        ],
      },
      {
        h: 'Fanta Zero Allergens and Diet',
        p: [
          'Our allergen data flags no ingredient allergens for the orange refill. Our dietary data marks the orange refill as vegan and gluten free in branch.',
          'Ingredients and sweeteners can change, so check the label on the drinks machine in branch. Our [allergen menu](/allergen-menu/) lists allergen details for every drink we cover.',
        ],
      },
      {
        h: 'Who Fanta Zero Suits',
        p: [
          'It suits children and adults who want a fruity, caffeine free refill drink. It also suits anyone cutting sugar but bored of cola every time.',
          'Northern Ireland branches list a full sugar orange refill in our data instead. Our [drinks menu](/drinks-menu/) page lists every orange and fruit drink we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Fanta Zero caffeine free?',
        a: 'Yes, orange Fanta Zero contains no caffeine, unlike the colas on the fountain. That makes it a popular refill choice for children at the table.',
      },
      {
        q: 'How many calories are in Fanta Zero?',
        a: 'Our data lists 9 kcal for each glass of the orange refill. That is still far lower than any juice or quencher.',
      },
      {
        q: 'Is the orange refill vegan?',
        a: 'Our dietary data marks the orange zero refill as vegan and gluten free. Check the drinks machine label for the most recent ingredients.',
      },
      {
        q: 'Is full sugar Fanta available?',
        a: 'Our data lists a full sugar orange refill only for Northern Ireland branches. Elsewhere, the zero sugar version is the one we list.',
      },
    ],
  },

  'bottomless-sprite-zero': {
    h1: "Nando's Bottomless Sprite Zero Price and Calories",
    keyword: "Nando's Bottomless Sprite Zero",
    secondary: [],
    intro:
      "Diners wanting a clear lemon and lime fizz often choose the Sprite refills. Nando's Bottomless Sprite Zero is listed at £3.95 in our older menu data. The menu we checked did not show refill prices, so confirm in branch. Our data shows 3 kcal per glass, and our [Nando's menu prices](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Lemon and Lime Refill Price',
        p: [
          'The December 2026 menu we checked did not list any price for refill drinks. Our older figure may differ from what your branch charges today.',
          'Every refill in our data costs the same for a single glass. The table compares this lemon and lime refill with two other zero sugar refills.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Bottomless Sprite Zero', '£3.95', '3 kcal'],
            ['[Bottomless Fanta Zero](/drinks-menu/bottomless-fanta-zero/)', '£3.95', '9 kcal'],
            ['[Bottomless Diet Coke](/drinks-menu/bottomless-diet-coke/)', '£3.95', '1 kcal'],
          ],
        },
      },
      {
        h: 'What Sprite Zero Tastes Like',
        p: [
          'It is a clear lemon and lime soda with no sugar and a crisp fizz. The citrus taste cuts through rich, creamy dips and spicy bastings nicely.',
          'It is caffeine free, which makes it a good choice for younger diners too. Many adults also prefer it to cola with a hot chicken dish.',
        ],
      },
      {
        h: 'Sprite Zero Calories',
        p: [
          'A glass adds very few calories, so refills hardly change your meal total. Sweeteners give the drink its sweetness instead of sugar in the recipe.',
          'It is one of the lightest drinks we list, after water and diet colas. Our data does not hold a fuller nutrition breakdown for this refill.',
        ],
      },
      {
        h: 'Sprite Zero Allergens and Diet',
        p: [
          'No ingredient allergens are flagged for the lemon and lime refill in our data. This clear soda is listed as vegan and gluten free on our dietary data.',
          'Recipes can change, so read the machine label if you have any concerns. Our [allergen menu](/allergen-menu/) has details for every drink and dish we cover.',
        ],
      },
      {
        h: 'Who Sprite Zero Suits',
        p: [
          'It suits diners who want a clear, caffeine free fizz with very few calories. It also suits children who find cola too strong or too sweet.',
          'Try it alongside an extra hot chicken dish to cool your mouth down. Our [drinks menu](/drinks-menu/) page lists every refill and bottled drink with prices.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Sprite Zero caffeine free?',
        a: 'Yes, the lemon and lime soda contains no caffeine at all, unlike cola. That makes it a good refill choice for children and adults alike.',
      },
      {
        q: 'How many calories are in Sprite Zero?',
        a: 'Our data lists 3 kcal for each glass of this refill. Refilling several times still adds almost nothing to your meal.',
      },
      {
        q: 'Is Sprite Zero vegan?',
        a: 'Our dietary data marks the lemon and lime refill as vegan and gluten free. Check the drinks machine label in your branch for the latest details.',
      },
      {
        q: 'Are Sprite Zero refills unlimited?',
        a: 'Our data describes refills as unlimited for diners eating in the restaurant. Ask staff to confirm how refills work at your branch.',
      },
    ],
  },

  'strawberry-dragon-fruit-quencher': {
    h1: "Nando's Strawberry and Dragon Fruit Quencher Price and Calories",
    keyword: "Nando's Strawberry & Dragon Fruit Quencher",
    secondary: [],
    intro:
      "Diners who want a fruity cold drink often look past the fizzy refills. Nando's Strawberry & Dragon Fruit Quencher costs £4.25 at a standard branch outside London. It is a still fruit cooler with strawberry and dragon fruit, at 60 kcal. Our [Nando's menu with prices](/) page lists every other drink to compare.",
    sections: [
      {
        h: 'Strawberry Quencher Price',
        p: [
          'We confirmed this quencher price on the collection menu we checked in December 2026. It costs the same as the tropical quencher and the cloudy lemonade.',
          'London and travel hub branches may price this cooler a little higher. The table compares it with the other two fruity still drinks we list.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Strawberry & Dragon Fruit Quencher', '£4.25', '60 kcal'],
            ['[Tropical Quencher (300ml)](/drinks-menu/tropical-quencher/)', '£4.25', '96 kcal'],
            ['[Cloudy Lemonade (300ml)](/drinks-menu/cloudy-lemonade/)', '£4.25', '51 kcal'],
          ],
        },
      },
      {
        h: 'What the Strawberry Cooler Tastes Like',
        p: [
          'It is a still, refreshing fruit cooler packed with strawberry and dragon fruit flavour. Being still rather than fizzy, it feels gentler alongside a spicy meal.',
          'The pink fruit flavour is sweet but light, so it suits most ages. It makes a fruity change from cola, lemonade or iced tea with chicken.',
        ],
      },
      {
        h: 'Strawberry Cooler Calories',
        p: [
          'It has fewer calories than the tropical quencher but a few more than lemonade. We do not hold a full macro breakdown or sugar figure for it.',
          'Fruit sugar provides most of those calories, so it is not a zero sugar drink. Zero sugar refills are the lighter choice if you are counting.',
        ],
      },
      {
        h: 'Strawberry Cooler Allergens and Diet',
        p: [
          'Our allergen data flags no ingredient allergens in this pink fruit cooler. Our dietary data marks it as vegan and gluten free as served in branch.',
          'Ingredients can change, so ask staff if you have any allergy concerns before ordering. Our [allergen menu](/allergen-menu/) covers every drink we list in more detail.',
        ],
      },
      {
        h: 'Who the Strawberry Cooler Suits',
        p: [
          'It suits diners who prefer still drinks to fizzy ones with their meal. It also suits children who enjoy sweet berry flavours without any caffeine.',
          'It works well with milder dishes where the fruit flavour can shine through. Our [drinks menu](/drinks-menu/) page compares every fruity drink with prices and calories.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the strawberry quencher fizzy?',
        a: 'No, our data describes it as a still fruit cooler. That makes it gentler than fizzy drinks alongside a hot chicken dish.',
      },
      {
        q: 'Is the strawberry quencher vegan?',
        a: 'Our dietary data marks the strawberry cooler as vegan and gluten free. Ask staff about ingredients if you have any allergy concerns.',
      },
      {
        q: 'Does the quencher contain caffeine?',
        a: 'Our data does not list caffeine, as it is a fruit cooler. Check the label in branch if you need to be completely certain.',
      },
      {
        q: 'Which quencher has fewer calories?',
        a: 'The strawberry version is lighter than the tropical quencher in our data. Cloudy lemonade is lighter still among the fruity drinks at this price.',
      },
    ],
  },

  'tropical-quencher': {
    h1: "Nando's Tropical Quencher Price and Calories",
    keyword: "Nando's Tropical Quencher",
    secondary: [],
    intro:
      "Fans of exotic fruit flavours often ask what goes into the tropical cooler. Nando's Tropical Quencher costs £4.25 for 300ml at a standard branch outside London. It blends pineapple, mango and passion fruit served over ice, at 96 kcal. Our [Nando's prices](/) page lists every other drink and its price.",
    sections: [
      {
        h: 'Tropical Cooler Price',
        p: [
          'This cooler price comes from the collection menu we reviewed in December 2026. It matches the strawberry quencher and the cloudy lemonade on that menu.',
          'Each serving is 300ml, poured over plenty of ice in the restaurant. The table compares it with the other fruity still drinks on the same menu.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Tropical Quencher (300ml)', '£4.25', '96 kcal'],
            ['[Strawberry & Dragon Fruit Quencher](/drinks-menu/strawberry-dragon-fruit-quencher/)', '£4.25', '60 kcal'],
            ['[Cloudy Lemonade (300ml)](/drinks-menu/cloudy-lemonade/)', '£4.25', '51 kcal'],
          ],
        },
      },
      {
        h: 'Pineapple Mango and Passion Fruit',
        p: [
          'Pineapple, mango and passion fruit come together in one exotic and refreshing drink. It is served over ice, which keeps it cold through a long meal.',
          'The tropical sweetness pairs well with spicy chicken, chips and creamy dips. It also suits diners who like grilled pineapple rings on their chicken burgers.',
        ],
      },
      {
        h: 'Tropical Cooler Calories',
        p: [
          'This is the highest calorie quencher we list, though still fairly light overall. Most of those calories come from fruit sugars in the blend.',
          'We do not hold a full macro breakdown or sugar figure for the drink. A zero sugar refill or water is lighter if you are counting carefully.',
        ],
      },
      {
        h: 'Tropical Cooler Allergens and Diet',
        p: [
          'No ingredient allergens are flagged for the tropical cooler in our allergen data. The tropical blend is marked as vegan and gluten free on our dietary data.',
          'Ask staff to check ingredients in branch if you have a fruit allergy. Our [allergen menu](/allergen-menu/) lists allergen details for every drink we hold.',
        ],
      },
      {
        h: 'Who the Tropical Cooler Suits',
        p: [
          'It suits diners who want a sweet, exotic drink instead of a fizzy soda. It is also caffeine free, so it works for children and adults alike.',
          'Try it with a hot chicken dish to balance the heat with sweet fruit. Our [drinks menu](/drinks-menu/) page lists every quencher, lemonade and iced tea.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What fruits are in the tropical cooler?',
        a: 'Our data lists pineapple, mango and passion fruit in the blend. Each 300ml serving is poured over ice in the restaurant for you.',
      },
      {
        q: 'Is the tropical cooler vegan?',
        a: 'Our dietary data marks the tropical cooler as vegan and gluten free. Ask staff about ingredients if you have a fruit allergy.',
      },
      {
        q: 'How big is the tropical cooler?',
        a: 'Our menu data lists a 300ml serving of the cooler poured over ice. That is the same serving size as the cloudy lemonade on the menu.',
      },
      {
        q: 'Is the tropical cooler fizzy?',
        a: 'Our data describes it as a refresher served over ice, not a soda. Ask staff if you want to check the drink before ordering it.',
      },
    ],
  },

  'cloudy-lemonade': {
    h1: "Nando's Cloudy Lemonade Price and Calories",
    keyword: "Nando's Cloudy Lemonade",
    secondary: [],
    intro:
      "Diners who love a sharp citrus drink often ask what the lemonade tastes like. Nando's Cloudy Lemonade costs £4.25 for 300ml at a standard branch outside London. It is a zesty, pressed lemonade made in a Sicilian style, at 51 kcal. Our [Nando's menu UK](/) page lists every other drink with its price.",
    sections: [
      {
        h: 'Lemonade Price',
        p: [
          'We confirmed the lemonade price on the collection menu we checked in December 2026. It costs the same as both fruit quenchers on that same branch menu.',
          'Each serving holds 300ml according to our menu data for this drink. The table compares the lemonade with the tropical quencher and a citrus iced tea.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Cloudy Lemonade (300ml)', '£4.25', '51 kcal'],
            ['[Tropical Quencher (300ml)](/drinks-menu/tropical-quencher/)', '£4.25', '96 kcal'],
            ['[RUBRO Lemon Iced Tea (300ml)](/drinks-menu/rubro-lemon-iced-tea/)', '£3.95', '51 kcal'],
          ],
        },
      },
      {
        h: 'What the Lemonade Tastes Like',
        p: [
          'Pressed lemons give this drink a cloudy look and a sharp, zesty flavour. Sweetness balances the sourness, leaving a clean and tangy finish on your palate.',
          'That tang cuts through rich dips, grilled halloumi and creamy mash really well. It also refreshes your mouth between bites of hotter PERi-PERi chicken thighs.',
        ],
      },
      {
        h: 'Lemonade Calories',
        p: [
          'It is the lightest of the three fruity drinks sold at this price. It also matches the lemon iced tea on calories in our menu data.',
          'Lemon juice and sugar provide most of the flavour and most of the calories. We do not hold a full macro breakdown or sugar figure for this lemonade.',
        ],
      },
      {
        h: 'Lemonade Allergens and Diet',
        p: [
          'Our allergen data flags no ingredient allergens in this pressed lemon drink. Our dietary data lists the lemonade as vegan and gluten free as served.',
          'Ingredients can change, so check the bottle or menu label in branch first. Our [allergen menu](/allergen-menu/) covers every drink and dish we list in detail.',
        ],
      },
      {
        h: 'Who the Lemonade Suits',
        p: [
          'It suits diners who love sharp citrus drinks rather than sweet fruit coolers. It contains no caffeine in our data, so it works for children too.',
          'The lemon iced tea is a cheaper citrus option with the same calories. Our [drinks menu](/drinks-menu/) page lists every citrus and fruit drink we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the cloudy lemonade fizzy?',
        a: 'Our data describes a pressed cloudy lemonade but does not say fizzy. Ask staff in branch if you want to check before you order.',
      },
      {
        q: 'Is the lemonade vegan?',
        a: 'Yes, our dietary data marks this pressed lemon drink as vegan and gluten free. Check the label in branch for the most recent ingredient list.',
      },
      {
        q: 'How big is the lemonade?',
        a: 'Our menu data lists a 300ml serving of the zesty lemonade. That is the same serving size as the tropical quencher on the menu.',
      },
      {
        q: 'Is the lemonade caffeine free?',
        a: 'Our menu data does not list any caffeine in the pressed lemonade. It is a popular choice for children who want a break from cola.',
      },
    ],
  },

  'still-water': {
    h1: "Nando's Still Water Price",
    keyword: "Nando's Still Water",
    secondary: [],
    intro:
      "Many diners simply want a bottle of plain water to drink with their chicken. Nando's Still Water costs £3.75 for a 500ml bottle at a standard branch. It is Portuguese Carvalhelhos natural spring water, with 0 kcal and no added sugar. Our [Nando's price list](/) page lists every other drink with its price.",
    sections: [
      {
        h: 'Bottled Water Price',
        p: [
          'We confirmed the bottle price on the collection menu we checked in December 2026. It costs the same as the sparkling bottle on that same branch menu.',
          'Each bottle holds 500ml, which is enough for one diner through a meal. The table compares the spring water with the sparkling bottle and a diet refill.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Still Water (500ml)', '£3.75', '0 kcal'],
            ['[Sparkling Water (500ml)](/drinks-menu/sparkling-water/)', '£3.75', '0 kcal'],
            ['[Bottomless Diet Coke](/drinks-menu/bottomless-diet-coke/)', '£3.95', '1 kcal'],
          ],
        },
      },
      {
        h: 'Portuguese Spring Water',
        p: [
          'Our data names Carvalhelhos, a natural spring water from the north of Portugal. It fits the Portuguese theme that runs right through the menu, from rolls to tarts.',
          'The water has no bubbles, so it suits diners who find fizzy drinks filling. It is also the gentlest choice to sip alongside a very hot basting.',
        ],
      },
      {
        h: 'Free Tap Water Option',
        p: [
          'Licensed premises in England, Scotland and Wales must offer free drinking tap water by law. Asking staff for a jug of tap water costs nothing at all.',
          'Bottled spring water is an extra choice if you prefer a sealed bottle. Many families order tap water for the table and save money.',
        ],
      },
      {
        h: 'Water Allergens and Diet',
        p: [
          'Our allergen data flags no allergens at all in the bottled spring water. It is vegan and gluten free, with no sugar, sweeteners or added flavours.',
          'Water is the safest drink choice for most dietary needs and food allergies. Our [allergen menu](/allergen-menu/) covers every other drink and dish we list in detail.',
        ],
      },
      {
        h: 'Who Bottled Spring Water Suits',
        p: [
          'It suits diners who want a sealed bottle to drink during or after the meal. It also suits anyone taking a drink home for the journey afterwards.',
          'Choose the sparkling bottle if you want bubbles at the same price. Our [drinks menu](/drinks-menu/) page lists every water, soft drink and juice we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What brand is the bottled water?',
        a: 'Our menu data lists Carvalhelhos natural spring water from northern Portugal. Branches may change suppliers, so check the bottle label in branch.',
      },
      {
        q: 'Can I get free tap water?',
        a: 'Licensed premises in Great Britain must offer free drinking water by law. Simply ask staff for a jug or a glass when you sit down.',
      },
      {
        q: 'How big is the bottle?',
        a: 'Our menu data lists a 500ml bottle of natural spring water. That is the same size as the sparkling mineral water bottle.',
      },
      {
        q: 'Does bottled water have any calories?',
        a: 'No, natural spring water has no calories, sugar or sweeteners at all. It is the lightest drink choice on the whole menu.',
      },
    ],
  },

  'sparkling-water': {
    h1: "Nando's Sparkling Water Price",
    keyword: "Nando's Sparkling Water",
    secondary: [],
    intro:
      "Diners who like bubbles without sugar often order a bottle of fizzy water. Nando's Sparkling Water costs £3.75 for a 500ml bottle at a standard branch. It is chilled sparkling mineral water with 0 kcal and no sweeteners at all. Every other drink appears on our [full Nando's menu](/) page with its price.",
    sections: [
      {
        h: 'Sparkling Bottle Price',
        p: [
          'This bottle price comes from the collection menu we reviewed in December 2026. It costs exactly the same as the bottle of spring water on that menu.',
          'Each bottle holds 500ml of chilled mineral water for one diner. The table compares the fizzy bottle with spring water and a zero sugar refill.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Sparkling Water (500ml)', '£3.75', '0 kcal'],
            ['[Still Water (500ml)](/drinks-menu/still-water/)', '£3.75', '0 kcal'],
            ['[Bottomless Sprite Zero](/drinks-menu/bottomless-sprite-zero/)', '£3.95', '3 kcal'],
          ],
        },
      },
      {
        h: 'Bubbles Without Sugar',
        p: [
          'Sparkling mineral water gives you fizz with no sugar, sweeteners or calories. It is a clean alternative to cola for diners cutting back on sweet drinks.',
          'The bubbles refresh your palate between bites of rich or spicy food. Some diners add a slice of lemon if their branch has one available.',
        ],
      },
      {
        h: 'Sparkling or Still',
        p: [
          'The [Still Water](/drinks-menu/still-water/) bottle costs the same and comes from a Portuguese spring. Choose still if bubbles feel too filling alongside a large platter.',
          'Choose sparkling if you want a lively drink that feels more special than tap water. Neither bottle contains any calories, sugar, caffeine or artificial sweeteners at all.',
        ],
      },
      {
        h: 'Fizzy Water Allergens and Diet',
        p: [
          'Our allergen data flags no allergens in the bottled sparkling mineral water. It is vegan and gluten free, which suits almost every diet and allergy.',
          'Check the bottle label if you need details on the mineral content. Our [allergen menu](/allergen-menu/) covers allergens for every other drink and dish we list.',
        ],
      },
      {
        h: 'Who Fizzy Water Suits',
        p: [
          'It suits diners who enjoy fizz but want to avoid sugar and sweeteners. It also suits drivers and anyone skipping alcohol on a night out with friends.',
          'Free tap water is available on request in licensed branches across Great Britain. Our [drinks menu](/drinks-menu/) page lists every water and soft drink we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the fizzy water flavoured?',
        a: 'Our menu data describes plain, chilled sparkling mineral water in a bottle. It contains no added flavourings, sugar or sweeteners of any kind.',
      },
      {
        q: 'How big is the bottle?',
        a: 'Our menu data lists a 500ml bottle for the fizzy water. That matches the size of the bottled spring water on the same menu.',
      },
      {
        q: 'Is fizzy water better than diet cola?',
        a: 'Both have almost no calories, but fizzy water has no sweeteners or caffeine. Choose based on your own taste and how you feel about sweeteners.',
      },
      {
        q: 'Can I ask for free water instead?',
        a: 'Yes, licensed branches in Great Britain must offer free tap water. Ask staff for a jug at the start of your meal.',
      },
    ],
  },

  'rubro-peach-iced-tea': {
    h1: "Nando's RUBRO Peach Iced Tea Price and Calories",
    keyword: "Nando's RUBRO Peach Iced Tea",
    secondary: [],
    intro:
      "Diners wanting something lighter than soda often look at the iced teas. Nando's RUBRO Peach Iced Tea costs £3.95 for 300ml at a standard branch outside London. It is a South African rooibos iced tea flavoured with peach, at 51 kcal. Our [Nando's UK menu prices](/) page lists every other drink.",
    sections: [
      {
        h: 'Peach Iced Tea Price',
        p: [
          'We confirmed this iced tea price on the collection menu we checked in December 2026. All three iced tea flavours share the same price on that menu.',
          'It is cheaper than the quenchers and lemonade at the same branch. The table compares peach with the other two iced tea flavours we list.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['RUBRO Peach Iced Tea (300ml)', '£3.95', '51 kcal'],
            ['[RUBRO Berry Iced Tea (300ml)](/drinks-menu/rubro-berry-iced-tea/)', '£3.95', '51 kcal'],
            ['[RUBRO Lemon Iced Tea (300ml)](/drinks-menu/rubro-lemon-iced-tea/)', '£3.95', '51 kcal'],
          ],
        },
      },
      {
        h: 'What Rooibos Is',
        p: [
          'Rooibos is a South African red bush tea, often called redbush in the UK. It is naturally free of caffeine, unlike the black and green teas most people know.',
          'The peach version adds a sweet stone fruit flavour to the earthy rooibos base. It is served chilled, which makes it refreshing with spicy chicken.',
        ],
      },
      {
        h: 'Peach Tea Calories',
        p: [
          'All three iced tea flavours have the same calories in our data. That makes them a little lighter than the strawberry quencher on the menu.',
          'Some natural sweetness provides those calories rather than sweeteners or added colour. We do not hold a full macro breakdown for the peach iced tea yet.',
        ],
      },
      {
        h: 'Peach Tea Allergens and Diet',
        p: [
          'Our allergen data flags no ingredient allergens for this peach rooibos drink. The chilled peach tea is marked as vegan and gluten free in our dietary data.',
          'Check the bottle label for the latest ingredients before you drink it. Our [allergen menu](/allergen-menu/) has more detail on every drink we list.',
        ],
      },
      {
        h: 'Who Peach Iced Tea Suits',
        p: [
          'It suits diners who want a sweet, fruity drink that is lighter than juice. Being free of caffeine, it also suits children and diners eating late in the evening.',
          'Fans of tart flavours may prefer the [lemon iced tea](/drinks-menu/rubro-lemon-iced-tea/) instead of peach. Our [drinks menu](/drinks-menu/) page lists every iced tea and soft drink we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is RUBRO iced tea caffeine free?',
        a: 'Rooibos is naturally caffeine free, unlike the black tea in most iced teas. That makes the peach iced tea suitable for later in the evening.',
      },
      {
        q: 'Is the peach iced tea vegan?',
        a: 'Our dietary data marks the peach rooibos tea as vegan and gluten free. Check the bottle label in branch for the latest details.',
      },
      {
        q: 'How big is the peach iced tea?',
        a: 'Our data lists a 300ml serving for each RUBRO flavour. All three flavours share the same price and the same bottle size.',
      },
      {
        q: 'Which iced tea flavour is lightest?',
        a: 'All three flavours have the same calories in our data. Pick the flavour you enjoy the most with your meal.',
      },
    ],
  },

  'rubro-berry-iced-tea': {
    h1: "Nando's RUBRO Berry Iced Tea Price and Calories",
    keyword: "Nando's RUBRO Berry Iced Tea",
    secondary: [],
    intro:
      "Berry fans often ask which iced tea flavour suits them best with a meal. Nando's RUBRO Berry Iced Tea costs £3.95 for 300ml at a standard branch outside London. It is a rooibos iced tea infused with wild berries, at 51 kcal. Our [Nando's menu and prices](/) page lists every other drink.",
    sections: [
      {
        h: 'Berry Iced Tea Price',
        p: [
          'This iced tea price comes from the collection menu we reviewed in December 2026. It matches the peach and lemon iced teas on the same menu.',
          'Branches in London and at airports may charge slightly more for drinks. The table compares berry with the ginger soda and a kombucha we list.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['RUBRO Berry Iced Tea (300ml)', '£3.95', '51 kcal'],
            ['[Karma Drinks Gingerella (300ml)](/drinks-menu/karma-gingerella/)', '£3.95', '60 kcal'],
            ['[L.A Brewery Kombucha](/drinks-menu/la-brewery-kombucha/)', '£4.50', '56 kcal'],
          ],
        },
      },
      {
        h: 'What the Berry Tea Tastes Like',
        p: [
          'Wild berries add a deep, fruity flavour to the earthy South African rooibos base. The result is sweet but not heavy, and it is served chilled.',
          'Berry flavours pair nicely with smoky grilled chicken and sweet potato wedges. It also suits anyone who finds the lemon iced tea a little too sharp.',
        ],
      },
      {
        h: 'Berry Tea Calories',
        p: [
          'The berry flavour has the same calories as the other two iced teas. It is lighter than the tropical quencher and the full sugar cola.',
          'Our menu data describes rooibos as rich in antioxidants, though we make no health claims. We do not hold a full macro breakdown for this drink.',
        ],
      },
      {
        h: 'Berry Tea Allergens and Diet',
        p: [
          'No ingredient allergens are flagged for the berry iced tea in our data. The berry rooibos drink is listed as vegan and gluten free on our dietary data.',
          'Anyone with a berry allergy should check the ingredients on the bottle first. Our [allergen menu](/allergen-menu/) lists allergens for every drink we cover.',
        ],
      },
      {
        h: 'Who Berry Iced Tea Suits',
        p: [
          'It suits diners who enjoy berry flavours but want to avoid caffeine. It also suits anyone looking for a lighter drink than juice or full sugar cola.',
          'Try the [peach iced tea](/drinks-menu/rubro-peach-iced-tea/) for a sweeter stone fruit taste. Our [drinks menu](/drinks-menu/) page compares every iced tea and soft drink on price.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the berry iced tea contain caffeine?',
        a: 'No, rooibos is a red bush tea that contains no caffeine at all. That makes the berry flavour suitable for children and evening meals.',
      },
      {
        q: 'Is the berry iced tea vegan?',
        a: 'Our dietary data marks the berry iced tea as vegan and gluten free. Check the bottle label in branch for the latest berry ingredients.',
      },
      {
        q: 'What berries are in the iced tea?',
        a: 'Our data describes the flavour as wild berries without naming each fruit. Read the bottle label for the full list of fruits and ingredients.',
      },
      {
        q: 'Is the berry iced tea healthy?',
        a: 'It is lighter than juice or full sugar cola in our data. We make no health claims, so check the label for sugar content.',
      },
    ],
  },

  'rubro-lemon-iced-tea': {
    h1: "Nando's RUBRO Lemon Iced Tea Price and Calories",
    keyword: "Nando's RUBRO Lemon Iced Tea",
    secondary: [],
    intro:
      "Diners who like a tart, refreshing drink often choose the lemon iced tea. Nando's RUBRO Lemon Iced Tea costs £3.95 for 300ml at a standard branch outside London. It is a crisp rooibos iced tea finished with lemon zest, at 51 kcal. Our [Nando's food menu](/) page lists every other drink with its price.",
    sections: [
      {
        h: 'Lemon Iced Tea Price',
        p: [
          'We confirmed the lemon tea price on the collection menu we checked in December 2026. It shares its price with the peach and berry iced teas.',
          'It is cheaper than the cloudy lemonade, the other lemon drink on that menu. The table compares the two citrus drinks with the berry tea.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['RUBRO Lemon Iced Tea (300ml)', '£3.95', '51 kcal'],
            ['[Cloudy Lemonade (300ml)](/drinks-menu/cloudy-lemonade/)', '£4.25', '51 kcal'],
            ['[RUBRO Berry Iced Tea (300ml)](/drinks-menu/rubro-berry-iced-tea/)', '£3.95', '51 kcal'],
          ],
        },
      },
      {
        h: 'What the Lemon Tea Tastes Like',
        p: [
          'Bright lemon zest gives the rooibos base a crisp and tangy finish. It tastes less sweet than the peach flavour and more refreshing on hot days.',
          'The sharp citrus cuts through creamy dips and rich halloumi very well. It also helps cool your palate between bites of hotter PERi-PERi chicken.',
        ],
      },
      {
        h: 'Lemon Tea or Cloudy Lemonade',
        p: [
          'The [Cloudy Lemonade](/drinks-menu/cloudy-lemonade/) costs 30p more but has the same calories in our data. It has a stronger, pressed lemon taste than the iced tea.',
          'Choose the iced tea for a lighter, tea based drink with lemon notes. Choose lemonade if you want a bold, zesty citrus drink with your meal.',
        ],
      },
      {
        h: 'Lemon Tea Allergens and Diet',
        p: [
          'Our allergen data flags no ingredient allergens for the lemon iced tea. Our dietary data marks the lemon rooibos tea as vegan and gluten free as served.',
          'Rooibos is caffeine free, so the drink suits diners avoiding caffeine at night. Our [allergen menu](/allergen-menu/) has more detail on each drink we list.',
        ],
      },
      {
        h: 'Who Lemon Iced Tea Suits',
        p: [
          'It suits diners who prefer tart, refreshing drinks to sweet fruity coolers. It also suits anyone who wants a lighter drink with a spicy meal.',
          'Children who enjoy lemon flavours may like it as a caffeine free choice. Our [drinks menu](/drinks-menu/) page lists every iced tea, juice and soda we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the lemon iced tea caffeine free?',
        a: 'Yes, rooibos red bush tea is naturally caffeine free, unlike black tea. The lemon flavour is a good choice for evening meals.',
      },
      {
        q: 'Is the lemon iced tea vegan?',
        a: 'Our dietary data marks the lemon iced tea as vegan and gluten free. Check the bottle in branch for the latest ingredients and allergens.',
      },
      {
        q: 'Is it cheaper than the cloudy lemonade?',
        a: 'Yes, the lemon iced tea costs 30p less in our data. Both lemon drinks have the same calories per serving in our data.',
      },
      {
        q: 'Is the lemon iced tea sweet?',
        a: 'It is less sweet than the peach flavour, with a crisp lemon finish. Most diners find it light and refreshing rather than sugary or heavy.',
      },
    ],
  },

  'karma-gingerella': {
    h1: "Nando's Karma Gingerella Price and Calories",
    keyword: "Karma Drinks Gingerella",
    secondary: [],
    intro:
      "Ginger fans often want a craft soda with real bite alongside their chicken. Karma Drinks Gingerella costs £3.95 for 300ml at a standard branch outside London. It is a Fairtrade organic ginger ale with a fiery finish, at 60 kcal. Our [Nando's menu prices](/) page lists every other drink with its price.",
    sections: [
      {
        h: 'Ginger Ale Price',
        p: [
          'We confirmed this ginger ale price on the collection menu we checked in December 2026. It costs the same as each of the three iced teas there.',
          'Prices at London, airport and station branches may be slightly higher. The table compares the ginger soda with two other craft style drinks we list.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Karma Drinks Gingerella (300ml)', '£3.95', '60 kcal'],
            ['[L.A Brewery Kombucha](/drinks-menu/la-brewery-kombucha/)', '£4.50', '56 kcal'],
            ['[MOMO Elderflower Kombucha](/drinks-menu/momo-elderflower-kombucha/)', '£4.95', '63 kcal'],
          ],
        },
      },
      {
        h: 'What the Ginger Ale Tastes Like',
        p: [
          'It is a craft ginger ale with a fiery ginger kick and a lively fizz. The heat from ginger builds slowly, which some diners love with spicy food.',
          'It tastes bolder than a standard lemonade or cola from the drinks machine. Ginger fans often find it pairs well with lemon and herb chicken.',
        ],
      },
      {
        h: 'Fairtrade and Organic',
        p: [
          'Our menu data describes this craft ginger ale as both Fairtrade and organic. That means the makers follow those certification schemes for the key ingredients.',
          'Check the bottle label for the exact certification marks used in your branch. Recipes and labels can change between batches, so read the bottle each time.',
        ],
      },
      {
        h: 'Ginger Ale Allergens and Diet',
        p: [
          'No ingredient allergens are flagged for the ginger ale in our allergen data. Our dietary data marks the ginger soda as vegan and gluten free as served.',
          'It contains natural sugars, so it is not a zero sugar drink. Our [allergen menu](/allergen-menu/) covers allergens for every drink and dish we list.',
        ],
      },
      {
        h: 'Who the Ginger Ale Suits',
        p: [
          'It suits diners who enjoy strong ginger flavours and bold craft sodas. It also suits anyone wanting a more grown up soft drink without alcohol.',
          'Younger children may find the ginger heat a little too strong for their taste. Our [drinks menu](/drinks-menu/) page compares every craft soda and kombucha we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Gingerella spicy?',
        a: 'It has a fiery ginger kick rather than the chilli heat of the sauces. Ginger fans usually enjoy that warmth alongside flame grilled PERi-PERi chicken.',
      },
      {
        q: 'Is the ginger ale organic?',
        a: 'Yes, our data describes the ginger ale as Fairtrade and organic. Check the bottle label in branch for the exact certification marks.',
      },
      {
        q: 'Is the ginger ale vegan?',
        a: 'Our dietary data marks the Fairtrade ginger ale as vegan and gluten free. Read the bottle label in branch for the latest ingredient details.',
      },
      {
        q: 'Does the ginger ale contain alcohol?',
        a: 'No, it is a soft drink despite the name ginger ale. It suits drivers, children and anyone else avoiding alcohol with their meal.',
      },
    ],
  },

  'la-brewery-kombucha': {
    h1: "Nando's L.A Brewery Kombucha Price and Calories",
    keyword: "Nando's L.A Brewery Kombucha",
    secondary: [],
    intro:
      "Diners curious about fermented drinks often spot the kombucha in the fridge. Nando's L.A Brewery Kombucha costs £4.50 at a standard branch outside London. It is a sparkling fermented green tea with floral citrus notes, at 56 kcal. Our [Nando's menu with prices](/) page lists every other drink and price.",
    sections: [
      {
        h: 'Green Tea Kombucha Price',
        p: [
          'We confirmed this kombucha price on the collection menu we checked in December 2026. It is 45p cheaper than the elderflower kombucha on that menu.',
          'Prices may be higher at London and travel hub branches than this figure. The table compares it with the other kombucha and the ginger ale.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['L.A Brewery Kombucha', '£4.50', '56 kcal'],
            ['[MOMO Elderflower Kombucha](/drinks-menu/momo-elderflower-kombucha/)', '£4.95', '63 kcal'],
            ['[Karma Drinks Gingerella (300ml)](/drinks-menu/karma-gingerella/)', '£3.95', '60 kcal'],
          ],
        },
      },
      {
        h: 'What Kombucha Is',
        p: [
          'Kombucha is tea that has been fermented with a culture of yeast and bacteria. The process creates a lightly sparkling drink with a tangy taste.',
          'This one uses green tea and has floral, citrus notes in our data. It tastes less sweet than most sodas and more complex than juice.',
        ],
      },
      {
        h: 'Kombucha Calories',
        p: [
          'It is one of the lighter non diet drinks we list on the menu. That is a little lighter than the ginger ale and the elderflower kombucha.',
          'Fermentation uses up some sugar, which keeps the calories fairly low. We do not hold a full macro breakdown for the green tea kombucha.',
        ],
      },
      {
        h: 'Kombucha Allergens and Diet',
        p: [
          'Our allergen data flags no ingredient allergens but says to check the bottle label. Our dietary data marks the green tea brew as vegan and gluten free.',
          'Green tea contains some caffeine, and fermented drinks can hold tiny traces of alcohol. Read the label and our [allergen menu](/allergen-menu/) if either concerns you.',
        ],
      },
      {
        h: 'Who Green Tea Kombucha Suits',
        p: [
          'It suits diners who enjoy tangy, lightly sparkling drinks with less sugar than soda. It also suits anyone curious to try a fermented tea for the first time.',
          'Pregnant diners may wish to check with a doctor about fermented drinks first. Our [drinks menu](/drinks-menu/) page compares both kombuchas with every soft drink.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does kombucha contain alcohol?',
        a: 'Fermented drinks can hold tiny traces of alcohol, usually well below soft drink limits. Check the bottle label for the exact alcohol content of each batch.',
      },
      {
        q: 'Does this kombucha contain caffeine?',
        a: 'It is made from green tea, which naturally contains some caffeine. Check the label on the bottle if you need to limit your caffeine.',
      },
      {
        q: 'Is the kombucha vegan?',
        a: 'Our dietary data marks the green tea kombucha as vegan and gluten free. Check the bottle label in branch for the latest allergen information.',
      },
      {
        q: 'Which kombucha is cheaper?',
        a: 'The green tea kombucha costs 45p less than the elderflower one in our data. It also has slightly fewer calories per bottle in our menu data.',
      },
    ],
  },

  'momo-elderflower-kombucha': {
    h1: "Nando's MOMO Elderflower Kombucha Price and Calories",
    keyword: "Nando's MOMO Elderflower Kombucha",
    secondary: [],
    intro:
      "Diners who enjoy floral drinks often ask what the elderflower kombucha tastes like. Nando's MOMO Elderflower Kombucha costs £4.95 at a standard branch outside London. It is an unfiltered, raw and organic kombucha flavoured with elderflower, at 63 kcal. Our [Nando's prices](/) page lists every other soft drink with its current price.",
    sections: [
      {
        h: 'Elderflower Kombucha Price',
        p: [
          'This price comes from the collection menu we reviewed in December 2026. It is the most expensive soft drink we list on that branch menu.',
          'Branches in London and at airports may charge a little more than this. The table compares it with the green tea kombucha and the ginger ale.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['MOMO Elderflower Kombucha', '£4.95', '63 kcal'],
            ['[L.A Brewery Kombucha](/drinks-menu/la-brewery-kombucha/)', '£4.50', '56 kcal'],
            ['[Karma Drinks Gingerella (300ml)](/drinks-menu/karma-gingerella/)', '£3.95', '60 kcal'],
          ],
        },
      },
      {
        h: 'Raw and Unfiltered',
        p: [
          'Our menu data describes this elderflower kombucha as unfiltered, raw and organic. Unfiltered drinks can look slightly cloudy, with natural sediment at the bottom.',
          'Raw means it has not been heat treated after fermentation, according to common use. Gently tip the bottle before pouring to mix the sediment back into the drink.',
        ],
      },
      {
        h: 'What Elderflower Kombucha Tastes Like',
        p: [
          'Elderflower gives the tangy fermented tea a light, floral and sweet aroma. The fizz is gentle, so it feels more delicate than a standard fountain soda.',
          'It pairs well with lighter dishes such as salads, grain bowls and halloumi. Many diners enjoy it as a grown up drink without any alcohol.',
        ],
      },
      {
        h: 'Elderflower Kombucha Allergens and Diet',
        p: [
          'No ingredient allergens are flagged for this kombucha in our allergen data. The elderflower brew is marked as vegan and gluten free on our dietary data.',
          'Raw fermented drinks can hold tiny traces of alcohol and some caffeine from tea. Check the bottle label and our [allergen menu](/allergen-menu/) before ordering a bottle.',
        ],
      },
      {
        h: 'Who Elderflower Kombucha Suits',
        p: [
          'It suits diners who enjoy floral flavours and want a less sugary drink. It also suits anyone who likes trying craft or organic soft drinks.',
          'The green tea kombucha is cheaper if you just want to try kombucha first. Our [drinks menu](/drinks-menu/) page lists every craft drink and soda we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does raw kombucha mean?',
        a: 'Raw usually means the drink is not heat treated after fermentation. Check the bottle label for the maker’s own description of the process.',
      },
      {
        q: 'Is the elderflower kombucha organic?',
        a: 'Yes, our menu data describes this elderflower drink as raw and organic. Check the bottle label in branch for the organic certification mark.',
      },
      {
        q: 'Is the elderflower kombucha vegan?',
        a: 'Our dietary data marks the elderflower kombucha as vegan and gluten free. Read the label on each bottle for the newest ingredient details.',
      },
      {
        q: 'Why is there sediment in the bottle?',
        a: 'Unfiltered kombucha often contains natural sediment left over from the fermentation process. Gently tip the bottle before pouring to mix it back in evenly.',
      },
    ],
  },

  'bottomless-fanta-ni': {
    h1: "Nando's Bottomless Fanta Northern Ireland Price and Calories",
    keyword: "Nando's Bottomless Fanta",
    secondary: [],
    intro:
      "Diners in Northern Ireland often ask whether full sugar orange refills are on their menu. Nando's Bottomless Fanta is listed at £3.95 for Northern Ireland branches in our data. We have not confirmed this regional refill on a current menu. Our data shows 57 kcal per glass, and our [Nando's menu UK](/) lists confirmed drinks.",
    sections: [
      {
        h: 'Northern Ireland Refill Price',
        p: [
          'Our standard prices come from a branch in England, not a Northern Ireland restaurant. This regional refill figure is older and remains unconfirmed for now.',
          'Ask staff at your Northern Ireland branch for the current refill price. The table compares this orange refill with the zero sugar version and cola.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Bottomless Fanta (NI)', '£3.95', '57 kcal'],
            ['[Bottomless Fanta Zero](/drinks-menu/bottomless-fanta-zero/)', '£3.95', '9 kcal'],
            ['[Bottomless Coca-Cola](/drinks-menu/bottomless-coca-cola/)', '£3.95', '126 kcal'],
          ],
        },
      },
      {
        h: 'Why Northern Ireland Differs',
        p: [
          'Some food and drink rules differ between Northern Ireland and Great Britain. Our data lists a few regional drinks and sides for Northern Ireland branches only.',
          'The full sugar orange refill is one of those regional entries in our data. Branches in England, Scotland and Wales list the zero sugar version instead.',
        ],
      },
      {
        h: 'Orange Refill Calories',
        p: [
          'Each glass of full sugar orange soda carries more calories than the zero version. Several refills add up quickly over a long meal with friends.',
          'Switching to the zero sugar version saves most of those calories per glass. Our data does not hold a full macro breakdown for this refill.',
        ],
      },
      {
        h: 'Orange Refill Allergens',
        p: [
          'Our allergen data flags no ingredient allergens for this full sugar orange refill. Our dietary tags for this Northern Ireland drink are not filled in yet.',
          'Check the drinks machine label in branch for full ingredients and colours. Our [allergen menu](/allergen-menu/) lists details for every confirmed drink and dish we hold.',
        ],
      },
      {
        h: 'Finding Northern Ireland Branches',
        p: [
          'Use our [branch finder](/locations/) to see every restaurant we list across the UK. Each branch page lists its address, opening hours and other nearby branches.',
          'Call ahead or ask staff to confirm which refills that branch offers today. Our [drinks menu](/drinks-menu/) page lists every refill and bottled drink in our data.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is full sugar orange Fanta sold in Northern Ireland?',
        a: 'Our data lists it for Northern Ireland branches, but we have not confirmed it. Ask staff at your local Northern Ireland branch to check before ordering.',
      },
      {
        q: 'Why is the orange refill different in Northern Ireland?',
        a: 'Food and drink rules in Northern Ireland sometimes differ from those in Great Britain. Regional menus can include drinks that are not sold anywhere else in the UK.',
      },
      {
        q: 'How many calories are in the orange refill?',
        a: 'Our data lists 57 kcal for each glass of the full sugar version. The zero sugar orange refill is much lighter at just a few calories.',
      },
      {
        q: 'Can I get the zero sugar version instead?',
        a: 'Our data lists the zero sugar orange refill for branches in Great Britain. Ask staff whether your branch offers both orange refills on the day.',
      },
    ],
  },

  'irn-bru-scotland': {
    h1: "Nando's Irn-Bru Scotland Price and Calories",
    keyword: "Nando's Irn-Bru",
    secondary: [],
    intro:
      "Diners in Scotland often ask whether they can order their favourite orange fizz with chicken. Nando's Irn-Bru is listed at £2.75 for Scottish branches in our menu data. We have not confirmed this regional drink on a current menu. Our data shows 138 kcal, and our [Nando's price list](/) page lists confirmed drinks.",
    sections: [
      {
        h: 'Scottish Drink Price',
        p: [
          'Our standard prices come from a branch in England, not a Scottish restaurant. This regional figure is older, so check your local branch for the current price.',
          'Our data makes it cheaper than the refill drinks and bottled waters. The table compares Irn-Bru with a refill and a bottled soft drink.',
        ],
        table: {
          head: DRINK_HEAD,
          rows: [
            ['Irn-Bru (Scotland)', '£2.75', '138 kcal'],
            ['[Bottomless Coke Zero](/drinks-menu/bottomless-coke-zero/)', '£3.95', '1 kcal'],
            ['[Karma Drinks Gingerella (300ml)](/drinks-menu/karma-gingerella/)', '£3.95', '60 kcal'],
          ],
        },
      },
      {
        h: 'What Irn-Bru Tastes Like',
        p: [
          'Irn-Bru is a bright orange Scottish soda with a sweet, citrus and slightly fruity taste. Its flavour is famously hard to describe, which is part of its charm.',
          'It is served chilled and pairs well with chips and spicy chicken. Many Scottish diners see it as a natural match for a hearty meal.',
        ],
      },
      {
        h: 'Irn-Bru Calories',
        p: [
          'Our data lists a higher calorie figure than most other soft drinks we hold. It is not a refill, so you only get one serving per order.',
          'Our data does not say which Irn-Bru recipe or size each branch serves. Check the can or bottle label in branch for exact sugar and calories.',
        ],
      },
      {
        h: 'Irn-Bru Allergens',
        p: [
          'Our allergen data flags no ingredient allergens for this bright orange Scottish soda. Dietary tags for this regional drink are not filled in yet in our data.',
          'Irn-Bru contains caffeine and colourings, so check the label if you avoid either. Our [allergen menu](/allergen-menu/) covers every confirmed drink and dish that we list.',
        ],
      },
      {
        h: 'Finding Scottish Branches',
        p: [
          'Our [branch finder](/locations/) lists restaurants across Scotland with addresses and opening hours. Each branch page also shows other branches close by for easy comparison.',
          'Ask staff whether the Scottish soda is in stock at that branch before you order. Our [drinks menu](/drinks-menu/) page lists every drink and regional special we hold.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Irn-Bru sold outside Scotland?',
        a: 'Our menu data lists this regional soda for Scottish branches only. Branches elsewhere in the UK may not stock this regional soda.',
      },
      {
        q: 'Does Irn-Bru contain caffeine?',
        a: 'Yes, this Scottish soda contains a small amount of caffeine per serving. Check the label in branch if you need to avoid caffeine.',
      },
      {
        q: 'Is Irn-Bru a refill drink?',
        a: 'Our data lists it as a single drink, not a bottomless refill. You get one single serving with each drink order you place.',
      },
      {
        q: 'Is the Irn-Bru price confirmed?',
        a: 'No, we have not checked a current Scottish menu for this price. Ask staff at your local branch for the latest figure.',
      },
    ],
  },
};
