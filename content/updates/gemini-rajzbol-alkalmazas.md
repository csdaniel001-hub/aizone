---
title: "Kézzel rajzolt vázlatból készít működő alkalmazást a Gemini"
seo_title: 'Gemini Canvas: rajzból alkalmazás, lépésről lépésre'
date: '2026-11-05'
vendor: Google
tool: gemini
summary: A Google megmutatta, hogyan lesz egy papírra rajzolt vázlat fotójából kipróbálható alkalmazás a Gemini Canvas eszközében. Programozni nem kell hozzá, de a kész kódot érdemes fenntartással kezelni.
availability: A Google bejegyzése nem közli, mely csomagokban és országokban érhető el. Ha a Canvas eszköz nálad nem jelenik meg, az fokozatos bevezetés vagy csomagkülönbség lehet.
related:
- elso-prompt-uj-alkalmazashoz
- kepernyo-megtervezese-szavakkal
- uj-funkcio-kis-lepesben
updated: '2026-11-16'
features:
- name: 1. Fotózd le a vázlatot
  text: 'Töltsd fel a rajz fotóját a Geminibe. A Google példái: alkalmazásterv, szokáskövető, társasjáték-tábla.'
- name: 2. Válaszd a Canvas eszközt
  text: Kérd meg a Geminit, hogy kódolja le az alkalmazást. A modell értelmezi a rajzot, és megírja a kódot.
- name: 3. Próbáld ki és javíttasd
  text: Az előnézeti ablakban azonnal tesztelhető, és szóban kérhetsz módosítást a színekre, a betűtípusra vagy a funkciókra.
sources:
- title: Turn drawings into apps with Gemini (Google, The Keyword)
  url: https://blog.google/innovation-and-ai/products/gemini-app/turn-drawings-into-apps-gemini/
- title: AI News This Week, November 4 to 11, 2026 (IT Cares)
  url: https://itcares.ca/en/blog/ai-news-this-week-november-2026-for-regular-people.html
---
Egy papírra rajzolt vázlat fotójából kipróbálható alkalmazást készít a Gemini Canvas eszköze. A Google bemutatója szerint programozni nem kell hozzá, a kész kódot azonban érdemes fenntartással kezelni.

## Kinek hasznos?

Egy ötlet kipróbálásához eddig vagy programozni kellett, vagy hosszan leírni, mit szeretnél. Most elég lerajzolni: hol a gomb, mi van a listában, mi történik kattintásra. Ez prototípusnak kiváló: megmutathatod a családnak, a kollégának vagy egy fejlesztőnek, hogy mire gondoltál.

## Amire a rajz nem elég

A bejelentés előnézetről szól. Arról nem, hogy az így készült alkalmazás nyilvánosan közzétehető vagy megosztható lenne, és korlátokat sem említ. Az AI által írt kódot senki nem ellenőrizte, ezért:

- ne tölts fel bizalmas tervet vagy céges vázlatot,
- ne írj a kérésbe jelszót vagy API-kulcsot,
- valódi felhasználók adatait ne bízd rá egy ilyen prototípusra.

## Hogyan lesz belőle több, mint játék?

A rajz a kinézetet adja meg, a működést neked kell elmondanod. Minél pontosabban leírod, mit tudjon az alkalmazás, annál kevesebb javítás kell. Ehhez három promptunk passzol:

- [Első prompt új alkalmazáshoz](/promptok/elso-prompt-uj-alkalmazashoz/): cél, felhasználó, legfontosabb funkció egy kérésben.
- [Képernyő megtervezése szavakkal](/promptok/kepernyo-megtervezese-szavakkal/): ha rajzolni nem szeretsz.
- [Új funkció kis lépésben](/promptok/uj-funkcio-kis-lepesben/): hogy egy módosítás ne rontsa el a többit.
