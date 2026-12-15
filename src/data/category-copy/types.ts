// Category page copy. Rules (owner): paragraphs max 55 words, sentences 10 to 15 words,
// no dashes, about 700 words per page. Links use [text](/url/). Prices are "on its own"
// prices from the 4 December 2026 order menu check; unverified dishes carry no prices.
export interface CategoryCopy {
  /** Two hero paragraphs: what the reader wants, then what the page gives. */
  intro: [string, string];
  guideTitle: string;
  guideIntro: string;
  /** Text and photo rows; img is a dish slug from this site. */
  rows: { h: string; img: string; p: string[] }[];
  tipsTitle: string;
  tipsIntro: string;
  tips: { h: string; p: string }[];
  faqs: { question: string; answer: string }[];
  conclusion: string;
}
