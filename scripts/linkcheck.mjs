import fs from 'node:fs';
import path from 'node:path';
const dist = process.argv[2] || 'dist';
const files = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p=path.join(d,e.name); e.isDirectory()?walk(p):p.endsWith('.html')&&files.push(p);} })(dist);
const missing = new Map();
let noAlt = 0, noAltPages = new Set();
for (const f of files) {
  const html = fs.readFileSync(f,'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = m[1];
    if (!u.startsWith('/') || u.startsWith('//')) continue;
    u = u.split('#')[0].split('?')[0];
    if (!u) continue;
    let t = path.join(dist, decodeURIComponent(u));
    if (u.endsWith('/')) t = path.join(t,'index.html');
    if (!fs.existsSync(t)) { if(!missing.has(u)) missing.set(u, []); missing.get(u).push(path.relative(dist,f)); }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) { noAlt++; noAltPages.add(path.relative(dist,f)); }
}
console.log('pages', files.length);
for (const [u, from] of missing) console.log('MISSING', u, 'x'+from.length, 'e.g.', from[0]);
console.log('img without alt:', noAlt, [...noAltPages].slice(0,5));
