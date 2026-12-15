// Dish page copy (owner brief, rewritten 2026-12-10 after the blog-style pilot was rejected).
// Rules: about 600 words in total; intro is one paragraph shown in the dish hero with NO heading;
// each section 50 to 60 words; sentences 10 to 15 words; no dashes; headings are about the dish itself
// and never contain commas, colons or quote marks; no keyword stuffing.
// Links use [text](/path/) and are rendered by linkHtml. One home page link per dish, anchors rotate.
export interface ItemCopyTable {
  head: string[];
  rows: string[][];
}

export interface ItemCopySection {
  h: string;
  p: string[];
  table?: ItemCopyTable;
  list?: string[];
}

export interface ItemCopyFaq {
  q: string;
  a: string;
}

export interface ItemCopy {
  h1?: string;
  title?: string;
  keyword: string;
  secondary: string[];
  intro: string;
  sections: ItemCopySection[];
  faqs: ItemCopyFaq[];
}
