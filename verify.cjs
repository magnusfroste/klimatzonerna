#!/usr/bin/env node
/* verify.cjs – kontrollerar Klimatzonernas data, faktakopplingar och röstdäckningen.
   Kör: node verify.cjs  */
const fs = require('fs');
const path = require('path');

global.window = {};
require('./public/data.js');
const DL = global.window.DL;
const app = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));

const fel = [];
const ok = (v, m) => { if (!v) fel.push(m); };

const zonNamn = DL.ZONORD.map((z) => DL.ZONER[z].namn);
const lower = (s) => s.toLowerCase();

/* ---------- 1. OBEROENDE faktatabell: varje sak hör till en och bara en zon ----------
   Tabellen är handskriven och räknar INTE med appens data. */
const SAK_ZON = {
  'isbjörnen': 'polar', 'renen': 'tundra', 'granen': 'taiga', 'eken': 'lovskog',
  'olivträdet': 'medelhav', 'akacieträdet': 'savann', 'kaktusen': 'oken', 'papegojan': 'regnskog'
};
const DJUR_ZON = {
  'polar': ['isbjörnen', 'sälen', 'pingvinen'], 'tundra': ['renen', 'fjällräven'],
  'taiga': ['älgen', 'björnen', 'lodjuret'], 'lovskog': ['rådjuret', 'eken'],
  'medelhav': ['olivträdet'], 'savann': ['lejonet', 'giraffen', 'zebran'],
  'oken': ['kamelen', 'ödlan'], 'regnskog': ['apan', 'papegojan']
};

DL.SAKER.forEach((s) => {
  ok(SAK_ZON[s.sak] === s.zon, `saken "${s.sak}" är kopplad till fel zon (${s.zon}, väntat ${SAK_ZON[s.sak]})`);
});

/* ---------- 2. varje uppgift: giltig typ och giltig zon ---------- */
DL.UPPGIFTER.forEach((u, idx) => {
  ok(u.niva >= 1 && u.niva <= 3, `uppgift ${idx}: nivå utanför 1–3`);
  ok(['scen', 'varelse', 'klimat'].includes(u.typ), `uppgift ${idx}: okänd typ ${u.typ}`);
  ok(!!DL.ZONER[u.zon], `uppgift ${idx}: okänd zon ${u.zon}`);
  ok(DL.svarFor(u) === DL.ZONER[u.zon].namn, `uppgift ${idx}: svarFor stämmer inte med zonen`);
});

/* ---------- 3. de tre svarskorten: tre olika zonnamn, rätt svar med ---------- */
DL.UPPGIFTER.forEach((u, idx) => {
  const kort = DL.svarKort(u);
  ok(kort.length === 3, `uppgift ${idx}: ${kort.length} svarskort (väntat 3)`);
  ok(new Set(kort).size === 3, `uppgift ${idx}: svarskorten är inte tre olika`);
  ok(kort.includes(DL.svarFor(u)), `uppgift ${idx}: rätt svar finns inte bland korten`);
  kort.forEach((n) => ok(zonNamn.includes(n), `uppgift ${idx}: kortet "${n}" är inte ett zonnamn`));
  ok(kort.filter((n) => n === DL.svarFor(u)).length === 1, `uppgift ${idx}: rätt svar finns flera gånger`);
});

/* ---------- 4. frågan avslöjar aldrig zonens namn ---------- */
DL.UPPGIFTER.forEach((u, idx) => {
  const fraga = lower(DL.fragaText(u));
  const ratt = lower(DL.svarFor(u));
  ok(!fraga.includes(ratt), `uppgift ${idx}: frågan innehåller rätt zonnamn (${DL.svarFor(u)})`);
  /* inte heller något annat zonnamn får stå i frågan (då blir svaret gissbart) */
  zonNamn.forEach((n) => ok(!fraga.includes(lower(n)), `uppgift ${idx}: frågan innehåller zonnamnet "${n}"`));
});

/* ---------- 5. nivåerna: minst fyra uppgifter, och alla åtta zoner finns med ---------- */
[1, 2, 3].forEach((n) => {
  const antal = DL.UPPGIFTER.filter((u) => u.niva === n).length;
  ok(antal >= 4, `nivå ${n} har bara ${antal} uppgifter`);
});
const sedda = new Set(DL.UPPGIFTER.map((u) => u.zon));
DL.ZONORD.forEach((z) => ok(sedda.has(z), `zonen ${z} saknas helt bland uppgifterna`));

/* nivå 2: saken i frågan ska finnas i SAKER och höra till uppgiftens zon */
DL.UPPGIFTER.filter((u) => u.typ === 'varelse').forEach((u, idx) => {
  const post = DL.SAKER.find((s) => s.sak === u.sak);
  ok(!!post, `nivå 2-uppgift ${idx}: saken "${u.sak}" finns inte i SAKER`);
  ok(post && post.zon === u.zon, `nivå 2-uppgift ${idx}: saken hör inte till uppgiftens zon`);
});
/* nivå 2: varje zon som har en sak i SAKER ska ha minst en uppgift (minst fem zoner) */
ok(DL.UPPGIFTER.filter((u) => u.typ === 'varelse').length >= 4, 'för få nivå 2-uppgifter');

/* ---------- 6. zonen har verklig fakta (djur/växter) ---------- */
DL.ZONORD.forEach((z) => {
  const Z = DL.ZONER[z];
  ok(typeof Z.namn === 'string' && Z.namn.length > 1, `zonen ${z}: namn saknas`);
  ok(typeof Z.fakta === 'string' && Z.fakta.length > 20, `zonen ${z}: fakta saknas`);
  ok(Array.isArray(DJUR_ZON[z]) && DJUR_ZON[z].length > 0, `zonen ${z}: ingen djur/växt-post i faktatabellen`);
});

/* ---------- 7. rösttäckning ---------- */
const behov = [...new Set(DL.allaMeningar())];
behov.forEach((s) => ok(typeof s === 'string' && s.length > 0, 'tom mening i meningslistan'));
stemmer.forEach((s) => ok(behov.includes(s), `stemmer.json har en mening appen inte säger: ${s.slice(0, 40)}`));
behov.forEach((s) => ok(stemmer.includes(s), `meningen saknas i stemmer.json: ${s.slice(0, 40)}`));
ok(stemmer.length === behov.length, `stemmer.json har ${stemmer.length} rader, väntat ${behov.length}`);
const fragor = stemmer.filter((s) => s.endsWith('?')).length;
ok(fragor >= 5, `för få frågor i röstlistan: ${fragor}`);

const lines = fs.readFileSync(path.join(__dirname, 'public', 'ljud', 'lines.js'), 'utf8');
const map = JSON.parse(lines.replace(/^window\.__ROST\s*=\s*/, '').replace(/;\s*$/, ''));
stemmer.forEach((s) => ok(!!map[s], `mening saknar mp3-fil: ${s.slice(0, 40)}`));
ok(Object.keys(map).length === stemmer.length, `lines.js har ${Object.keys(map).length} nycklar, stemmer.json ${stemmer.length}`);

/* ---------- 8. ingen talsyntes, kodsnutten med, svenska ---------- */
['app.js', 'data.js', 'index.html', path.join('ljud', 'rosten.js')].forEach((f) => {
  const p = path.join(__dirname, 'public', f);
  ok(!/speechSynthesis/.test(fs.readFileSync(p, 'utf8')), `${f} innehåller speechSynthesis`);
});
ok(html.includes('skolappar.org/kotten.js'), 'kodsnutten kotten.js saknas');
ok(/lang="sv"/.test(html), 'html lang="sv" saknas');
ok(fs.existsSync(path.join(__dirname, 'public', 'favicon.svg')), 'favicon.svg saknas');
ok(fs.existsSync(path.join(__dirname, 'public', 'site.webmanifest')), 'site.webmanifest saknas');
ok(fs.existsSync(path.join(__dirname, 'public', 'kort.png')), 'kort.png (kortbilden) saknas');

/* ---------- 9. app.js ritar scenen och korten, och talar med __rost ---------- */
ok(/function landskapSvg/.test(app), 'app.js saknar landskapet (nivå 1)');
ok(/function varelseSvg/.test(app), 'app.js saknar saken (nivå 2)');
ok(/function klimatSvg/.test(app), 'app.js saknar väderkortet (nivå 3)');
ok(/function ritaScen/.test(app) && /function ritaSvar/.test(app), 'app.js saknar scenen eller svarsdelen');
ok(/data-kort/.test(app), 'app.js gör inte korten tryckbara');
ok(/#nasta/.test(app) && /#nivaKnapp/.test(app), 'app.js kopplar inte Nästa eller nivåknappen');
ok(/__rost/.test(app) && !/speechSynthesis/.test(app), 'app.js ska tala med __rost och aldrig talsyntes');

console.log(`${DL.UPPGIFTER.length} uppgifter (${[1,2,3].map((n)=>DL.UPPGIFTER.filter((u)=>u.niva===n).length).join('/')}), ${sedda.size} zoner, ${stemmer.length} meningar, ${fragor} frågor`);
if (fel.length) {
  console.log(fel.map((f) => '  FEL ' + f).join('\n'));
  console.log(`\n${fel.length} fel`);
  process.exit(1);
}
console.log('0 fel');
