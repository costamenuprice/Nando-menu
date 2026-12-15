# Menu Buddy (Menu Helper): owner guide

Last updated: 5 December 2026

## Ye kya hai
Har page ke neeche right side pe **"Ask Menu Buddy"** button hai. Visitor sawal likhta hai, jaise "calories in 10 wings", "halal nandos in birmingham" ya "dairy free options", aur helper jawab deta hai.

- Jawab **sirf site ke apne data** se aate hain: 159 dishes, ~350 FAQs aur guide sections, aur 495 branches.
- Koi AI model ya API key nahi lagti, is liye ye **free** hai aur kabhi price ya dish **invent nahi** karta.
- Agar jawab site pe nahi hai to ye saaf kehta hai: "I could not find that".
- Har jawab ke saath us page ka link hota hai jahan se jawab liya gaya.

## Ye kya samajhta hai
| Sawal ki qisam | Misaal |
|---|---|
| Dish price, kcal, protein | "how much is a half chicken", "macho peas calories" |
| Allergens | "is garlic bread gluten free", "nut allergy", "dairy free options" |
| Diet filters | "vegan options", "is halloumi vegetarian" |
| Lists | "cheapest burger", "under 500 calories", "highest protein dish" |
| Branches | "nandos in leeds", "nandos near M1", "halal nandos birmingham" |
| Guides aur FAQs | "is nandos halal", "how many spice levels", "nhs discount", "does nandos do breakfast" |

## Visitors kya pooch rahe hain: ye kaise pata chalega
Har sawal pe helper ek anonymous event bhejta hai:

- `menu_helper_query`, jis mein ye fields hain:
  - `mh_query`: sawal
  - `mh_intent`: sawal ki qisam
  - `mh_answered`: true ya false
  - `mh_page`: kis page pe poocha gaya
- `menu_helper_click`: jab visitor jawab mein diya link kholta hai.
- `menu_helper_open`: jab visitor helper kholta hai.

Sawal mein email ya phone number ho to wo hata diya jata hai.

**Abhi ye events kahin store nahi ho rahe**, kyun ke site pe Google Analytics laga hi nahi. Jab site live ho:

1. GA4 property banayein aur mujhe Measurement ID (`G-XXXX`) dein. Main tag laga dunga, cookie consent ke saath.
2. GA4 → Admin → Custom definitions mein `mh_query`, `mh_intent`, `mh_answered` aur `mh_page` ko event-scoped custom dimensions bana dein.
3. Mujhe GA4 aur Search Console ka access dein. Phir main har hafte ye dekh sakta hoon:
   - `mh_answered = false` wale sawal: ye content gaps hain. Inke liye naye FAQ ya sections likhenge, sirf tab jab fact confirm ho.
   - Search Console ki queries aur helper ke sawal mila kar: log kya dhoondte hain aur page pe kya nahi milta.
   - Kis page pe log helper zyada kholte hain: wahan ka content kam pad raha hai.

## Privacy
Analytics lagate waqt privacy policy mein ek line add karni hogi: "Questions typed into the Menu Helper are recorded anonymously to improve the site." Ye kaam main GA lagate waqt kar dunga.

## Abhi jo jawab nahi deta (data hi nahi hai)
Delivery fees, vouchers, rewards card, table booking aur "what is peri peri". Inke liye site pe confirm kiya hua content nahi hai, is liye helper "not found" kehta hai. Table booking ka claim aap ke rule ke mutabiq jaan boojh kar nahi hai.

## Kaam ki files
- `src/lib/assistant.ts`: answer engine
- `src/pages/assistant.json.ts`: knowledge file, jo build pe page data se banti hai
- `src/components/MenuHelper.astro`: chat widget
- `scripts/test-assistant.mts`: test. `npm run build` ke baad `npx tsx scripts/test-assistant.mts` chalayein. Abhi 45 mein se 45 sawalon ka jawab deta hai.

Menu ya copy update karte hi helper khud update ho jata hai, alag se kuch nahi karna padta.

## SEO, AEO aur GEO pe asar (sach)
Helper ke jawab JavaScript se aate hain, is liye Google inhe index nahi karta. Seedha ranking nahi badhti. Iski value do hain:

1. Visitor ko jawab jaldi milta hai, is liye wo site pe ruk sakta hai.
2. Asli sawalon ka data milta hai. Usi data se naye FAQ aur sections banenge, aur wahi Google, AI Overviews aur ChatGPT jaise answer engines mein dikhenge.

Ranking ki guarantee koi nahi de sakta.
