import type { CategoryCopy } from '../category-copy';

// Halal guide copy. Rules (CLAUDE.md): never "only 13", never name HFA, point to nandos.co.uk/halal.
// "Halal chicken may be served in any of our restaurants" is from the small print of Nando's
// own Gatwick menu (printed 16 June 2026).
export const HALAL_COPY: CategoryCopy = {
  intro: [
    "Is Nando's halal in the UK, and which branches can you trust? Only selected Nando's restaurants in the UK serve halal chicken today. Nando's official list covers more than 100 UK restaurants with halal chicken.",
    'This guide explains what halal means at Nando\'s and who authorises it. We also list halal branches that we have matched to the official list. Always confirm your branch on nandos.co.uk/halal before you travel there.',
  ],
  guideTitle: "Nando's Halal Guide: What You Need to Know",
  guideIntro:
    "Each row answers one question people ask about Nando's halal chicken in the UK. We use Nando's own statements and menus, and we flag anything we cannot confirm. Use the branch list above to find a halal Nando's near you.",
  rows: [
    {
      h: "Is Nando's Halal in the UK?",
      img: 'half-chicken',
      p: [
        "Nando's is not halal across the whole of its UK chain. Selected restaurants serve halal chicken, and Nando's keeps the full list on its website. That list has more than 100 UK restaurants, from London up to Glasgow.",
        'Halal status covers the chicken at those branches, not every item on the menu. The [1/2 Chicken](/peri-peri-chicken/half-chicken/) costs £9.75 at a standard branch and comes to 579 kcal. At a listed halal branch, the chicken on that plate is halal.',
      ],
    },
    {
      h: "Which Nando's Restaurants Are Halal?",
      img: 'quarter-chicken',
      p: [
        "This page lists halal branches in London, the Midlands, the North, Scotland and Wales. Each one appears on Nando's official halal list for the UK. The official list is much longer, so check it for other branches.",
        'Halal branches are signposted in the restaurant as well as on the Nando\'s website. If you cannot see a notice, ask the team before you order. Branches can join or leave the list, so check again before each visit.',
      ],
    },
    {
      h: "Is Nando's Halal Chicken Stunned?",
      img: 'chicken-butterfly',
      p: [
        "Nando's says its halal chickens are stunned before they are hand slaughtered. Some Muslims accept stunned halal meat, while others choose not to eat it. This is a personal choice, so follow the view of your own scholar.",
        'If you only eat unstunned meat, Nando\'s halal chicken may not suit you. The vegetarian dishes are another option, and we cover them further down. Ask the team any question about sourcing before you place your order.',
      ],
    },
    {
      h: "Who Certifies Nando's Halal Chicken?",
      img: '10-chicken-wings',
      p: [
        "Nando's says its halal chicken is authorised by leading Halal Food Authorities. It does not name a single certifying body on its halal page. That makes the certificate details hard to check online before a visit.",
        'You can ask the team at a halal branch to show you the certificate. Staff can also confirm which dishes use the halal chicken that day. We do not name a certifier here, because Nando\'s does not name one.',
      ],
    },
    {
      h: "Is Everything Halal at a Halal Nando's?",
      img: 'grilled-chicken-burger',
      p: [
        'The halal status applies to the chicken, not to the whole restaurant. Halal branches still sell beer, wine and cider like other Nando\'s restaurants. There are no pork dishes on the current Nando\'s UK menu in our data.',
        'Burgers, wraps and pittas use the same chicken as the plates at that branch. The [Grilled Chicken Burger](/burgers-pittas-wraps/grilled-chicken-burger/) costs £8.95 and comes to 448 kcal. Check sauces and sides with the team if other ingredients matter to you.',
      ],
    },
    {
      h: 'Can a Non Halal Branch Serve Halal Chicken?',
      img: '5-chicken-wings',
      p: [
        "Nando's menus carry small print saying halal chicken may be served in any restaurant. So a branch off the list could use halal chicken on some days. That does not make the branch halal, and you cannot rely on it.",
        'For a halal meal, choose a branch that appears on the official list. If you are already at another branch, ask the team which chicken they use. Do not assume the chicken is halal because of that small print.',
      ],
    },
    {
      h: "Vegetarian Options at Any Nando's",
      img: 'great-imitator-wrap',
      p: [
        'With no halal branch nearby, the vegetarian and vegan dishes are worth a look. [The Great Imitator Wrap](/vegan-menu/great-imitator-wrap/) is a vegan wrap that costs £8.95 for 486 kcal. The Beanie Burger also costs £8.95 and comes to 562 kcal.',
        "Nando's says its kitchens aim to keep meat and non meat foods apart. It also says it cannot guarantee this, because grills and tools are shared. Ask the team about cooking methods if this matters for your diet.",
      ],
    },
  ],
  tipsTitle: "Six Tips for Finding a Halal Nando's",
  tipsIntro:
    'These steps help you check a branch before you sit down to eat. They take only a few minutes and save a wasted trip.',
  tips: [
    { h: 'Check the Official List First', p: 'Open nandos.co.uk/halal before you leave home and search for your branch. It is the list that Nando\'s itself keeps up to date.' },
    { h: 'Look for the Notice', p: 'Halal branches are signposted inside the restaurant itself as well as online. Look near the entrance or ask the team when you arrive.' },
    { h: 'Ask to See the Certificate', p: 'You can ask staff at a halal branch to show you the certificate. This helps if you want to know who authorised the chicken.' },
    { h: 'Check Before Each Visit', p: 'Branches can join or leave the halal list over time. A branch that was halal last year may have changed since then.' },
    { h: 'Focus on the Chicken Dishes', p: 'The halal status covers the chicken, so plates and burgers are the focus. Use our [PERi-PERi chicken menu](/peri-peri-chicken/) to compare every cut and price first.' },
    { h: 'Use Our Branch Pages', p: 'Our [UK locations finder](/locations/) shows the address and hours of each branch. Match it with the official halal list before you set off.' },
  ],
  faqs: [
    {
      question: "Is Nando's halal in the UK?",
      answer: 'Not every branch is halal, but selected UK restaurants serve halal chicken. Nando\'s official list has more than 100 UK restaurants on it. Check nandos.co.uk/halal for the current list of branches before you go.',
    },
    {
      question: "How many Nando's restaurants are halal in the UK?",
      answer: "Nando's official list has more than 100 UK restaurants with halal chicken. The exact number changes as branches join or leave the list. This page shows the halal branches we have matched to that list.",
    },
    {
      question: "Is Nando's halal chicken stunned before slaughter?",
      answer: "Yes, Nando's says its halal chickens are stunned before hand slaughter. Some Muslims accept this, while others choose not to eat stunned meat. Follow the guidance of your own scholar or community on this point.",
    },
    {
      question: "Who authorises Nando's halal chicken?",
      answer: "Nando's says leading Halal Food Authorities authorise its halal chicken. It does not name one certifying body on its halal page. Ask the team at a halal branch to show you the certificate.",
    },
    {
      question: "Do halal Nando's branches serve alcohol?",
      answer: 'Yes, halal branches still serve beer, wine and cider to customers. The halal status covers the chicken rather than the whole restaurant. Speak to the team if you have questions about this.',
    },
    {
      question: "Does Nando's serve pork in the UK?",
      answer: 'Our menu data for the UK shows no pork dishes at all. The menu centres on chicken, halloumi and plant based dishes. Check our full [menu with prices](/) to see every dish.',
    },
    {
      question: "How do I know if my local Nando's is halal?",
      answer: 'Search for your town on nandos.co.uk/halal to see if your branch appears. You can also look for the halal notice inside the restaurant. Our [locations page](/locations/) shows the address and hours of each branch.',
    },
    {
      question: "Is Nando's halal chicken more expensive?",
      answer: 'We have not seen a separate price list for halal branches. Our prices come from a standard branch menu outside London. Check the app for the exact price at the halal branch you choose.',
    },
  ],
  conclusion:
    "Nando's is halal only at selected UK restaurants, and the halal status covers the chicken. Nando's says its halal birds are stunned and authorised by leading halal authorities. Check nandos.co.uk/halal before each visit, because the list changes over time. Then use our menu with prices to plan your meal.",
};
