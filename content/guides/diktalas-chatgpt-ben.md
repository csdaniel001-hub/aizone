---
title: "Diktálás ChatGPT-ben: mondd el, ne gépeld be"
seo_title: "Diktálás ChatGPT-ben: így használd jól"
summary: "A ChatGPT diktálása már beszéd közben írja a szöveget, és nincs 10 perces korlát. Így használd hosszú gondolatokhoz, e-mailhez, jegyzethez."
date: "2026-11-20"
updated: "2026-11-20"
minutes: 6
order: 35
related: [jegyzet-rendszerezese, meeting-jegyzetbol-teendok, kenyes-email-megirasa]
---
Egy jó prompthoz sok háttér kell: mi a helyzet, kinek szól, mit szeretnél elérni. Ezt begépelni lassú, ezért a legtöbben inkább rövidre fogják, és ettől lesz általános a válasz. Elmondani viszont könnyű. Fél perc beszéd többnyire több részletet ad, mint öt perc gépelés.

A ChatGPT november 18-án frissítette a diktálást: a szöveg már beszéd közben megjelenik, és megszűnt a korábbi 10 perces felvételi korlát. Az OpenAI kiadási jegyzete szerint a funkció világszerte, minden csomagban, az ingyenesben is érkezik a weben, az asztali alkalmazásban, valamint iOS-en és Androidon.

## 1. Diktálás vagy hangmód?

A ChatGPT-ben két, hanggal működő funkció van, és könnyű összekeverni őket.

- **Diktálás (mikrofon ikon a szövegmezőben):** amit mondasz, abból szöveg lesz a beíró mezőben. Elküldés előtt átnézheted és javíthatod, a ChatGPT pedig írásban válaszol.
- **Hangmód (a külön hangos beszélgetés gomb):** a ChatGPT hangosan beszélget veled, mint egy telefonhívásban.

Ez az útmutató a diktálásról szól. Akkor jó, ha hosszabb gondolatot akarsz átadni, de írásban szeretnéd kapni a választ, és előtte még javítanál a szövegen.

## 2. Így használd

1. **Kattints a mikrofon ikonra** a szövegmező mellett. Az első alkalommal a böngésző vagy a telefon engedélyt kér a mikrofonhoz.
2. **Beszélj természetesen.** Nem kell diktálósan, írásjeleket mondva beszélned. Mondd el úgy, mintha egy kollégának magyaráznád.
3. **Kövesd a szöveget, ha akarod.** A hullámvonalra koppintva megjelenik vagy eltűnik a beszéd közben készülő átirat. Ha zavar, rejtsd el, és csak a végén nézd meg.
4. **Állítsd le a felvételt.** Az átirat a szövegmezőbe kerül.
5. **Javíts, mielőtt elküldöd.** Ez a lépés a legfontosabb, erről a 4. részben bővebben.

## 3. Mire érdemes használni?

**Hosszú háttér egy kéréshez.** Ha egy kényes e-mailt, egy döntést vagy egy tervet beszélnél át, mondd el az egész helyzetet: ki kicsoda, mi történt eddig, mitől tartasz, mit szeretnél elérni. Utána kérd meg, hogy ebből dolgozzon. Erre jó például a [kényes e-mail megírása](/promptok/kenyes-email-megirasa/) prompt.

**Gondolatok kiöntése.** Egy séta vagy autóút után, amikor tele a fejed ötletekkel, egyszerűen beszéld végig őket. A rendezést bízd a ChatGPT-re.

**Megbeszélés után, frissen.** Közvetlenül egy megbeszélés után mondd el, mi hangzott el, mit kell tenni és kinek. Ebből a [megbeszélés-jegyzetből teendők](/promptok/meeting-jegyzetbol-teendok/) prompttal pár perc alatt kiküldhető összefoglaló lesz.

**Ha a gépelés nehéz.** Telefonon, menet közben, vagy ha bármilyen okból fárasztó sokat gépelni.

## 4. A trükk: beszélj szabadon, rendezést kérj

Diktálás közben senki nem beszél rendezetten. Visszalépsz, ismételsz, közbeszúrsz egy „ja, és még az is”-t. Ez nem baj. Ne próbálj hibátlanul fogalmazni, inkább a diktált szöveg elé vagy mögé tegyél egy rövid utasítást, például ezt:

```prompt
Az alábbi szöveget diktálva mondtam el, ezért csapongó, és lehetnek benne félrehallott szavak. Először rendezd témák szerint, és írd ki pontokba szedve, mit értettél belőle. Ha egy szó vagy név gyanúsan félrehallottnak tűnik, jelöld meg, és kérdezz rá, ne találgass. Csak ezután kezdj bele a feladatba: [FELADAT]
```

A `[FELADAT]` helyére írd, mit kérsz: „írj belőle e-mailt a főnökömnek”, „készíts belőle teendőlistát”, „foglald össze egy bekezdésben”. Ha sok jegyzeted gyűlt össze így, a [jegyzet rendszerezése](/promptok/jegyzet-rendszerezese/) prompt segít rendet tenni bennük.

**Mire figyelj elküldés előtt?** A beszédfelismerés leggyakrabban ezeken csúszik el:

- **nevek:** emberek, cégek, termékek nevét gyakran hasonló hangzású szóra cseréli;
- **számok és dátumok:** „tizenöt” és „ötven”, vagy egy rosszul hallott dátum mindent megváltoztathat;
- **szakszavak és angol kifejezések** egy magyar mondat közepén;
- **tagadás:** egy elnyelt „nem” az ellenkezőjére fordítja a mondatot.

Ezeket a legegyszerűbb a szövegmezőben kijavítani, mielőtt elküldöd.

## 5. Mi történik a hangfelvétellel?

Az OpenAI diktálásról szóló súgóoldala szerint a felvétel a modellhez kerül átírásra, a szöveget pedig elküldés előtt szerkesztheted. A hangfelvételt a cég addig őrzi, amíg a beszélgetés a csevegési előzményeid között van. Ha törlöd a beszélgetést, a hozzá tartozó hangot 30 napon belül törlik, kivéve, ha biztonsági vagy jogi okból meg kell tartaniuk, illetve ha korábban hozzájárultál, hogy a hangod a modellek fejlesztésére kerüljön.

Ha magánszemélyként bekapcsoltad, hogy a hangfelvételeid a modellek fejlesztését szolgálják, a diktált hangon is tanulhatnak a modellek. Ezt a Beállítások adatkezelési részében (angolul Data controls) kapcsolhatod ki: az „Include your audio recordings” (hangfelvételeid megosztása) kapcsolóval, vagy teljesen az „Improve the model for everyone” (modell fejlesztése mindenki számára) kikapcsolásával. A súgó szerint ez a diktálásra és a hangos beszélgetésre egyaránt vonatkozik.

Üzleti csomagoknál a súgó szerint az OpenAI alapértelmezés szerint nem tanít a felhasználók adatain.

## Mire figyelj?

- **Ne diktálj olyat, amit leírva sem adnál át.** Jelszót, bankkártyaszámot, mások egészségügyi adatait diktálva se mondd el. Erről a [Mit ne írj be az AI-ba?](/utmutatok/mit-ne-irj-be-az-ai-ba/) útmutató szól részletesen.
- **Figyelj a környezetedre.** Nyitott irodában vagy vonaton mások is hallják, amit mondasz.
- **Mindig nézd át az átiratot,** különösen a neveket, számokat és a tagadásokat.
- **A beállításaidat érdemes egyszer átnézni** az adatkezelési menüben, ha nem szeretnéd, hogy a hangod a fejlesztéshez kerüljön.
- **A funkció fokozatosan érkezik.** Ha még nem látod az élő átiratot, frissítsd az alkalmazást, vagy várj néhány napot.
