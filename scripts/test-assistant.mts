// Menu Helper check: runs the answer engine over common visitor questions against the built
// knowledge file. Run after `npm run build`:  npx tsx scripts/test-assistant.mts ["your question" ...]
import { readFileSync } from 'node:fs';
import { answer, type AssistantData } from '../src/lib/assistant.ts';

const data = JSON.parse(readFileSync(new URL('../dist/assistant.json', import.meta.url), 'utf8')) as AssistantData;

const QUERIES = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      'how much is a half chicken', 'nandos half chicken calories', 'how many calories in 10 wings', 'wings price',
      'butterfly burger price', 'chips price', 'is nandos halal', 'halal nandos in birmingham', 'nandos in leeds',
      'nandos near M1', 'is peri salted chips gluten free', 'does halloumi sticks contain milk', 'great imitator wrap vegan',
      'vegan options', 'gluten free options at nandos', 'cheapest burger', 'meals under 500 calories', 'under £10',
      'highest protein dish', 'healthiest option at nandos', 'does nandos do breakfast', 'what time is nandos breakfast',
      'big breakfast price', 'what is the hottest spice at nandos', 'how many spice levels', 'is lemon and herb spicy',
      'nandos christmas menu', 'how much is the family platter', 'kids menu price', 'nandos secret menu', 'nhs discount',
      'student discount', 'bottomless drinks', 'opening hours', 'protein in chicken butterfly', 'garlic bread allergens',
      'macho peas calories', 'quarter chicken', 'whole chicken price kitna hai', 'pastel de nata', 'cheesecake',
      'dairy free options', 'nut allergy', 'is halloumi vegetarian', 'nandos glasgow',
    ];

let failed = 0;
for (const q of QUERIES) {
  const a = answer(data, q);
  if (!a.answered) failed++;
  const list = a.list?.length ? ` | ${a.list.slice(0, 3).map((l) => `${l.label}${l.meta ? ` (${l.meta})` : ''}`).join('; ')}` : '';
  console.log(`\nQ: ${q}\n  [${a.intent}${a.answered ? '' : ' NOT ANSWERED'}] ${a.text.slice(0, 220)}${list}`);
}
console.log(`\nanswered ${QUERIES.length - failed}/${QUERIES.length}`);
