---
title: "Nyolcórás hangfelvételt is leír a Google új átíró modellje"
seo_title: "Gemini Transcribe 1: hangfelvétel átírása AI-jal"
date: "2026-12-11"
published_at: "2026-12-11T17:10:00"
vendor: Google
tool: gemini
summary: "A Google két új beszédfelismerő modellt adott ki: a Gemini Transcribe 1 akár nyolcórás felvételt is leír, a Live 1 élő beszédet és telefonhívást ír át."
availability: "December 10. óta a fejlesztőknek a Gemini API-ban és a Google AI Studióban, cégeknek a Gemini for businessben. A Google szerint a Gemini appban és a YouTube automatikus feliratainál is ezek működnek, a Chrome-ban fokozatosan érkeznek. A Live 1 a cég szerint 88 nyelvet támogat; hogy a magyar köztük van-e, a bejelentés nem írja."
related: [jegyzet-eloadas-atiratabol, interjuatirat-szerkesztese, hangjegyzetbol-email]
features:
  - name: Gemini Transcribe 1
    text: "Előre rögzített hanganyagra készült, akár nyolcórás felvételhez, szavanként időbélyeggel. Rövidebb, 15 percnél rövidebb felvételen legfeljebb nyolc beszélőt is szétválaszt."
  - name: Gemini Transcribe Live 1
    text: "Élő átírásra készült: hangalapú agentekhez és telefonhívásokhoz, a zajos, rövid válaszokat és a betű-szám kombinációkat (például rendelésszámokat) is jobban felismeri."
  - name: Saját szakszavak
    text: "Mindkét modellnek kérésenként legfeljebb 1000 egyedi kifejezés adható meg, így a cégnevek, termékek és szakszavak pontosabban kerülnek az átiratba."
  - name: A cég saját mérései
    text: "A Google közlése szerint a Transcribe 1 szóhibaaránya 2,2, a Live 1-é 2,6 százalék egy független mérésen, és a Transcribe 1 mintegy 30 százalékkal gyorsabb az előző átíró modellnél."
sources:
  - title: "Gemini Transcribe 1: Higher-accuracy AI speech-to-text (Google)"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/"
  - title: "Gemini Transcribe 1 & Gemini Transcribe Live 1: modellkártya (Google DeepMind)"
    url: "https://deepmind.google/models/model-cards/gemini-transcribe-1/"
---
A Google december 10-én két új beszédfelismerő modellt jelentett be. A Gemini Transcribe 1 akár nyolcórás hangfelvételt is leír időbélyegekkel, a Gemini Transcribe Live 1 pedig élőben, például telefonhívás közben dolgozik. A felhasználók a Gemini appban és a YouTube automatikus feliratainál találkozhatnak velük.

## Mire használható?

A hétköznapi felhasználónak a Gemini app a legfontosabb: ha hangfelvételt töltesz fel vagy beszélsz hozzá, a Google szerint már ezek a modellek alakítják szöveggé. Egy előadás, egy interjú vagy egy hosszú megbeszélés átirata így pontosabb lehet, és a több beszélős felvételeken a modell megpróbálja szétválasztani, ki mit mondott.

A fejlesztők és a cégek ennél többet kapnak. Az élő modell telefonos ügyfélszolgálati rendszerekbe és hangalapú agentekbe építhető, és mindkét modellnek megadható legfeljebb ezer saját kifejezés: cégnevek, terméknevek, szakszavak, amelyeket az általános beszédfelismerés gyakran elront.

## Mit jelent ez a magyar felhasználóknak?

A bejelentés 88 nyelvet említ, de a nyelvek listáját nem közli, így nem tudni biztosan, hogy a magyar köztük van-e. A korábbi Gemini-modellek értettek magyarul, ezért valószínű, de érdemes kipróbálni, mielőtt egy fontos felvételt rábízol. A pontossági számok a cég saját mérései, és a nagy nyelvekre vonatkoznak, a magyar eredményt külön nem közölték.

Egy átiratból még nem lesz jegyzet. Ha egy előadás vagy egy videó átiratából tanulnál, a [jegyzet előadás átiratából](/promptok/jegyzet-eloadas-atiratabol/) prompt rendezett, kérdésekkel kiegészített anyagot készít belőle. Interjúnál az [interjúátirat szerkesztése](/promptok/interjuatirat-szerkesztese/) segít.

## Mire figyelj?

- **Nézd át a neveket és a számokat.** A beszédfelismerés a tulajdonneveket, összegeket és dátumokat rontja el a legkönnyebben, magyarul különösen.
- **Kérj engedélyt a felvételhez.** Megbeszélést, interjút vagy hívást csak a résztvevők tudtával rögzíts.
- **Gondold át, mit töltesz fel.** Bizalmas munkahelyi megbeszélést csak akkor tölts fel, ha a céged szabályai megengedik, hogy külső AI-szolgáltatás feldolgozza.
