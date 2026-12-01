/* app.js – Klimatzonerna. Klimat- och vegetationszoner, geografi åk 4–6 (GE.4-6.1.3). */
(function () {
'use strict';
const DL = window.DL;
const UPPGIFTER = DL.UPPGIFTER;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 1,
  upp: [], i: 0,
  vald: null,
  stjarnor: [0, 0, 0],
  fel: 0,
  lage: 'spel',
  ljud: true,
  klar: false,
  puls: [],
  last: 0
};

/* ---------- röst: bara färdiga mp3-filer, ingen talsyntes ---------- */
function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

/* ---------- Kotten (egen SVG, fem uttryck) ---------- */
function kotten(uttryck) {
  const mun = { glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2', hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0', nyfiken: 'M46 64 a10 10 0 0 0 20 0' }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- Nivå 1: ett landskap, en scen per zon ---------- */
function landskapSvg(zon) {
  const himmel = { polar:'#DCEBF7', tundra:'#C9DCE8', taiga:'#D6E6F2', lovskog:'#CFE6F5',
                   medelhav:'#F3E7CE', savann:'#F6E8C0', oken:'#F7E6B0', regnskog:'#BFE3C6' }[zon];
  const mark = { polar:'#F2F7FB', tundra:'#9C9A78', taiga:'#F5F8FB', lovskog:'#7FB069',
                 medelhav:'#D9C08A', savann:'#CBB86A', oken:'#E8CE8B', regnskog:'#2F6B3A' }[zon];
  const sol = { polar:['#F2EFD8',250,42,18], tundra:['#F4E9C0',62,40,16], taiga:['#F1E4B8',60,42,15],
                lovskog:['#F6E3A0',252,44,20], medelhav:['#F0C868',58,46,23], savann:['#F0B24A',252,44,26],
                oken:['#EE9A3A',252,48,30], regnskog:['#EFD98A',250,40,16] }[zon];
  let innehall = '';
  if (zon === 'polar') {
    innehall = `<polygon points="40,150 70,110 100,150" fill="#fff" stroke="#CFE3F2" stroke-width="2"/>
      <polygon points="210,160 250,120 290,160" fill="#fff" stroke="#CFE3F2" stroke-width="2"/>
      <ellipse cx="150" cy="176" rx="120" ry="16" fill="#fff"/>
      <circle cx="150" cy="60" r="4" fill="#fff"/><circle cx="180" cy="90" r="3" fill="#fff"/><circle cx="120" cy="84" r="3" fill="#fff"/>`;
  } else if (zon === 'tundra') {
    innehall = `<ellipse cx="70" cy="150" rx="40" ry="14" fill="#7E8C5A"/>
      <ellipse cx="170" cy="158" rx="52" ry="15" fill="#8A9463"/>
      <ellipse cx="260" cy="150" rx="36" ry="12" fill="#7E8C5A"/>
      <circle cx="120" cy="140" r="8" fill="#6E7A4A"/><circle cx="210" cy="146" r="7" fill="#6E7A4A"/>
      <ellipse cx="150" cy="130" rx="26" ry="10" fill="#9AA86B"/>`;
  } else if (zon === 'taiga') {
    const trad = (x) => `<rect x="${x-3}" y="150" width="6" height="24" fill="#6B4A2B"/>
      <polygon points="${x-22},150 ${x+22},150 ${x},104" fill="#2F5D3A"/>
      <polygon points="${x-18},126 ${x+18},126 ${x},92" fill="#356B44"/>
      <polygon points="${x-14},104 ${x+14},104 ${x},74" fill="#2F5D3A"/>`;
    innehall = trad(70) + trad(150) + trad(235) + `<rect x="0" y="170" width="320" height="30" fill="#fff"/>`;
  } else if (zon === 'lovskog') {
    const trad = (x, r) => `<rect x="${x-4}" y="150" width="8" height="30" fill="#6B4A2B"/>
      <circle cx="${x}" cy="118" r="${r}" fill="#4E8F4A"/>
      <circle cx="${x-r+6}" cy="130" r="${r*0.6}" fill="#57A052"/>
      <circle cx="${x+r-6}" cy="130" r="${r*0.6}" fill="#57A052"/>`;
    innehall = trad(70, 34) + trad(165, 40) + trad(255, 32) +
      `<circle cx="110" cy="96" r="4" fill="#E8B94A"/><circle cx="200" cy="86" r="4" fill="#E8B94A"/><circle cx="150" cy="104" r="4" fill="#E8B94A"/>`;
  } else if (zon === 'medelhav') {
    innehall = `<rect x="66" y="140" width="10" height="40" fill="#8A7A5B"/>
      <ellipse cx="72" cy="126" rx="34" ry="22" fill="#8A9A5B"/>
      <ellipse cx="58" cy="132" rx="18" ry="13" fill="#9AA86B"/>
      <polygon points="240,180 250,90 260,180" fill="#3F6B44"/>
      <ellipse cx="250" cy="150" rx="40" ry="18" fill="#CBB86A"/>`;
  } else if (zon === 'savann') {
    innehall = `<rect x="150" y="90" width="9" height="70" fill="#7A5A32"/>
      <line x1="120" y1="86" x2="190" y2="86" stroke="#7A5A32" stroke-width="5"/>
      <ellipse cx="155" cy="80" rx="62" ry="20" fill="#6E8B3D"/>
      <ellipse cx="155" cy="74" rx="48" ry="14" fill="#7C9A46"/>
      <path d="M40 176 q10 -18 20 0" stroke="#8A9A4A" stroke-width="4" fill="none"/>
      <path d="M240 178 q10 -18 20 0" stroke="#8A9A4A" stroke-width="4" fill="none"/>
      <path d="M90 180 q9 -16 18 0" stroke="#8A9A4A" stroke-width="4" fill="none"/>`;
  } else if (zon === 'oken') {
    innehall = `<path d="M0 176 q80 -34 160 0 q80 34 160 0 v24 H0 z" fill="#E0C079"/>
      <path d="M0 150 q90 -26 180 6 q70 24 140 -2 v40 H0 z" fill="#EAD199"/>
      <rect x="70" y="120" width="14" height="52" rx="7" fill="#4E8F4A"/>
      <rect x="56" y="140" width="10" height="26" rx="5" fill="#4E8F4A"/>
      <rect x="56" y="140" width="24" height="10" rx="5" fill="#4E8F4A"/>`;
  } else {
    const trad = (x, h) => `<rect x="${x-5}" y="${h}" width="10" height="${196-h}" fill="#5A3E22"/>
      <ellipse cx="${x}" cy="${h}" rx="34" ry="20" fill="#3C7A46"/>
      <ellipse cx="${x-20}" cy="${h+12}" rx="18" ry="12" fill="#4E8F4A"/>
      <ellipse cx="${x+20}" cy="${h+12}" rx="18" ry="12" fill="#4E8F4A"/>`;
    innehall = trad(70, 60) + trad(160, 44) + trad(250, 66) +
      `<line x1="30" y1="20" x2="24" y2="60" stroke="#9CC7E8" stroke-width="3"/>
       <line x1="120" y1="14" x2="114" y2="54" stroke="#9CC7E8" stroke-width="3"/>
       <line x1="210" y1="20" x2="204" y2="60" stroke="#9CC7E8" stroke-width="3"/>
       <line x1="295" y1="16" x2="289" y2="56" stroke="#9CC7E8" stroke-width="3"/>`;
  }
  return `<svg viewBox="0 0 320 200" role="img" aria-label="Ett landskap i en klimatzon">
    <rect x="0" y="0" width="320" height="200" fill="${himmel}"/>
    <circle cx="${sol[1]}" cy="${sol[2]}" r="${sol[3]}" fill="${sol[0]}"/>
    <rect x="0" y="${zon==='polar'?120:zon==='oken'?150:130}" width="320" height="80" fill="${mark}"/>
    ${innehall}
  </svg>`;
}

/* ---------- Nivå 2: en sak (djur eller växt), ritas per zon ---------- */
function varelseSvg(zon) {
  let art = '';
  if (zon === 'polar') {
    art = `<ellipse cx="100" cy="100" rx="52" ry="34" fill="#F2F5F8" stroke="#B9C6D2" stroke-width="2"/>
      <circle cx="62" cy="74" r="22" fill="#F2F5F8" stroke="#B9C6D2" stroke-width="2"/>
      <circle cx="52" cy="60" r="7" fill="#F2F5F8" stroke="#B9C6D2" stroke-width="2"/>
      <circle cx="70" cy="72" r="3.5" fill="#2C2A26"/><circle cx="56" cy="86" r="5" fill="#2C2A26"/>
      <rect x="66" y="126" width="14" height="20" rx="6" fill="#E4EAF0"/>
      <rect x="120" y="126" width="14" height="20" rx="6" fill="#E4EAF0"/>
      <rect x="86" y="128" width="13" height="18" rx="6" fill="#E4EAF0"/>`;
  } else if (zon === 'tundra') {
    art = `<ellipse cx="104" cy="100" rx="46" ry="30" fill="#8A5A33"/>
      <ellipse cx="66" cy="80" rx="22" ry="18" fill="#8A5A33"/>
      <path d="M58 62 q-4 -22 -14 -30 M58 62 q6 -20 16 -28 M58 62 q-16 -12 -26 -10" stroke="#6B4A2B" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="70" cy="78" r="3.5" fill="#2C2A26"/>
      <rect x="78" y="122" width="11" height="26" rx="5" fill="#6B4A2B"/>
      <rect x="104" y="122" width="11" height="26" rx="5" fill="#6B4A2B"/>
      <rect x="128" y="120" width="11" height="26" rx="5" fill="#6B4A2B"/>`;
  } else if (zon === 'taiga') {
    art = `<rect x="96" y="128" width="12" height="34" fill="#6B4A2B"/>
      <polygon points="70,132 134,132 102,92" fill="#2F5D3A"/>
      <polygon points="76,104 128,104 102,70" fill="#356B44"/>
      <polygon points="82,80 122,80 102,50" fill="#2F5D3A"/>`;
  } else if (zon === 'lovskog') {
    art = `<rect x="96" y="120" width="14" height="44" fill="#6B4A2B"/>
      <circle cx="103" cy="88" r="42" fill="#4E8F4A"/>
      <circle cx="72" cy="104" r="26" fill="#57A052"/>
      <circle cx="134" cy="104" r="26" fill="#57A052"/>
      <circle cx="103" cy="64" r="26" fill="#57A052"/>
      <circle cx="120" cy="82" r="4" fill="#E8B94A"/><circle cx="84" cy="92" r="4" fill="#E8B94A"/>`;
  } else if (zon === 'medelhav') {
    art = `<rect x="96" y="118" width="14" height="46" fill="#8A7A5B"/>
      <ellipse cx="103" cy="96" rx="50" ry="30" fill="#8A9A5B"/>
      <ellipse cx="78" cy="104" rx="24" ry="16" fill="#9AA86B"/>
      <ellipse cx="128" cy="104" rx="24" ry="16" fill="#9AA86B"/>
      <circle cx="92" cy="88" r="4" fill="#3F5A2A"/><circle cx="116" cy="94" r="4" fill="#3F5A2A"/>`;
  } else if (zon === 'savann') {
    art = `<rect x="98" y="70" width="12" height="94" fill="#7A5A32"/>
      <line x1="58" y1="66" x2="150" y2="66" stroke="#7A5A32" stroke-width="6"/>
      <ellipse cx="104" cy="56" rx="60" ry="18" fill="#6E8B3D"/>
      <ellipse cx="104" cy="50" rx="46" ry="12" fill="#7C9A46"/>`;
  } else if (zon === 'oken') {
    art = `<rect x="92" y="60" width="26" height="102" rx="13" fill="#4E8F4A"/>
      <rect x="70" y="90" width="22" height="12" rx="6" fill="#4E8F4A"/>
      <rect x="70" y="78" width="12" height="30" rx="6" fill="#4E8F4A"/>
      <rect x="118" y="104" width="22" height="12" rx="6" fill="#4E8F4A"/>
      <rect x="130" y="90" width="12" height="30" rx="6" fill="#4E8F4A"/>
      <line x1="105" y1="70" x2="105" y2="150" stroke="#3F7A3F" stroke-width="2"/>`;
  } else {
    art = `<ellipse cx="106" cy="96" rx="34" ry="40" fill="#D94F3D"/>
      <circle cx="96" cy="70" r="22" fill="#E05A46"/>
      <path d="M114 60 q26 -6 30 12 q-16 6 -30 -2z" fill="#E8B94A"/>
      <circle cx="90" cy="66" r="3.5" fill="#2C2A26"/>
      <path d="M126 118 q26 18 34 44 q-24 -4 -38 -26z" fill="#3C7A46"/>
      <path d="M78 130 q-14 22 -8 40 q16 -10 20 -30z" fill="#3C7A46"/>`;
  }
  return `<svg viewBox="0 0 200 180" role="img" aria-label="En sak som hör till en klimatzon">${art}</svg>`;
}

/* ---------- Nivå 3: ett klimat som ett väderkort (sol, regn, snö) ---------- */
function klimatSvg(zon) {
  const sol = { polar:24, tundra:26, taiga:28, lovskog:38, medelhav:48, savann:52, oken:60, regnskog:46 }[zon];
  const solF = { polar:'#F2EFD8', tundra:'#F4E9C0', taiga:'#F1E4B8', lovskog:'#F6E3A0',
                 medelhav:'#F0C868', savann:'#F0B24A', oken:'#EE9A3A', regnskog:'#EFD98A' }[zon];
  const sno = { polar:8, tundra:6, taiga:4, lovskog:0, medelhav:0, savann:0, oken:0, regnskog:0 }[zon];
  const regn = { polar:0, tundra:0, taiga:0, lovskog:3, medelhav:2, savann:2, oken:0, regnskog:9 }[zon];
  let innehall = '';
  for (let k = 0; k < sno; k++) {
    const x = 40 + (k * 61) % 140, y = 30 + (k * 37) % 80;
    innehall += `<g stroke="#9CC7E8" stroke-width="3" stroke-linecap="round">
      <line x1="${x-7}" y1="${y}" x2="${x+7}" y2="${y}"/><line x1="${x}" y1="${y-7}" x2="${x}" y2="${y+7}"/>
      <line x1="${x-5}" y1="${y-5}" x2="${x+5}" y2="${y+5}"/><line x1="${x-5}" y1="${y+5}" x2="${x+5}" y2="${y-5}"/></g>`;
  }
  for (let k = 0; k < regn; k++) {
    const x = 46 + (k * 53) % 130, y = 26 + (k * 41) % 96;
    innehall += `<line x1="${x}" y1="${y}" x2="${x-6}" y2="${y+18}" stroke="#7FB2E5" stroke-width="4" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 220 150" role="img" aria-label="Klimatet i en klimatzon">
    <rect x="0" y="0" width="220" height="150" fill="#FBF7EF"/>
    <circle cx="110" cy="66" r="${sol}" fill="${solF}" stroke="#E0B85C" stroke-width="2"/>
    ${innehall}
  </svg>`;
}

/* ---------- HUD ---------- */
function ritaHud() {
  $('#nivaKnapp').textContent = 'Nivå ' + S.niva;
  $('#stjarnText').textContent = S.stjarnor[S.niva - 1];
  const n = S.upp.length;
  let html = '';
  for (let k = 0; k < n; k++) {
    const cls = k < S.i ? 'gjord' : (k === S.i ? 'nu' : '');
    html += `<i class="${cls}"></i>`;
  }
  $('#prickar').innerHTML = html;
}

/* ---------- scenen ---------- */
function ritaScen() {
  const u = S.upp[S.i];
  let art;
  if (u.typ === 'scen') art = landskapSvg(u.zon);
  else if (u.typ === 'varelse') art = varelseSvg(u.zon);
  else art = klimatSvg(u.zon);
  $('#scen').innerHTML = `<div class="scenram">${art}</div>`;
}

/* ---------- svarskorten: tre zonnamn ---------- */
function ritaSvar() {
  const u = S.upp[S.i];
  const ratt = DL.svarFor(u);
  const puls = new Set(S.puls);
  const kort = DL.svarKort(u);
  $('#bricka').innerHTML = kort.map((namn) => {
    const cls = ['bricka'];
    if (puls.has(namn)) cls.push('puls');
    if (S.klar && namn === ratt) cls.push('ratt');
    if (S.klar && namn === S.vald && namn !== ratt) cls.push('felkort');
    return `<button class="${cls.join(' ')}" data-kort="${namn}" type="button" aria-label="${namn}"><span class="namn">${namn}</span></button>`;
  }).join('');
}

function ritaAllt() { ritaHud(); ritaScen(); ritaSvar(); }

/* ---------- spel ---------- */
function startaNivå(n) {
  S.niva = n;
  S.upp = UPPGIFTER.filter((u) => u.niva === n);
  S.i = 0;
  S.stjarnor[n - 1] = 0;
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  $('#ruta').hidden = true;
  window.skolappar?.event('level', n);
  window.skolappar?.event('round_start');
  tala(DL.FRASER.niva[n - 1]);
  visaUppgift();
}

function visaUppgift() {
  const u = S.upp[S.i];
  S.lage = 'spel';
  S.fel = 0;
  S.klar = false;
  S.vald = null;
  S.puls = [];
  $('#fragText').textContent = DL.fragaText(u);
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nasta').hidden = true;
  tala(DL.fragaText(u));
  ritaAllt();
  S.last = performance.now();
}

function svara(namn) {
  if (S.lage !== 'spel' || S.klar) return;
  const u = S.upp[S.i];
  const ratt = DL.svarFor(u);
  if (namn === ratt) {
    S.klar = true;
    S.vald = namn;
    if (S.fel === 0) S.stjarnor[S.niva - 1]++;
    $('#svarText').textContent = DL.forklaringText(u);
    $('#svarText').className = 'ratt';
    tala(DL.forklaringText(u));
    $('#nasta').hidden = false;
    ritaAllt();
  } else {
    S.fel++;
    let text;
    if (S.fel === 1) { text = DL.fel1Text(u); }
    else { text = DL.fel2Text(); S.puls = [ratt]; window.skolappar?.event('hint'); }
    $('#svarText').textContent = text;
    $('#svarText').className = 'fel';
    tala(text);
    ritaAllt();
  }
  S.last = performance.now();
}

function nästa() {
  $('#nasta').hidden = true;
  if (S.i + 1 < S.upp.length) { S.i++; visaUppgift(); return; }
  klarniva();
}

function klarniva() {
  const st = S.stjarnor[S.niva - 1];
  const sista = S.niva >= 3;
  const tot = S.stjarnor.reduce((a, b) => a + b, 0);
  window.skolappar?.event('round_done', Math.round(100 * st / S.upp.length));
  S.lage = 'ruta';
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? DL.FRASER.klar : DL.FRASER.klarniva;
  $('#rutaSiffra').textContent = sista
    ? 'Du klarade alla nivåer med ' + tot + ' stjärnor av ' + UPPGIFTER.length + '.'
    : 'Nivå ' + S.niva + ': ' + st + ' av ' + S.upp.length + ' stjärnor.';
  $('#rutaKnapp').textContent = sista ? '↻' : 'Nivå ' + (S.niva + 1);
  $('#rutaKnapp').onclick = () => {
    $('#ruta').hidden = true;
    if (sista) { S.stjarnor = [0, 0, 0]; startaNivå(1); }
    else startaNivå(S.niva + 1);
  };
  tala(sista ? DL.FRASER.klar : DL.FRASER.klarniva);
}

/* ---------- start ---------- */
function init() {
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', () => startaNivå(1));
  $('#nasta').addEventListener('click', nästa);
  $('#nivaKnapp').addEventListener('click', () => startaNivå(S.niva % 3 + 1));
  $('#bricka').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-kort]');
    if (b) svara(b.dataset.kort);
  });
  $('#ljud').addEventListener('click', () => {
    S.ljud = !S.ljud;
    $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('#ljud').setAttribute('aria-pressed', String(S.ljud));
    if (!S.ljud) { window.__rostStopp && window.__rostStopp(); window.skolappar?.event('sound_off'); }
  });
  /* tangentbord: 1/2/3 väljer kort, Enter går vidare */
  document.addEventListener('keydown', (e) => {
    if ($('#spel').hidden) return;
    if (e.key === 'Enter') { if (S.klar) nästa(); e.preventDefault(); return; }
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 3) {
      const b = document.querySelectorAll('#bricka button[data-kort]')[n - 1];
      if (b) svara(b.dataset.kort);
    }
  });
  /* vägledning: visa rätt svar efter 9 s stillhet */
  setInterval(() => {
    if (document.hidden || S.klar || S.lage !== 'spel') return;
    if (S.puls.length) return;
    if (performance.now() - S.last < 9000) return;
    S.puls = [DL.svarFor(S.upp[S.i])];
    ritaSvar();
    window.skolappar?.event('hint');
    S.last = performance.now();
  }, 1000);
}

/* tyst startpunkt för spelkontroll */
window.__kz = { S, startaNivå, visaUppgift, svara, nästa, ritaAllt, UPPGIFTER,
  svarFor: DL.svarFor, svarKort: DL.svarKort, fragaText: DL.fragaText };
document.addEventListener('DOMContentLoaded', init);
})();
