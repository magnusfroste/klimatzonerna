/* data.js – Klimatzonerna. Klimat- och vegetationszoner, geografi åk 4–6 (GE.4-6.1.3).
   Verifieras av verify.cjs mot en handskriven faktatabell (oberoende av appens logik).
   Källor: SMHI (klimat), Nationalencyklopedin (vegetationszoner), läroböcker i geografi åk 4–6. */
(function () {
  'use strict';

  /* ---------- de åtta zonerna, i ordning från pol till ekvator och tillbaka ---------- */
  const ZONER = {
    polar: {
      namn: 'Polartrakterna',
      fakta: 'Kallt hela året och marken är täckt av is och snö. Solen står lågt på himlen. Här lever isbjörnen, sälen och pingvinen.',
      djur: 'isbjörnen'
    },
    tundra: {
      namn: 'Tundran',
      fakta: 'Mycket kallt och kort sommar. Marken under ytan är frusen året runt. Här växer mossa och lav, och renen och fjällräven lever här.',
      djur: 'renen'
    },
    taiga: {
      namn: 'Taigan',
      fakta: 'Lång kall vinter och kort sommar. Här växer mest barrträd som gran och tall, och älgen, björnen och lodjuret lever här.',
      djur: 'älgen'
    },
    lovskog: {
      namn: 'Tempererad lövskog',
      fakta: 'Fyra tydliga årstider. Träden har breda löv som blir gula och faller på hösten. Eken, boken och björken växer här.',
      djur: 'rådjuret'
    },
    medelhav: {
      namn: 'Medelhavsklimatet',
      fakta: 'Varma torra somrar och milda regniga vintrar. Olivträdet, korkeken och cypressen växer här.',
      djur: 'olivträdet'
    },
    savann: {
      namn: 'Savannen',
      fakta: 'Varmt året runt med en regntid och en torrtid. Här växer gräs och enstaka akacieträd, och lejonet, giraffen och zebran lever här.',
      djur: 'lejonet'
    },
    oken: {
      namn: 'Öknen',
      fakta: 'Nästan aldrig regn. Mycket varmt på dagen och kallt på natten. Här växer kaktusar, och kamelen och ödlan klarar torkan.',
      djur: 'kamelen'
    },
    regnskog: {
      namn: 'Tropisk regnskog',
      fakta: 'Varmt och fuktigt hela året med mycket regn. Träden är höga och täta, och apan, papegojan och ormarna lever här.',
      djur: 'apan'
    }
  };

  const ZONORD = ['polar', 'tundra', 'taiga', 'lovskog', 'medelhav', 'savann', 'oken', 'regnskog'];

  /* ---------- en sak (djur eller växt) som hör hemma i EN zon, för nivå 2 ---------- */
  const SAKER = [
    { sak: 'isbjörnen', zon: 'polar' },
    { sak: 'renen', zon: 'tundra' },
    { sak: 'granen', zon: 'taiga' },
    { sak: 'eken', zon: 'lovskog' },
    { sak: 'olivträdet', zon: 'medelhav' },
    { sak: 'akacieträdet', zon: 'savann' },
    { sak: 'kaktusen', zon: 'oken' },
    { sak: 'papegojan', zon: 'regnskog' }
  ];

  /* ---------- uppgifterna ----------
     Nivå 1 (typ 'scen'):   ett landskap ritas -> vilken klimatzon är det?
     Nivå 2 (typ 'varelse'): en sak ritas    -> i vilken klimatzon lever den?
     Nivå 3 (typ 'klimat'):  klimatet beskrivs (skrivs och läses) -> vilken klimatzon har det? */
  const UPPGIFTER = [
    /* Nivå 1 – känn igen zonen på landskapet */
    { niva: 1, typ: 'scen', zon: 'polar' },
    { niva: 1, typ: 'scen', zon: 'taiga' },
    { niva: 1, typ: 'scen', zon: 'savann' },
    { niva: 1, typ: 'scen', zon: 'oken' },
    { niva: 1, typ: 'scen', zon: 'regnskog' },

    /* Nivå 2 – koppla en sak till sin zon */
    { niva: 2, typ: 'varelse', zon: 'polar', sak: 'isbjörnen' },
    { niva: 2, typ: 'varelse', zon: 'tundra', sak: 'renen' },
    { niva: 2, typ: 'varelse', zon: 'lovskog', sak: 'eken' },
    { niva: 2, typ: 'varelse', zon: 'medelhav', sak: 'olivträdet' },
    { niva: 2, typ: 'varelse', zon: 'oken', sak: 'kaktusen' },

    /* Nivå 3 – koppla ett klimat till sin zon (beskrivningen nämner aldrig namnet) */
    { niva: 3, typ: 'klimat', zon: 'polar',
      beskrivning: 'Här är det kallt hela året. Marken är täckt av is och snö, och solen står lågt på himlen.' },
    { niva: 3, typ: 'klimat', zon: 'lovskog',
      beskrivning: 'Här finns fyra tydliga årstider. Träden har breda löv som blir gula och faller på hösten.' },
    { niva: 3, typ: 'klimat', zon: 'medelhav',
      beskrivning: 'Här är somrarna varma och torra och vintrarna milda och regniga.' },
    { niva: 3, typ: 'klimat', zon: 'savann',
      beskrivning: 'Här är varmt året runt. Det finns en regntid och en torrtid, och mest gräs och enstaka träd.' },
    { niva: 3, typ: 'klimat', zon: 'regnskog',
      beskrivning: 'Här är varmt och fuktigt hela året och det regnar nästan varje dag. Träden är höga och täta.' }
  ];

  /* ---------- rätt svar: zonens namn ---------- */
  function svarFor(u) {
    return ZONER[u.zon].namn;
  }

  /* ---------- de tre svarskorten: rätt zon + två grannar, i skiftande ordning ---------- */
  function svarKort(u) {
    const k = ZONORD.indexOf(u.zon);
    const picks = [k, (k + 1) % 8, (k + 3) % 8];
    const rot = k % 3;
    const ordnade = [picks[rot % 3], picks[(rot + 1) % 3], picks[(rot + 2) % 3]];
    return ordnade.map((i) => ZONER[ZONORD[i]].namn);
  }

  /* ---------- frågan som skrivs och läses upp ---------- */
  function fragaText(u) {
    if (u.typ === 'scen') return 'Vilken klimatzon är det här?';
    if (u.typ === 'varelse') return 'I vilken klimatzon lever ' + u.sak + '?';
    return u.beskrivning;
  }

  /* ---------- förklaringen efter ett rätt svar ---------- */
  function forklaringText(u) {
    return 'Rätt! Det här är ' + ZONER[u.zon].namn + '. ' + ZONER[u.zon].fakta;
  }

  /* ---------- ledtrådarna vid fel svar ---------- */
  function fel1Text(u) {
    if (u.typ === 'scen') return 'Nästan. Titta på himlen, marken och växterna – känner du igen zonen?';
    if (u.typ === 'varelse') return 'Nästan. Tänk på var i världen det är så varmt eller så kallt att just den här saken kan leva.';
    return 'Nästan. Läs beskrivningen igen och tänk på hur varmt och hur blött det är.';
  }
  function fel2Text() {
    return 'Titta på det kort som pulserar – det är rätt svar.';
  }

  /* ---------- etiketten på ett svarskort ---------- */
  function kortNamn(namn) {
    return namn;
  }

  const FRASER = {
    start: 'Klimatzonerna. Jorden har många olika klimat. En klimatzon är ett område där vädret och växterna liknar varandra. Här får du se ett landskap, en växt eller ett djur, eller höra hur klimatet är – och så väljer du vilken klimatzon det är. Rätt svar ger en stjärna, och fel kostar inget: försök igen.',
    niva: ['Nivå 1. Vilken klimatzon är det här?',
           'Nivå 2. I vilken klimatzon lever den här?',
           'Nivå 3. Vilken klimatzon har det här klimatet?'],
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer klara!'
  };

  /* ---------- varje mening appen kan säga, i den ordning generate.py läser dem ---------- */
  function allaMeningar() {
    const ut = [FRASER.start];
    FRASER.niva.forEach((s) => ut.push(s));
    ut.push(FRASER.klarniva, FRASER.klar);
    UPPGIFTER.forEach((u) => {
      ut.push(fragaText(u));
      ut.push(forklaringText(u));
      ut.push(fel1Text(u));
    });
    ut.push(fel2Text());
    return ut;
  }

  window.DL = {
    ZONER, ZONORD, SAKER, UPPGIFTER, FRASER,
    svarFor, svarKort, fragaText, forklaringText, fel1Text, fel2Text, kortNamn, allaMeningar
  };
})();
