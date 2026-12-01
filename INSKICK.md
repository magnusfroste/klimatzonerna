# INSKICK – Klimatzonerna

- **Titel:** Klimatzonerna
- **Kort beskrivning:** Se ett landskap, en växt eller ett djur – eller hör hur klimatet är – och välj rätt klimatzon. Geografi åk 4–6.
- **URL:** https://klimatzonerna.shipholm.dev
- **Repo:** https://github.com/magnusfroste/klimatzonerna
- **Ämne / årskurs / typ / enhet:** Samhälle (geografi) / 3–6 / Öva / Alla enheter
- **Lgr22:** GE.4-6.1.3 – ”Klimat- och vegetationszoner samt på vilka sätt klimatet påverkar människans livsmiljöer.”
- **Kortbild:** `public/kort.png` (1200×900, spelmoment: nivå 1, landskapet för tropisk regnskog med de tre svarskorten)

## long_description

Klimatzonerna tränar de åtta vanligaste klimat- och vegetationszonerna: polartrakterna, tundran,
taigan (barrskogen), tempererad lövskog, medelhavsklimatet, savannen, öknen och tropisk regnskog.

Alla landskap, växter, djur och väderkort ritas i kod – inga bilder laddas ner och inget kommer
utifrån. Tre nivåer, fem uppgifter i varje:

• Nivå 1 – ett landskap ritas (himmel, mark, vegetation, sol) och eleven väljer vilken klimatzon
  det är.
• Nivå 2 – en växt eller ett djur ritas och eleven väljer vilken klimatzon den hör till.
• Nivå 3 – klimatet beskrivs med ord (skrivs och läses upp) och eleven väljer rätt klimatzon.
  Beskrivningen nämner aldrig zonens namn, så svaret går inte att gissa på ordet.

Rätt svar ger en stjärna (om det kom på första försöket) och en faktarad som skrivs och läses upp:
zonens klimat, växter och djur. Fel svar kostar ingen stjärna – efter ett fel en riktad ledtråd,
och efter två försök pulserar rätt kort.

Appen lär: vad en klimatzon är, hur klimatet (värme, nederbörd, årstider) bestämmer vilka växter
och djur som kan leva på en plats, och att känna igen de åtta vanligaste zonerna.

Allt ljud är inspelat (svensk röst, mp3) och frågan står också som text, så appen fungerar med
ljudet avstängt. Ingen inloggning, ingen reklam, inga länkar ut. Källor: SMHI (klimat),
Nationalencyklopedin (vegetationszoner) och läroböcker i geografi åk 4–6. Kunskapskrav:
Skolverket, Lgr22 (GE.4-6.1.3).

## Testbevis (2026-12-01)
- `node verify.cjs` 0 fel: 15 uppgifter (5/5/5), 8 zoner, 29 meningar, 10 frågor; varje fråga
  innehåller inget zonnamn; svarskorten är tre olika och rätt svar finns med; varje sak kopplas
  mot en handskriven faktatabell.
- Hela rundan spelad med **äkta touch** på driftsatt URL: nivå 1 5/5, nivå 2 (med avsiktliga fel),
  nivå 3 5/5 → ”Alla nivåer klara! Du klarade alla nivåer med 14 stjärnor av 15.” 31 mp3-anrop live.
- Felvägen prövad: fel 1 → riktad ledtråd, fel 2 → rätt kort pulserar, ingen stjärna förlorad.
- 0 px scroll (både axlar) i 1024×768, 768×1024, 390×844 och 1440×900.
- Kottens hörn (80×80 uppe till vänster) tomt i start, spel och slutruta i 1024×768, 768×1024, 390×844.
- Minsta tryckyta ≥ 44 px (korten 200×72, nivåknappen 96×44, ljudknappen 48×48).
- Ingen talsyntes i koden (grep speechSynthesis = 0).
