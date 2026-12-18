import { SITE_INFO } from './site';

// Legal page copy. Owner rules: paragraphs max 55 words, sentences 10 to 15 words, no dashes,
// easy English, 600 to 800 words per page. Written to match what the site really does:
// no accounts, no cookies set today, local storage for saved branches, Google Fonts, Leaflet via
// unpkg, OpenStreetMap tiles and the postcodes.io lookup. Update PRIVACY when analytics or ads go live.
export interface LegalLink {
  label: string;
  href: string;
}
export interface LegalSection {
  h: string;
  p: string[];
  list?: string[];
  links?: LegalLink[];
}
export interface LegalPage {
  slug: string;
  title: string;
  lead: string;
  sections: LegalSection[];
}

export const LEGAL_UPDATED = '6 December 2026';
const MAIL = SITE_INFO.email;

export const LEGAL_PAGES: LegalPage[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    lead: "How Nando's Menu UK handles visitor data, cookies, browser storage, outside services and your UK GDPR rights.",
    sections: [
      {
        h: 'Who Are We and What Does This Policy Cover?',
        p: [
          "Nando's Menu UK is an independent guide to Nando's UK menu prices, calories and allergens. We are an independent site and are not connected to the Nando's company. This policy explains what data the site uses and why.",
          `The site owner is the data controller for the limited data described here. You can contact us at ${MAIL} about anything in this policy.`,
        ],
      },
      {
        h: 'What Personal Data Does This Site Collect?',
        p: [
          'We do not ask you to create an account, log in or pay for anything. We do not run a comments section or a newsletter signup.',
          'Our hosting provider may keep standard server logs for security and reliability. These logs can include your IP address, browser type, requested pages and request times.',
        ],
      },
      {
        h: 'Does This Site Use Cookies or Browser Storage?',
        p: [
          'The site does not set advertising cookies at the moment. It does use your browser local storage to remember a few choices on your device.',
        ],
        list: [
          'Saved branches: the branches you choose to save stay on your device only.',
          'Active branch: the branch you set as yours is remembered for your next visit.',
          'Recent dishes: the dishes you opened lately are listed so you can return quickly.',
        ],
      },
      {
        h: 'Where Is Your Browser Storage Kept?',
        p: [
          'This data never leaves your browser, and you can clear it in your browser settings. Clearing it only removes your saved branches and recent dishes from this device.',
          'When we switch on analytics, this page will list every cookie it sets. We will ask for your consent first where the law requires it.',
        ],
      },
      {
        h: 'Which Outside Services Does the Site Contact?',
        p: [
          'Some features load files from other companies, so their servers see your IP address. We list each service below so you know what happens.',
        ],
        list: [
          'Google Fonts: the Poppins typeface loads from Google servers on every page.',
          'Leaflet on unpkg: branch maps load their map code from the unpkg network.',
          'OpenStreetMap: map tiles load from OpenStreetMap servers when you open a map.',
          'Postcodes.io: a postcode you type into branch search is sent to this free lookup service.',
        ],
        links: [
          { label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy' },
          { label: 'OpenStreetMap Foundation Privacy Policy', href: 'https://osmfoundation.org/wiki/Privacy_Policy' },
        ],
      },
      {
        h: 'Does the Site Use Your Location?',
        p: [
          'The branch finder offers a button that uses your current location. Your browser asks for permission before it shares any location data.',
          'We use those coordinates only inside your browser to sort branches by distance. We never send them to our own server or store them.',
        ],
      },
      {
        h: 'Does Menu Buddy Store What You Ask?',
        p: [
          'Menu Buddy answers your questions using menu data that already sits in your browser. Your question is not sent to any AI service or outside company.',
          'If analytics is switched on, we may record the wording of questions asked. Please do not type personal details such as names, emails or phone numbers.',
        ],
      },
      {
        h: 'Does the Site Use Analytics or Advertising?',
        p: [
          'The site loads Google Tag Manager, a Google tool that manages other website tags. We may use it to run Google Analytics, which measures how visitors use our pages. We also use Google Search Console, and the site shows no adverts.',
          'Google may set cookies on your device for these two services. If we add advertising later, we will name our ad partners here. We will also explain how you can opt out of personalised ads.',
        ],
        links: [
          { label: 'How Google uses data from sites that use its services', href: 'https://policies.google.com/technologies/partner-sites' },
          { label: 'Google Analytics opt out browser add on', href: 'https://tools.google.com/dlpage/gaoptout' },
        ],
      },
      {
        h: 'Who Sees Your Data and How Long Do We Keep It?',
        p: [
          'We keep emails only as long as we need to answer you. We do not sell your data or share it for marketing.',
          'Hosting and email providers handle data for us under their own terms. They may process it outside the UK under standard safeguards.',
        ],
      },
      {
        h: 'What Are Your Rights Under UK GDPR?',
        p: [
          'You can ask to see, correct or delete personal data we hold about you. You can also object to or restrict how we use it.',
          `Email ${MAIL} and we will reply within one month of your request. If you are unhappy, you can complain to the Information Commissioner's Office at ico.org.uk.`,
        ],
        links: [{ label: "Information Commissioner's Office", href: 'https://ico.org.uk' }],
      },
      {
        h: 'Is This Site for Children, and Will This Policy Change?',
        p: [
          'This site is for a general audience and is not aimed at children under 13. We do not knowingly collect personal information from children under that age.',
          'We may update this policy when our tools or the law change. The updated date at the top of this page shows the latest version.',
          `Send any privacy question to ${MAIL} and we will help.`,
        ],
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms of Use',
    lead: "The rules for using Nando's Menu UK, a reference guide to menu prices, calories and allergens with no ordering.",
    sections: [
      {
        h: 'What Do You Agree to by Using This Site?',
        p: [
          'By using this website, you agree to follow these terms of use. If you disagree with any part, please stop using the site.',
        ],
      },
      {
        h: 'What Is This Site and What Is It Not?',
        p: [
          "Nando's Menu UK is an independent guide and is not connected to the Nando's company. We do not take food orders, table bookings, payments or deliveries.",
          "To place an order, please use the official Nando's website or app. Those official channels handle your payment, your food and any delivery.",
        ],
        links: [{ label: "Official Nando's UK website", href: SITE_INFO.officialSite }],
      },
      {
        h: 'Can You Rely on the Prices, Calories and Allergens?',
        p: [
          'We try to keep every price, calorie figure and allergen detail accurate. Our prices use a standard branch outside London as the starting point.',
          "Airports, London branches and delivery apps often charge more than we list. Menus change without notice, so some figures may be out of date. Always check the official Nando's menu before you order or pay.",
          'Allergen information needs extra care, because kitchens share grills and fryers. If you have an allergy, never rely on this site alone. Tell the restaurant team about your allergy before you place any order.',
        ],
      },
      {
        h: 'Do Menu Buddy and the Calculators Come With a Guarantee?',
        p: [
          'Menu Buddy, the nutrition calculator and the meal finder are free tools for guidance. They add up figures from our menu data and cannot see your real receipt.',
          'Your final bill and calories at the restaurant may differ from the totals shown. Menu Buddy only repeats facts found on this site and does not use artificial intelligence.',
        ],
      },
      {
        h: 'What Counts as Acceptable Use?',
        p: [
          'You may read this site and share links to it for personal use. You agree not to misuse the site in any of these ways:',
        ],
        list: [
          'Copying large parts of our text or data to publish elsewhere.',
          'Running bots that overload the site or scrape it without permission.',
          'Trying to break, hack or bypass the security of the site.',
          "Presenting this site as official Nando's content or as your own.",
        ],
      },
      {
        h: 'What Happens If You Break These Terms?',
        p: [
          'We may block access for anyone who breaks these terms. We may also report illegal activity to the proper authorities.',
          'You stay responsible for any harm your misuse causes to the site.',
        ],
      },
      {
        h: 'Who Owns the Content and the Trademarks?',
        p: [
          "Brand names, logos and any official food photos belong to Nando's. We use them only to identify dishes and describe the menu.",
          'The original text, tables and layout of this site belong to its owner. You may quote short extracts if you link back to the page.',
        ],
      },
      {
        h: 'Do These Terms Cover Offers and Discounts?',
        p: [
          "Offers such as the NHS discount are run by Nando's, not by us. Their rules can change, so check the official terms before you rely on them.",
        ],
      },
      {
        h: 'Does the Privacy Policy Form Part of These Terms?',
        p: [
          'Our privacy policy explains what data this site uses and why. It forms part of these terms, so please read it as well.',
        ],
        links: [{ label: 'Privacy Policy', href: '/privacy-policy/' }],
      },
      {
        h: 'What Happens With Links to Other Websites?',
        p: [
          "Our pages link to Nando's, OpenStreetMap and other outside websites. We do not control their content, and we are not responsible for it.",
        ],
      },
      {
        h: 'Can the Site Change or Go Offline?',
        p: [
          'We may change, pause or remove pages and features without any notice. We cannot promise the site will always be online or free of errors.',
        ],
      },
      {
        h: 'Are We Liable for Mistakes on the Site?',
        p: [
          'This site is free and provided as is, for general information only. We are not liable for loss caused by relying on prices or nutrition figures.',
          'Nothing in these terms removes rights that the law gives you. We may change these terms at any time by updating this page.',
        ],
      },
      {
        h: 'Which Law Applies and How Can You Contact Us?',
        p: [
          'These terms follow the laws of England and Wales, and courts there decide disputes.',
          `Send any question about these terms to ${MAIL} by email.`,
        ],
        links: [{ label: 'Contact page', href: '/contact-us/' }],
      },
    ],
  },
  {
    slug: 'dmca-policy',
    title: 'DMCA & Content Notice',
    lead: "How to report a copyright or content concern about Nando's Menu UK, and what happens after you send a notice.",
    sections: [
      {
        h: 'How Do You Report Copyright Infringement?',
        p: [
          'We respect the rights of creators, photographers and brand owners everywhere. If you think content here infringes your copyright, please send us a notice.',
          "This page covers text, tables, images and code published on nandomenu.co.uk. It does not cover the Nando's website, its apps or delivery partners. Please contact those companies directly about content on their own services.",
        ],
      },
      {
        h: 'Does This Site Host Content From Other People?',
        p: [
          'We do not accept uploads, comments or posts from visitors. The site owner adds all text, tables and images that you see here.',
          'That makes it easy for us to find and fix any disputed item.',
        ],
      },
      {
        h: 'What Should Your Notice Include?',
        p: [
          'A complete notice lets us review your request quickly and fairly. Please include each of the following items in your email notice.',
        ],
        list: [
          'Your full name, postal address, phone number and email address.',
          'A description of the work you say has been copied.',
          'The exact web address of the page that contains the material.',
          'A statement that you believe in good faith the use is not allowed.',
          'A statement, under penalty of perjury, that your notice is accurate and you are authorised.',
          'Your physical or electronic signature at the end of the notice.',
        ],
      },
      {
        h: 'Who May Send a Copyright Notice?',
        p: [
          'The copyright owner or an agent with written authority may send a notice. Please state clearly which of those roles applies to you.',
        ],
      },
      {
        h: 'What Evidence Helps Us Decide Quickly?',
        p: [
          'Links to the original work help us compare it with our page. Dates, licence terms or proof of ownership can speed up our review.',
          'Please attach copies and keep the original files safe with you.',
        ],
      },
      {
        h: 'Do We Accept UK Copyright Complaints Too?',
        p: [
          'This site serves UK readers, so UK copyright law applies as well. Your notice does not need to name any specific law to be read.',
          'We treat every clear complaint about rights with care and respect.',
        ],
      },
      {
        h: 'Where Do You Send a Notice?',
        p: [
          `Send your notice by email to ${MAIL} with the subject Copyright Notice. We are not able to accept notices by phone or social media.`,
          'Emails sent to other addresses may reach us more slowly. Using the address above gives you the fastest possible reply.',
        ],
      },
      {
        h: 'What Happens After We Receive a Notice?',
        p: [
          'We read every notice and reply within a few working days. We may ask you for more details before we act.',
          'If the notice is valid, we remove or disable the material quickly. Knowingly false claims can lead to legal liability for the sender.',
        ],
      },
      {
        h: "Can Nando's or Other Brand Owners Ask for Changes?",
        p: [
          'Brand owners can also contact us about names, logos or images. Tell us the page address and the change you would like.',
          'We use brand names only to identify dishes and we aim to correct any mistakes. Please say which name, logo or image concerns you most.',
          'Dish descriptions are short and used only to help you identify each item. If an owner wants wording changed, we will review and update it.',
        ],
      },
      {
        h: 'What Is a Counter Notice?',
        p: [
          'If we removed content by mistake, you can send us a counter notice. Please say why you believe the content was removed in error.',
          'We will review it and restore the content when that is right. We may ask you to confirm your contact details first.',
        ],
      },
      {
        h: 'How Will We Treat Your Personal Details?',
        p: [
          'We use your contact details only to handle your notice and reply to you. A copy of your notice may be kept for our legal records.',
        ],
      },
      {
        h: 'Which Other Concerns Belong Elsewhere?',
        p: [
          'For wrong prices or menu details, please use the contact page instead. For privacy requests, please read our privacy policy first and then email us.',
          'Those requests move faster when they come through their own routes. A copyright notice should only cover rights that you own or manage.',
        ],
        links: [
          { label: 'Contact page', href: '/contact-us/' },
          { label: 'Privacy Policy', href: '/privacy-policy/' },
        ],
      },
    ],
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer',
    lead: "Nando's Menu UK is not affiliated with Nando's. Read our notes on prices, allergies, halal, nutrition and errors.",
    sections: [
      {
        h: "Is Nando's Menu UK Affiliated With Nando's?",
        p: [
          "No, Nando's Menu UK is an independent site that Nando's does not run or endorse. We have no partnership, sponsorship or commercial deal with the company.",
          "Nando's and PERi-PERi are registered trademarks of their owners, used here only for identification.",
        ],
        links: [{ label: "Official Nando's UK website", href: SITE_INFO.officialSite }],
      },
      {
        h: 'How Accurate Are the Prices on This Site?',
        p: [
          'We list each dish price for a standard branch outside London. Most prices come from the order menu we checked on 4 December 2026.',
          'Combo prices with sides, large sides and bottomless drinks may differ from your branch. Airports, London restaurants and delivery apps often charge more than our list.',
        ],
      },
      {
        h: 'Are the Calories and Nutrition Figures Exact?',
        p: [
          "Calorie and nutrition figures come from published Nando's menus and from our own totals. Real portions, spice choices and sauces can change the numbers.",
          'Nothing here is medical or dietary advice for your own health needs. Please ask a doctor or dietitian if you follow a special diet.',
        ],
      },
      {
        h: 'Do the Calculators and Menu Buddy Give Exact Totals?',
        p: [
          'The nutrition calculator, meal finder and Menu Buddy use our own menu figures. Your real meal can differ if you change sides, sauces or portions.',
          'Treat every total as a helpful estimate and not a promise.',
        ],
      },
      {
        h: 'Can You Trust the Allergen Information?',
        p: [
          'Shared grills, fryers and preparation counters mean cross contact is possible. Our allergen tables are a guide and can be out of date.',
          "If you have an allergy or intolerance, always speak to the restaurant team first. Use the official Nando's allergen guide to confirm every dish.",
        ],
        links: [{ label: 'Allergen menu', href: '/allergen-menu/' }],
      },
      {
        h: "Is Nando's Halal, Vegan or Gluten Free?",
        p: [
          'Not every branch serves halal chicken, so check the official list before you visit. Our own list covers only some halal branches, and it is not a certificate.',
          "We do not claim any halal certification on behalf of Nando's. Vegan, vegetarian and gluten free tags follow the menu data, not a guarantee.",
        ],
        links: [
          { label: 'Our halal guide', href: '/is-nandos-halal/' },
          { label: "Nando's halal list", href: 'https://www.nandos.co.uk/halal' },
        ],
      },
      {
        h: 'Are Opening Hours and Branch Details Exact?',
        p: [
          'Branch hours, phone numbers and addresses come from public restaurant listings. A restaurant may close early, change its hours or run out of dishes.',
          'Call the branch or check the official page before you travel.',
        ],
      },
      {
        h: 'Do Limited Time and Regional Dishes Change?',
        p: [
          'Festive specials, guest spices and regional dishes come and go through the year. A dish on our site may not be on sale at your branch.',
          'Breakfast is served at one airport branch only, and at airport prices. Check the app or ask the team to confirm what is available.',
        ],
      },
      {
        h: 'Is Everything on the Menu Listed Here?',
        p: [
          'We cannot list every dish, size or local offer at every branch. Some items may be missing until the next time we update.',
          "Use our pages as a starting point and confirm details with Nando's.",
        ],
      },
      {
        h: 'Do Discounts and Offers Apply Everywhere?',
        p: [
          "Offers such as the NHS discount are set by Nando's. Rules and dates can change, so check the official terms before you rely on one.",
          'We cannot grant, extend or confirm any discount for you.',
        ],
      },
      {
        h: 'Who Is Responsible for Outside Links?',
        p: [
          'Links to other sites are given for your convenience only. We cannot control what those websites say, collect or sell.',
          'We are not responsible for loss that comes from using this guide. This notice does not limit any right that the law gives you.',
        ],
      },
      {
        h: 'What Should You Do If You Find a Mistake?',
        p: [
          'If you spot a wrong price, calorie figure or branch detail, please tell us. Please include the page link and the correct figure if you know it.',
          'We check each report and fix confirmed errors as soon as we can. Your report helps every visitor who uses this guide in future.',
        ],
        links: [{ label: 'Contact page', href: '/contact-us/' }],
      },
    ],
  },
  {
    slug: 'credits',
    title: 'Credits & Sources',
    lead: "Credits for the brands, menu sources, maps, postcode data, fonts and open source tools behind Nando's Menu UK.",
    sections: [
      {
        h: 'Whose Brand and Food Photos Appear on This Site?',
        p: [
          "Nando's, PERi-PERi, PERinaise, the PERi-ometer and dish names belong to Nando's and its group. We use these names only so you can find and recognise each dish.",
          "Any official food photography also remains the property of its owners. This site is independent and is not endorsed by Nando's.",
        ],
        links: [{ label: "Official Nando's UK website", href: SITE_INFO.officialSite }],
      },
      {
        h: 'Where Do the Prices and Calories Come From?',
        p: [
          "Prices and calories come from the Nando's order menu we checked on 4 December 2026. Those prices apply to a standard branch outside London, not to airports.",
          'Breakfast prices and calories come from the official Gatwick menu printed on 16 June 2026. Airport prices are higher than our standard high street prices.',
        ],
      },
      {
        h: 'Where Do Festive Menu Details Come From?',
        p: [
          'The Christmas Cracker price and calories come from the order menu we saw on 4 December 2026. Its fillings and end date come from Bloom Magazine launch coverage in Northern Ireland. The 2025 festive menu facts come from public press coverage of its launch.',
        ],
      },
      {
        h: 'Where Do the Allergen and Nutrition Details Come From?',
        p: [
          "Allergen details and nutrition figures follow published Nando's information, with our own totals for meals. These figures can change at any time without warning from Nando's.",
          "Always check the official Nando's allergen and nutrition guide before you order.",
        ],
        links: [{ label: 'Our allergen menu', href: '/allergen-menu/' }],
      },
      {
        h: 'How Are Spice Levels Described?',
        p: [
          "Spice level names follow the PERi-ometer that Nando's uses on its menus. Nando's publishes no Scoville scores, so we do not show any.",
        ],
      },
      {
        h: 'Where Does the Branch Information Come From?',
        p: [
          "Branch names, addresses, phone numbers and opening hours come from public Nando's restaurant listings. A branch may offer something different from what we list today.",
          "Our halal branch list matches postcodes on the official Nando's halal list. That list is longer than ours, so check it for your own branch.",
        ],
        links: [{ label: "Official Nando's restaurant finder", href: 'https://www.nandos.co.uk/restaurants' }],
      },
      {
        h: 'Which Map and Postcode Services Do We Use?',
        p: [
          'Our maps use Leaflet, which is open source under the BSD 2 Clause licence. Map data is copyright OpenStreetMap contributors, shared under the Open Database Licence.',
          'Map tiles are served by OpenStreetMap, and credit appears on every map. Postcode search uses the free Postcodes.io service to turn a postcode into a map point.',
        ],
        links: [{ label: 'OpenStreetMap copyright and licence', href: 'https://www.openstreetmap.org/copyright' }],
      },
      {
        h: 'Which Fonts and Software Build This Site?',
        p: [
          'The Poppins typeface comes from Indian Type Foundry and is served through Google Fonts. The typeface is shared under the SIL Open Font Licence.',
          'The site is built with Astro, which is open source under the MIT licence. We thank every open source maintainer whose work makes this guide possible.',
        ],
        links: [{ label: 'Astro', href: 'https://astro.build' }],
      },
      {
        h: 'Can You Reuse Our Text Under an Open Licence?',
        p: [
          'Open licences let people reuse the tools we depend on under clear rules. Our own text and tables are not open licensed unless a page says so.',
          'Read the terms of use before you copy any part of this guide.',
        ],
        links: [{ label: 'Terms of Use', href: '/terms-and-conditions/' }],
      },
      {
        h: 'Which Date Shows When the Data Was Last Checked?',
        p: [
          'The main price check took place on 4 December 2026. Breakfast data follows the Gatwick menu printed in June 2026.',
          'Many pages show the date we last checked them near the top.',
        ],
      },
      {
        h: 'How Can You Cite This Guide?',
        p: [
          "You may cite this guide in articles, school work and social posts. Please link to the page you used and name Nando's Menu UK.",
          "Do not present our tables as official Nando's information in any way.",
        ],
      },
      {
        h: 'How Do We Check Facts on This Site?',
        p: [
          "We check prices and calories against a published Nando's menu wherever one exists. When we cannot confirm a fact, we leave it out.",
          'Prices for combos, large sides and bottomless drinks are the least certain. You can ask us about the source of any figure by email.',
        ],
      },
      {
        h: 'How Can You Report a Correction or Removal Request?',
        p: [
          `Spot something out of date, or own content shown here? Email ${MAIL} with the page link and we will act promptly.`,
        ],
        links: [{ label: 'Contact page', href: '/contact-us/' }],
      },
    ],
  },
];
