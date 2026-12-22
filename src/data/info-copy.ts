import { SITE_INFO } from './site';
import { MENU_ITEMS, MENU_CATEGORIES } from './menu';
import { LISTED_LOCATIONS } from './published-locations';
import type { LegalSection } from './legal-copy';

// About and Contact page copy. Same owner rules as legal-copy.ts: paragraphs max 55 words,
// sentences 10 to 15 words, no dashes, 600 to 800 words per page, nothing unverifiable.
const MAIL = SITE_INFO.email;
const DISHES = MENU_ITEMS.length;
const CATS = MENU_CATEGORIES.length;
const BRANCHES = LISTED_LOCATIONS.length; // branches shown in the finder

export const ABOUT_LEAD =
  "Nando's Menu UK is an independent guide to UK menu prices, calories, allergens and branches, built to be quick and clear.";

export const ABOUT_SECTIONS: LegalSection[] = [
  {
    h: "What Is Nando's Menu UK?",
    p: [
      `Nando's Menu UK is a free guide to the Nando's menu across the UK. It lists ${DISHES} dishes with prices, calories, protein and allergen details.`,
      "We are independent and not connected to the Nando's company in any way. To order food, please use the official Nando's website or app.",
    ],
    links: [{ label: "Official Nando's UK website", href: SITE_INFO.officialSite }],
  },
  {
    h: 'Why Did We Build This Guide?',
    p: [
      'Many people check a menu on a phone while they decide what to eat. We built this guide to put price, calories and allergens in one place.',
      'Each dish has its own page, so you can find facts in seconds. We also wanted one place to compare dishes side by side.',
    ],
  },
  {
    h: 'What Can You Do on This Site?',
    p: ['Here is what you can do with the guide today, in plain terms.'],
    list: [
      `Compare prices and calories for every dish across ${CATS} menu categories.`,
      'Build a meal in the nutrition calculator and see your total calories.',
      'Check all 14 allergens for each dish in the allergen menu.',
      `Find ${BRANCHES} UK branches with addresses and opening hours near you.`,
      'Ask Menu Buddy a question and get an answer from our own data.',
      'Read guides on halal, spice levels, gluten free, breakfast and Christmas.',
    ],
    links: [
      { label: 'Nutrition calculator', href: '/nutrition-calculator/' },
      { label: 'Allergen menu', href: '/allergen-menu/' },
      { label: 'Branch finder', href: '/locations/' },
    ],
  },
  {
    h: 'What Does a Dish Page Show?',
    p: [
      'Each dish page shows price, calories, protein, allergens and size options. It also shows calories as a share of a 2,000 kcal day.',
      'Where a side combo saves money, the meal deal check shows the difference.',
    ],
  },
  {
    h: 'Where Does Our Menu Data Come From?',
    p: [
      "Prices and calories were checked against the Nando's order menu on 4 December 2026. Breakfast details come from the official Gatwick menu printed on 16 June 2026.",
      'Our prices reflect a standard branch outside London, so yours may differ. Some prices, such as large sides and combo meals, may be less certain. If we cannot confirm a fact, we leave it out.',
    ],
    links: [{ label: 'Credits and sources', href: '/credits/' }],
  },
  {
    h: 'How Do We Keep the Guide Accurate?',
    p: [
      'We update pages when we see a menu change or a reader reports an error. Readers can email us with a page link and the figure they think is wrong.',
      'We avoid popularity claims and rankings, because we cannot prove them.',
    ],
  },
  {
    h: 'Who Is This Guide For?',
    p: [
      'It suits families who plan a group order and compare platter prices. It helps people who count calories to check a meal before ordering.',
      'It gives allergy sufferers a starting point before they speak to staff. It helps halal and vegetarian diners find suitable dishes and branches.',
    ],
  },
  {
    h: 'What Is Menu Buddy?',
    p: [
      'Menu Buddy is the chat button at the bottom right of every page. It answers questions using only the data on this site.',
      'It is not an AI model, so it never invents a dish or price. If it has no answer, it says so instead of guessing.',
    ],
  },
  {
    h: 'What Do We Not Do?',
    p: ['These limits keep the guide honest and safe for everyone to use.'],
    list: [
      'We do not take orders, bookings or payments of any kind.',
      "We do not claim any link with Nando's or its staff.",
      'We do not give medical or dietary advice, only menu facts.',
      'We do not accept payment to rank or praise any dish.',
    ],
  },
  {
    h: 'How Is the Site Funded?',
    p: [
      'The site is free to use and carries no adverts today. If that changes, we will say so in our privacy policy.',
      "We receive no payment, products or help of any kind from Nando's.",
    ],
    links: [{ label: 'Privacy Policy', href: '/privacy-policy/' }],
  },
  {
    h: 'How Can You Report a Mistake?',
    p: [
      `Email us at ${MAIL} with the page link and the correction you suggest. Our contact page explains what to include and what we can help with.`,
    ],
    links: [
      { label: `Email ${MAIL}`, href: `mailto:${MAIL}` },
      { label: 'Contact page', href: '/contact-us/' },
    ],
  },
];

export const CONTACT_LEAD =
  "Contact Nando's Menu UK to report a wrong price, a menu change, a branch update or a privacy request.";

export const CONTACT_SECTIONS: LegalSection[] = [
  {
    h: "How Can You Contact Nando's Menu UK?",
    p: [
      `The best way to reach us is by email at ${MAIL}. We do not offer phone, live chat with a person or social media support at present.`,
      'We aim to reply within a few working days, but busy weeks may take longer.',
    ],
    links: [{ label: `Email ${MAIL}`, href: `mailto:${MAIL}` }],
  },
  {
    h: 'What Should You Include in Your Message?',
    p: ['A clear message lets us check and fix the problem much faster. Please add these details so we can act on it quickly.'],
    list: [
      'The web address of the page that needs a correction.',
      'The dish or branch name and the figure you think is wrong.',
      'Where you saw the correct figure, such as a menu photo or receipt.',
      'The date you checked, and the branch name if prices differ.',
    ],
  },
  {
    h: 'What Can We Help With?',
    p: ['We aim to read every message and can help with the topics below.'],
    list: [
      'Wrong prices, calories, protein figures or allergen details on any page.',
      "New dishes, changed names or dishes that Nando's has removed.",
      'Branch details such as opening hours, phone numbers and addresses.',
      'Broken links, display problems and ideas for new guides or tools.',
      'Privacy requests, copyright notices and other questions about the site itself.',
    ],
  },
  {
    h: 'What Can We Not Help With?',
    p: [
      "We cannot take orders, process refunds or handle complaints about a restaurant visit. Please use the official Nando's website, app or help centre for those requests.",
      'We also cannot give medical advice or promise a dish is safe for you. If you have a serious allergy, always speak to restaurant staff first.',
    ],
    links: [{ label: "Official Nando's UK website", href: SITE_INFO.officialSite }],
  },
  {
    h: 'What Happens After You Write?',
    p: [
      'We read your message and check the facts you give us. If we need more detail, we reply with a short question.',
      'Once we confirm a fix, we update the page on the site. We may not reply to every message, such as spam or abuse.',
    ],
  },
  {
    h: 'How Do We Handle Corrections?',
    p: [
      "We check each report against a published Nando's menu or another reliable source. We fix confirmed errors as soon as we can and update the page.",
      'If we cannot confirm a report, we may leave the page unchanged. Prices differ by branch, so a lower price at yours is not always a mistake.',
    ],
  },
  {
    h: 'Can You Report a Wrong Answer From Menu Buddy?',
    p: [
      'Yes, send us the question you asked and the answer you received. Menu Buddy only uses our site data, so errors usually come from that data.',
      'We fix the source page, and the chat then gives the right answer.',
    ],
  },
  {
    h: 'What Should You Not Send Us?',
    p: [
      'Please do not send passwords, card numbers or other sensitive personal details. We never need them, and no genuine request from us will ask.',
      'Please also avoid sharing medical details, since we cannot give health advice.',
    ],
  },
  {
    h: 'Is Your Message Kept Private?',
    p: [
      'We use your email only to reply to you and fix the issue. We do not add you to a mailing list or share your details.',
      'Our privacy policy explains in more detail how we handle email messages.',
    ],
    links: [{ label: 'Privacy Policy', href: '/privacy-policy/' }],
  },
  {
    h: 'Are You a Copyright Owner or Brand Representative?',
    p: [
      'If you own content on this site, please read our DMCA policy first. It explains how to send a notice and what details we need.',
      'Please write from an official address, and say which page concerns you.',
    ],
    links: [{ label: 'DMCA Policy', href: '/dmca-policy/' }],
  },
  {
    h: 'Where Can You Find Answers Before You Write?',
    p: [
      'Many common questions already have answers on our guide pages. Try Menu Buddy, the chat button at the bottom right, for a quick answer.',
      'For allergen questions, start with our allergen menu before you email us. For halal questions, read our halal guide and the official Nando\'s halal page. For branch questions, use the branch finder to see hours and addresses.',
    ],
    links: [
      { label: 'Allergen menu', href: '/allergen-menu/' },
      { label: 'Is Nando\'s halal?', href: '/is-nandos-halal/' },
      { label: 'Branch finder', href: '/locations/' },
      { label: 'Disclaimer', href: '/disclaimer/' },
    ],
  },
  {
    h: 'Can You Suggest a New Guide or Feature?',
    p: ['We welcome ideas for new guides, tools and menu comparisons. Tell us what you could not find, and we will consider it.'],
  },
];
