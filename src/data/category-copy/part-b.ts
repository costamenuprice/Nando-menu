import type { CategoryCopy } from './types';

export const COPY_B: Record<string, CategoryCopy> = {
  salads: {
    intro: [
      "People searching for Nando's salads and bowls usually want a fresher meal with fewer calories. Others need a filling lunch that still includes grains, greens and bright flavours. This page compares both goals with prices, calories and pictures.",
      "Salads on the checked menu cost £9.50, and bowls sit around £9.95. Some bowls show a From price, which can rise with extra toppings. Use the cards and table to compare them before you choose your lunch.",
    ],
    guideTitle: "Nando's Salad Menu With Prices",
    guideIntro: "Fresh salads, rice bowls and Lunch Fix options each suit a different mood. These are the key choices and the numbers behind them. Treat it as a salad price list for UK branches outside London.",
    rows: [
      {
        h: 'Mediterranean and Caesar Salads',
        img: 'mediterranean-salad',
        p: [
          "The [Mediterranean Salad](/salads-bowls/mediterranean-salad/) costs £9.50 and has about 350 kcal, the lightest pick here. Olives, tomatoes and cheese give it a sharp, salty taste with fresh leaves. It makes a fresh and simple choice for lunch on a warm afternoon.",
          "The Caesar Salad also costs £9.50 and has about 477 kcal. Croutons and creamy dressing make it richer than the Mediterranean bowl. It suits diners who want greens but still enjoy a savoury, cheesy flavour.",
        ],
      },
      {
        h: 'Spicy Rice Bowl',
        img: 'spicy-rice-bowl',
        p: [
          "The [Spicy Rice Bowl](/salads-bowls/spicy-rice-bowl/) costs £9.95 and has about 600 kcal in total. It is tagged vegan on this site and can take extra chicken or halloumi. It builds a sensible starting point for anyone who eats plant based food.",
          "Protein sits near 15g before extras, which is modest for a main meal. Add grilled chicken if you want a more filling lunch.",
        ],
      },
      {
        h: 'Lunch Fix Bowls',
        img: 'hearty-bowl',
        p: [
          "The Lunch Fix section lists a Sol Bowl and a Hearty Bowl on the menu. Both start at £9.95, with Sol from 583 kcal and Hearty from 432 kcal. Hearty Grains and rainbow slaw give the Hearty Bowl its crunch.",
          "The Sol Bowl brings Spicy Rice, coleslaw and charred corn together. Check topping prices at your branch because the final cost can climb. Both bowls travel well if you prefer to take your lunch back to work.",
        ],
      },
    ],
    tipsTitle: 'How to Build a Better Bowl',
    tipsIntro: "Small additions can change both the price and the calories more than expected. Extras matter because Nando's prices across the UK add up item by item.",
    tips: [
      { h: 'Add protein wisely', p: "A grilled chicken breast extra costs £4.25 and adds about 138 kcal. Two boneless thighs cost £5.25 and add about 353 kcal. You will find both of these listed on the [sauces and extras](/sauces/) page." },
      { h: 'Watch the dressings', p: "Creamy dressings and cheese push calories up quickly, even on a leafy plate. A small PERi-PERi Drizzle costs £1.25 and adds about 97 kcal more. Ask for sauces on the side if you want control." },
      { h: 'Compare with chicken', p: "A [Chicken Butterfly](/peri-peri-chicken/chicken-butterfly/) with broccoli costs £15.00 and has about 364 kcal. That plate gives much more protein than most of the salads listed here. You can use the [nutrition calculator](/nutrition-calculator/) to test your own favourite mix." },
      { h: "Think about fullness", p: "A bowl with grains or rice usually keeps you satisfied for longer than leaves. Adding a protein extra can also stop you wanting snacks later that afternoon. Decide on your hunger first, then choose the base that fits it best." },
    ],
    faqs: [
      { question: "What is the lowest calorie Nando's salad?", answer: "The Mediterranean Salad has about 350 kcal on the figures used on this page. Dressing changes and extra toppings can push that number higher quickly." },
      { question: 'Are there vegan bowls on the menu?', answer: "The Spicy Rice Bowl and Hearty Bowl are tagged vegan in our menu data. Confirm toppings and sauces with staff, because add ons may contain dairy." },
      { question: 'How much does a salad cost?', answer: "Caesar and Mediterranean salads cost £9.50 each at the branch we checked. Lunch Fix bowls start at £9.95, so extras may cost more." },
      { question: 'Do salads include chicken?', answer: "Most salads here are listed without chicken, so you add it separately if wanted. Read each card carefully and ask your server about the current recipe." },
      { question: "Are the salads suitable without gluten?", answer: "Some salads list no gluten ingredients, but croutons and extras can change that. Check our [gluten free guide](/nandos-gluten-free-menu/) and tell staff before you order." },
    ],
    conclusion: "Nando's salads and bowls suit lighter eaters, plant based diners and anyone wanting grains. Compare price and calories on this page, then decide if you need extra protein. Check your local UK menu for the latest toppings and bowl prices.",
  },

  platters: {
    intro: [
      "Searching for Nando's sharing platters usually means you are feeding two people or a crowd. You want to know how much food arrives and what it costs. This page compares each platter with prices, calories and serving advice.",
      "We found the Full Platter at £29.95 and the Family Platter at £59.95. Each platter pairs grilled chicken with sides for the table. Use the cards below to match a platter to your group.",
    ],
    guideTitle: "Nando's Platter Menu With Prices",
    guideIntro: "Platters save you from ordering many separate dishes for one shared table. Here is how each size works and who it suits best. Platter costs can differ between UK restaurants, especially in busy city centres.",
    rows: [
      {
        h: 'Full Platter for Two',
        img: 'full-platter',
        p: [
          "The [Full Platter](/platters-menu/full-platter/) costs £29.95 and serves a meal for two people. It brings a whole chicken with two large or four regular sides. The chicken figure is about 1,159 kcal before your chosen sides.",
          "A whole chicken alone costs £17.25, so sides make up much of the extra value. Try picking a mix of chips and vegetables to give the table balance.",
        ],
      },
      {
        h: 'Boneless and XL Wing Platters',
        img: 'boneless-platter',
        p: [
          "The [Boneless Platter](/platters-menu/boneless-platter/) costs £31.25 and includes a butterfly and four boneless thighs. It also comes with two large or four regular sides to share. The listed figure is about 1,037 kcal before any of your sides are added.",
          "The XL Wing Platter costs £29.95 with fifteen wings and sides, near 1,178 kcal. Wing fans usually get the most fun from this one. It is also easy to share because each wing makes a neat single portion.",
        ],
      },
      {
        h: 'Family and All in Platters',
        img: 'family-platter',
        p: [
          "The [Family Platter](/platters-menu/family-platter/) costs £59.95 and is meant for four to six people. Listed chicken calories are about 2,317, so each guest gets a fair share. Four people pay about £15 each, and six pay about £10. Order extra sides if your group includes several big eaters or hungry teenagers.",
          "The All in Platter adds bottomless drinks for two people sharing a meal. We have not checked its price, so ask your branch before ordering it.",
        ],
      },
    ],
    tipsTitle: 'How to Order Platters Smartly',
    tipsIntro: "Good side choices and a clear headcount make a shared meal much easier. A little planning helps UK families get the most from each shared order.",
    tips: [
      { h: 'Count your diners', p: "Two hungry adults usually fit a platter for two without ordering extra mains. A family of four or five can share the Family Platter comfortably. Add a starter only if your group arrives very hungry." },
      { h: 'Mix your sides', p: "Choose one filling side, one fresh side and one fun side for variety. Corn, rice and slaw balance rich chips well on a shared plate. You can browse the [sides menu](/sides-menu/) to compare the calorie figures for each." },
      { h: 'Agree the spice early', p: "Platter chicken can be basted in your chosen spice, so check what everyone enjoys. A mild base keeps cautious eaters happy at the table. Extra sauces on the table let spice fans add more heat as they eat." },
      { h: "Compare with single orders", p: "Add up what each person would order alone before you pick a platter. Platters usually suit people who are happy to share the same chicken and sides. Separate mains work better when everyone wants a very different kind of dish." },
    ],
    faqs: [
      { question: "How much is a Nando's Family Platter?", answer: "The Family Platter costs £59.95 and suits four to six people on our checked menu. Please note that London or airport branches may charge a very different amount." },
      { question: 'Which platter is best for two?', answer: "The Full Platter and XL Wing Platter both cost £29.95 for two people. Choose a whole chicken or wings depending on what you both enjoy more." },
      { question: 'Do platter calories include sides?', answer: "Listed calories mainly reflect the chicken, so sides will add more energy to the total. You can use the [nutrition calculator](/nutrition-calculator/) to add your chosen sides accurately." },
      { question: 'Can platters be shared with vegetarians?', answer: "Platters are built around chicken, so vegetarians should order separate dishes. The [vegan and veggie menu](/vegan-menu/) has wraps, burgers and bowls to share alongside." },
      { question: "Can I split a platter between three people?", answer: "Three people can share a platter for two if they also add a starter. Hungrier groups of three may prefer an extra chicken portion or another side." },
    ],
    conclusion: "Nando's sharing platters make group meals simple, especially for families and couples who like variety. Match the platter to your headcount, then pick sides everyone will enjoy. Compare this UK price list with calories before booking your next meal out.",
  },

  veggie: {
    intro: [
      "People searching for the Nando's vegan menu want to know what is plant based. Vegetarians also need a clear view of cheese dishes and patties. This page separates the choices with prices, calories and allergen notes.",
      "The Great Imitator Wrap and Beanie dishes cost £8.95 on the menu we checked. The Big Cheese costs £9.95 and uses grilled halloumi for flavour. Use the table below to compare every option before you order.",
    ],
    guideTitle: "Nando's Vegan Menu and Veggie Prices",
    guideIntro: "Nando's marks plant based items with an icon, and some dishes are vegetarian only. Check the groups below so you pick the right plate. Think of it as a vegan menu with prices for UK visitors.",
    rows: [
      {
        h: 'The Great Imitator Wrap',
        img: 'great-imitator-wrap',
        p: [
          "The [Great Imitator Wrap](/vegan-menu/great-imitator-wrap/) costs £8.95 and has about 486 kcal on its own. It is tagged vegan and now uses the PERi-Plant Fillet filling. The order menu shows a new recipe tag on this wrap. You can usually have the fillet grilled in your favourite PERi-PERi spice level.",
          "Add Spicy Rice for £4.50 and your total comes to £13.45. That plate has roughly 732 kcal and stays fully plant based on paper.",
        ],
      },
      {
        h: 'Beanie Burger, Wrap and Pitta',
        img: 'beanie-burger',
        p: [
          "The [Beanie Burger](/vegan-menu/beanie-burger/) costs £8.95 with about 562 kcal and 20g of protein. The wrap has 644 kcal and the pitta has 632 kcal. All three are vegetarian rather than vegan because of cheese.",
          "The patty mixes chickpeas, sweetcorn, peas and cheddar into one savoury filling. You can also buy a Beanie Patty extra for £4.20. It can turn a bowl or salad into a more filling vegetarian main.",
        ],
      },
      {
        h: 'The Big Cheese and Bowls',
        img: 'the-big-cheese',
        p: [
          "The Big Cheese costs £9.95 and has 748 kcal with thick grilled halloumi. Pineapple salsa and garlic mayo make it sweet, tangy and quite rich. It really suits vegetarians who enjoy a bigger and much saucier burger.",
          "The [Spicy Rice Bowl](/salads-bowls/spicy-rice-bowl/) at £9.95 offers a lighter vegan route. Some chickpea dishes and the mushroom pitta vary by branch. Please check your own restaurant if one of those is your usual order.",
        ],
      },
    ],
    tipsTitle: 'How to Eat Plant Based at Nando\'s',
    tipsIntro: "A few checks help you avoid hidden dairy, egg or shared cooking surprises. The same checks help you compare Nando's prices on this UK price list.",
    tips: [
      { h: 'Pick vegan sides', p: "Chips, Spicy Rice, rainbow slaw and long stem broccoli are tagged vegan here. Macho peas and corn options vary, so read each card first. Our [sides menu](/sides-menu/) lists the dietary tags and calories for every side." },
      { h: 'Check your sauces', p: "Garlic PERinaise is tagged vegan at £1.25, while regular PERinaise is vegetarian only. Both Chilli Jam and the PERi-PERi Drizzle are also tagged as vegan. It is always worth asking staff whether a recipe has changed recently." },
      { h: 'Share starters', p: "Houmous with PERi-PERi Drizzle and Sweet Potato Wedges are vegan starters at £5.50. Spicy Mixed Olives cost £4.50 and make a light opener. You can find more sharing ideas on the [starters menu](/starter-menu/) as well." },
      { h: "Think about protein", p: "Plant based plates can be lower in protein than the grilled chicken dishes. A PERi-Plant Fillet extra costs £4.20 and adds about 100 kcal. Houmous and grains also help to make your meal feel more satisfying overall." },
    ],
    faqs: [
      { question: "Is the Beanie Burger vegan at Nando's?", answer: "No, our data lists the Beanie Burger as vegetarian because it contains cheddar. Choose The Great Imitator Wrap if you need a plant based main." },
      { question: 'Are plant based foods cooked separately?', answer: "Kitchens share grills and fryers, so cross contact with animal products can happen. Tell staff your needs before ordering and read the [allergen guide](/allergen-menu/)." },
      { question: 'Which vegan main is lowest in calories?', answer: "The Hearty Bowl starts at about 432 kcal, which is the lowest listed vegan bowl. The Great Imitator Wrap follows with about 486 kcal on its own." },
      { question: 'How much protein can vegetarians get?', answer: "Beanie dishes give about 20g to 22g of protein per serving on their own. Halloumi extras add more, though they also add calories and cost." },
      { question: "What is the difference between vegan and vegetarian here?", answer: "Vegan dishes use no animal ingredients, while vegetarian dishes may include milk or egg. Always read the tag on each card, because similar dishes can differ." },
    ],
    conclusion: "The Nando's vegan menu and veggie range give enough choice for a satisfying meal. Pick a vegan main or a cheese dish, then add sides and sauces. Always confirm ingredients at your UK branch, especially if allergies affect you.",
  },

  nandinos: {
    intro: [
      "Parents searching for the Nando's kids menu want a clear price and safe choices. They also want to know the age limit and what comes with it. This page answers those questions with pictures, calories and simple advice.",
      "Every Nandinos main cost £6.95 on the order menu we checked in December. The meals are designed for children under ten years of age. Ask your restaurant what else is included before you place the order.",
    ],
    guideTitle: "Nandinos Kids Menu With Prices",
    guideIntro: "Children can pick from chicken, pasta or a small pitta at the same price. Here is what each choice offers and its calorie count. Families across the UK can use these figures as a simple price list.",
    rows: [
      {
        h: 'Nandino Burger and Little Pitta',
        img: 'nandino-burger',
        p: [
          "The [Nandino Burger](/kids-menu/nandino-burger/) costs £6.95 and has about 285 kcal in the main. It holds a small grilled chicken fillet in a soft Portuguese roll. Children who like handheld food usually find it easy to eat.",
          "The Little Pitta also costs £6.95 and has about 302 kcal. It fills a mini pitta with grilled chicken and fresh lettuce. It is a good size for children who want to hold their own food.",
        ],
      },
      {
        h: 'Chicken Wings and Chicken Breast',
        img: 'nandino-3-wings',
        p: [
          "Three Nandino wings cost £6.95 with about 235 kcal and roughly 32g of protein. The chicken breast fillet costs £6.95 and has only about 138 kcal. Both of these are simple grilled options that come without a bread base.",
          "Choose Plain...ish or Lemon and Herb for children who dislike heat. The [spice levels guide](/nandos-spice-levels/) shows how mild each option feels. Sauce can always be added at the table if your child wants to experiment.",
        ],
      },
      {
        h: 'Mac and Cheese and Drinks',
        img: 'nandino-mac-cheese',
        p: [
          "The [Nandino Mac and Cheese](/kids-menu/nandino-mac-cheese/) costs £6.95 with about 435 kcal. It is vegetarian and gives a soft, creamy meal for fussy eaters. Add vegetables from the sides if your child enjoys them.",
          "Pip Organic juices cost £2.50 each on the order menu. Apple has about 77 kcal and pineapple with mango has about 95. Both come in small cartons, which are easy for little hands to manage.",
        ],
      },
    ],
    tipsTitle: 'Tips for Ordering for Children',
    tipsIntro: "A few easy steps make family meals calmer and keep everyone fed well. They also help you compare Nando's prices before a UK family visit.",
    tips: [
      { h: 'Ask what is included', p: "The extras that come with a Nandinos meal can change between restaurants. Ask about sides, drinks and dessert before you order your child's meal. This avoids surprises when the bill arrives at the table." },
      { h: 'Check allergens early', p: "Speak to a manager about any allergy before choosing food for your child. Shared grills and fryers mean traces may appear in some dishes. Our [allergen guide](/allergen-menu/) is a helpful place to start your first check." },
      { h: 'Plan the adult plates', p: "A [1/4 Chicken](/peri-peri-chicken/quarter-chicken/) costs £6.75 if an adult wants a small plate. Larger families can also share the [Family Platter](/platters-menu/family-platter/), which costs £59.95. Compare both of these choices against your budget before you decide what suits." },
      { h: "Keep portions realistic", p: "Younger children may not finish a full meal, so avoid ordering too many extras. You can add another side later if your child is still feeling hungry. Sharing from an adult plate is another easy way to try new flavours." },
    ],
    faqs: [
      { question: "How much is a Nando's kids meal?", answer: "Every Nandinos main costs £6.95 at the branch we checked outside London. Prices can differ in other restaurants, so confirm your own menu first." },
      { question: 'What age is Nandinos for?', answer: "The Nandinos menu is meant for children under ten years old on our figures. Older children with bigger appetites may prefer a quarter chicken or burger." },
      { question: 'Which kids dish has the fewest calories?', answer: "The Nandino chicken breast fillet has about 138 kcal, the lowest main listed here. Sides and drinks add to that figure, so total them up." },
      { question: 'Is there a dessert for children?', answer: "A soft swirl is listed with the Nandinos choices on this site's menu data. Ask whether it comes with your meal, since details can change." },
      { question: "Can adults order from the Nandinos menu?", answer: "The Nandinos menu is designed for children, so adults should expect to order elsewhere. Smaller adult appetites can try three wings or a quarter chicken instead." },
    ],
    conclusion: "The Nando's kids menu keeps ordering simple with one price for each main. Pick a gentle spice, ask what comes included and mention any allergies. Check current UK prices at your restaurant before the family sits down.",
  },
};
