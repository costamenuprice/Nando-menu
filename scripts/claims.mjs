import fs from 'node:fs'; import path from 'node:path';
const dist = process.argv[2] || 'dist';
const re = /cobham services m25 until|until 11(:00)? ?am|\bSHU\b|scoville heat|6:00 AM to 11|one of only 2|most ordered|best[- ]seller|70\+|over 70|festive burger \(|£20\.95|phone ahead|separate tongs|real-time|britain(&#39;|’|')s|fan-favourite|100% fat|halal food authority|\bHFA\b|only 13 halal|sms (virtual )?queue/i;
const hits = {}; let files = 0;
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p=path.join(d,e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.html')) { files++; const h=fs.readFileSync(p,'utf8').replace(/<script[\s\S]*?<\/script>/g,''); const m=h.match(re); if (m) (hits[m[0]] ||= []).push(path.relative(dist,p)); } } })(dist);
console.log('scanned', files);
for (const [k,v] of Object.entries(hits)) console.log(k, v.length, v.slice(0,3).join(', '));
