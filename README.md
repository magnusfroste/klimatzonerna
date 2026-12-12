# Klimatzonerna

Se ett landskap, en växt eller ett djur – eller hör hur klimatet är – och välj rätt klimatzon. Geografi åk 4–6.

![Klimatzonerna](public/kort.png)

**Spela:** https://klimatzonerna.skolappar.org · **På Skolappar:** [skolappar.org/app/klimatzonerna](https://www.skolappar.org/app/klimatzonerna) · öppen källkod (MIT)

## Om appen

Klimatzonerna tränar de åtta vanligaste klimat- och vegetationszonerna: polartrakterna, tundran, taigan (barrskogen), tempererad lövskog, medelhavsklimatet, savannen, öknen och tropisk regnskog.

Alla landskap, växter, djur och väderkort ritas i kod – inga bilder laddas ner och inget kommer utifrån. Tre nivåer, fem uppgifter i varje:
• Nivå 1 – ett landskap ritas (himmel, mark, vegetation, sol) och eleven väljer vilken klimatzon det är.
• Nivå 2 – en växt eller ett djur ritas och eleven väljer vilken klimatzon den hör till.
• Nivå 3 – klimatet beskrivs med ord (skrivs och läses upp) och eleven väljer rätt klimatzon. Beskrivningen nämner aldrig zonens namn, så svaret går inte att gissa på ordet.

Rätt svar ger en stjärna (om det kom på första försöket) och en faktarad som skrivs och läses upp: zonens klimat, växter och djur. Fel svar kostar ingen stjärna – efter ett fel en riktad ledtråd, och efter två försök pulserar rätt kort.

Appen lär: vad en klimatzon är, hur klimatet (värme, nederbörd, årstider) bestämmer vilka växter och djur som kan leva på en plats, och att känna igen de åtta vanligaste zonerna.

Allt ljud är inspelat (svensk röst, mp3) och frågan står också som text, så appen fungerar med ljudet avstängt. Ingen inloggning, ingen reklam, inga länkar ut. Källor: SMHI (klimat), Nationalencyklopedin (vegetationszoner) och läroböcker i geografi åk 4–6. Kunskapskrav: Skolverket, Lgr22 (GE.4-6.1.3).

## Läroplanen

Klimatzonerna följer Lgr22 och tränar det här centrala innehållet:

- **Geografi, åk 4–6 – Geografiska förhållanden, mönster och processer:** Klimat- och vegetationszoner samt på vilka sätt klimatet påverkar människans livsmiljöer. (GE.4-6.1.3)

## Om Skolappar

Klimatzonerna är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Klimatzonerna körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
