---
title: "Havi riport és elemzés AI-jal: a számoktól a döntésig"
seo_title: "Havi riport és üzleti elemzés AI-jal"
summary: "Hogyan készíts AI-jal havi vezetői riportot, terv és tény elemzést vagy mérési tervet úgy, hogy a számok stimmeljenek, és a riportból döntés is szülessen."
date: "2026-11-20"
updated: "2026-11-20"
minutes: 7
order: 29
related: [havi-vezetoi-riport, terv-teny-elteres-elemzese, meresi-terv-weboldalhoz]
---
A havi riport a legtöbb helyen ugyanúgy készül: exportálsz, másolsz, formázol, és a végén egy oldalnyi szám megy a vezetőnek, amelyből neki kell kitalálnia, mi a baj. Az AI ezen a ponton tud a legtöbbet segíteni: nem a számok előállításában, hanem abban, hogy a számokból történet és javaslat legyen.

Közben van egy komoly kockázat: a nyelvi modellek meggyőzően fogalmaznak akkor is, ha rosszul számolnak. Ez az útmutató ezért minden lépésnél megmutatja, hol ellenőrizz.

## 1. A számokat te hozod, az AI értelmezi

A riport alapja mindig a saját rendszereidből jön: számlázó, CRM, jegykezelő, Excel. Ne kérd az AI-tól, hogy „nézze meg, hogy állunk”, mert nem látja a rendszereidet, és ha mégis válaszol, kitalálja.

Gyűjtsd össze egy helyre:

- a hónap számait;
- a tervet vagy célértéket;
- az előző hónapot vagy a tavalyi azonos hónapot.

Mellé írd le röviden, amit tudsz a hónapról: kampány indult, új rendszer élesedett, valaki szabadságon volt. Ez a háttér teszi lehetővé, hogy az AI okot is javasoljon, ne csak eltérést.

## 2. Írasd meg a riportot tény, ok és feltételezés szerint

A [havi vezetői riport](/promptok/havi-vezetoi-riport/) prompt egyoldalas riportot készít: három mondatos összefoglaló, táblázat, a három legnagyobb eltérés magyarázata, kockázatok és a döntést igénylő kérdések.

A legfontosabb benne az, hogy minden eltérésnél külön jelöli:

- **tény:** ami a számokból biztosan látszik;
- **valószínű ok:** amit a háttér alátámaszt;
- **feltételezés:** ami csak sejtés.

**Példa.** Egy ügyfélszolgálaton 15%-kal több hívás jött a tervezettnél. A riport tényként írta, hogy a növekedés az új számlázási rendszer élesedése után kezdődött. Valószínű okként az új számlaképet jelölte, és javasolta, hogy a hívások témakódjaival igazolják. Feltételezésként pedig azt, hogy a hatás egy hónap alatt lecseng. A vezető így pontosan tudja, mire építhet.

## 3. Ha pénzről van szó, bontsd szét az eltérést

Költségvetésnél és értékesítési tervnél egy „+21%” keveset mond. Lehet benne több eladás, ami jó hír, és drágulás, ami rossz. A [terv és tény eltérésének elemzése](/promptok/terv-teny-elteres-elemzese/) prompt szétbontja az eltérést mennyiségi és árhatásra, megadja hozzá a magyar Excel-képletet, és a végén ellenőrzi, hogy a részek összege kiadja-e az egészet.

## 4. Mérd azt, amiről riportolni akarsz

Ha a riportban azt kellene megmondanod, melyik blogcikk vagy kampány hoz ügyfelet, de a weboldalon csak oldalmegtekintést mérsz, akkor az adat egyszerűen nincs meg. A [mérési terv weboldalhoz](/promptok/meresi-terv-weboldalhoz/) prompt az üzleti célokból eseménylistát készít a GA4-hez: mit mérj, pontosan mikor számít egy esemény, mi a konverzió, és mit ne mérj soha (például személyes adatot).

Ezt érdemes egyszer, rendesen megcsinálni. A következő hónapok riportjai már erre épülnek.

## 5. Ellenőrizd, aztán küldd

Mielőtt a riport elmegy:

1. **Minden százalékot számolj utána.** A százalék és a százalékpont összekeverése az egyik leggyakoribb AI-hiba.
2. **Nézd meg az alapot.** A „duplájára nőtt” 2-ről 4-re is igaz.
3. **Töröld, amit nem tudsz alátámasztani.** Ha az AI olyan okot írt, amiről nincs adatod, vedd ki vagy jelöld feltételezésként.
4. **Olvasd el a vezető szemével.** Kiderül az első három mondatból, mit kérsz tőle?

## Mire figyelj?

- Pénzügyi és bérjellegű adatot csak a munkahelyed által jóváhagyott AI-eszközbe írj. Ha bizonytalan vagy, a számokat kerekítve vagy arányként add meg.
- Az AI nem könyvelő és nem kontroller: a számviteli besorolásról és a hivatalos kimutatásokról szakember dönt. Ez a szöveg nem pénzügyi tanácsadás.
- Ha minden hónapban ugyanazt a riportot kéred, mentsd el a promptot a saját adataid szerkezetével. Így a riport minden hónapban egyforma és összehasonlítható lesz.
