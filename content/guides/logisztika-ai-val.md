---
title: "Logisztika AI-jal: készlet, rendelési pont, fuvarozás és késések"
seo_title: "Logisztika AI-jal: készlet és szállítás"
summary: "ABC-elemzés, biztonsági készlet, rendelési pont, fuvarszámla-ellenőrzés és késések kezelése AI-jal, táblázattal és képletekkel."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 39
toc: true
related: [tablazat-elso-elemzese, excel-keplet-magyar-excelre, allo-keszlet-ertekesitesi-terve, nehez-ugyfelhelyzet-kommunikacioja]
---
A logisztika tele van olyan döntéssel, amelyhez megvan az adat, csak nincs idő kielemezni: mennyit rendeljünk, mikor, melyik cikkre figyeljünk jobban, melyik fuvarozó számláz rosszul. Az AI itt nem a raktárirányítási rendszert váltja ki, hanem gyors elemzőként segít: egy exportált táblázatból percek alatt megmutatja, hol a baj.

Ez az útmutató egy kis- vagy közepes webshop, nagykereskedés vagy raktár tipikus feladatain megy végig. A képletek bármelyik táblázatkezelőben működnek, a számolást pedig az AI-ra is bízhatod, ha kódot futtatva számol.

## Mielőtt elkezded: hogyan adj adatot az AI-nak?

- **Táblázatot tölts fel, ne másolj be szöveget.** A nagy chatbotok (ChatGPT, Claude, Gemini) a feltöltött Excel- vagy CSV-fájlt kódot futtatva elemzik. Ez sokkal megbízhatóbb, mintha fejben számolnának.
- **Kérd, hogy számoljon, ne becsüljön.** Írd bele: „számolj kóddal, és mutasd meg a képletet”. Így ellenőrizni tudod.
- **Vedd ki a személyes adatokat.** A vevők nevére, címére, telefonszámára egy készletelemzéshez nincs szükség.
- **Egy mondatban írd le az oszlopokat.** Mit jelent a „menny.”, milyen mértékegységben, melyik időszakra.

## 1. ABC-elemzés: mire figyelj jobban?

Nem minden cikk egyformán fontos. Az ABC-elemzés forgalmi érték szerint sorolja a cikkeket három csoportba. Az A csoportba az a kevés cikk kerül, amely a forgalom nagy részét adja, a C csoportba a sok, de kis forgalmú tétel. A szokásos felosztás a forgalom nagyjából 80, 15 és 5 százaléka, de ez csak ökölszabály.

```prompt
Feltöltöttem a(z) [IDŐSZAK] cikkenkénti eladási adatait: cikkszám, megnevezés, eladott mennyiség, egységár (nettó, forint).

Számolj kóddal:
1. Cikkenkénti forgalmi érték (mennyiség × egységár), csökkenő sorrendben.
2. Halmozott részesedés a teljes forgalomból.
3. ABC-besorolás: A, amíg a halmozott részesedés 80% alatti, B 95%-ig, C a többi.
4. Összesítés: hány cikk van az egyes csoportokban, és a forgalom hány százalékát adják.

Add vissza táblázatként letölthető fájlban, és írd le a képleteket, amelyekkel ezt magam is meg tudom csinálni a táblázatkezelőben.
```

Haladó változat: egészítsd ki az ABC-elemzést XYZ-elemzéssel, amely azt mutatja meg, mennyire kiszámítható egy cikk kereslete (a havi eladások szórása az átlaghoz viszonyítva, vagyis a relatív szórás). Egy „AX” cikk nagy forgalmú és kiszámítható, ennél kis készlettel is lehet dolgozni. Egy „AZ” cikk nagy forgalmú, de erősen ingadozó keresletű, ennél nem érdemes a biztonsági készleten spórolni.

## 2. Biztonsági készlet és rendelési pont

Minden cikknél két szám a legfontosabb: mikor rendelj újra (rendelési pont), és mekkora tartalékot tarts a bizonytalanság ellen (biztonsági készlet). A szokásos, egyszerű képletek:

- **Biztonsági készlet** = z × a napi kereslet szórása × √(átfutási idő napokban)
- **Rendelési pont** = átlagos napi kereslet × átfutási idő napokban + biztonsági készlet

A z érték a kívánt kiszolgálási szinttől függ: 95 százalékhoz nagyjából 1,65, 98 százalékhoz 2,05, 99 százalékhoz 2,33. A képlet azt feltételezi, hogy a beszerzési átfutási idő állandó, és a napi kereslet nagyjából normális eloszlású. Ha a beszállító szállítási ideje is ingadozik, bonyolultabb képlet kell, ezt az AI-tól is kérheted.

```prompt
Feltöltöttem [CIKKEK] napi eladási adatait az elmúlt [HÓNAP] hónapra, és cikkenként a beszállítói átfutási időt napokban.

Számolj kóddal, cikkenként:
1. Átlagos napi kereslet és a napi kereslet szórása.
2. Biztonsági készlet 95%-os kiszolgálási szintre (z = 1,65): z × szórás × √átfutási idő.
3. Rendelési pont: átlagos napi kereslet × átfutási idő + biztonsági készlet.
4. Hasonlítsd össze a jelenlegi készlettel ([OSZLOP NEVE]), és jelöld, melyik cikket kell most rendelni.

Ha egy cikknél kevés az adat, vagy erősen szezonális a kereslete, jelezd, hogy ott a képlet félrevezető lehet.
```

Az utolsó mondat fontos: ha egy karácsonyi termék biztonsági készletét a decemberi eladásokból számolod, januárban rengeteg álló készleted lesz. Szezonális cikknél időszakonként külön számolj.

## 3. Mennyit rendelj? A gazdaságos rendelési tétel

A klasszikus gazdaságos rendelési tétel (EOQ) azt adja meg, mekkora rendelésnél a legkisebb a rendelési és a tárolási költség összege:

- **EOQ** = √(2 × éves kereslet × egy rendelés fix költsége ÷ egy egység éves tárolási költsége)

A gyakorlatban ezt a beszállító minimális rendelési mennyisége, a raklapméret és a mennyiségi kedvezmény módosítja. Kérd meg az AI-t, hogy ezeket is vegye figyelembe:

```prompt
Egy cikkre: éves kereslet [DARAB], egy rendelés fix költsége [FT] (adminisztráció, szállítás), egy darab éves tárolási költsége [FT], a beszállító minimum rendelése [DARAB], egy raklap [DARAB].

1. Számold ki az elméleti gazdaságos rendelési tételt.
2. Kerekítsd a ténylegesen rendelhető mennyiségre (minimum, raklap), és mutasd meg, mennyivel drágább ez az elméletinél.
3. A beszállító [DARAB] fölött [%] kedvezményt ad. Megéri-e? Számold ki az éves összköltséget mindkét esetben.
```

## 4. Álló készlet: mit kezdj vele?

Az álló készlet pénzt és helyet köt le. Egy egyszerű lekérdezésből kiderül, mely cikkekből nem fogyott semmi az elmúlt 90 vagy 180 napban, és mennyi a készletértékük. Ezekhez terv kell: akció, csomagajánlat, más értékesítési csatorna, visszaküldés a beszállítónak, vagy leírás. Az [álló készlet értékesítési terve](/promptok/allo-keszlet-ertekesitesi-terve/) prompt ehhez ad kész keretet.

## 5. Fuvarszámla-ellenőrzés

A fuvarozói számlákon gyakori a hiba: rossz súlykategória, kétszer kiszámlázott küldemény, indokolatlan pótdíj, a szerződésesnél magasabb díj. Kézzel ritkán nézi át valaki, pedig havonta komoly összeg lehet.

```prompt
Feltöltöttem két fájlt:
1. A fuvarozó [HÓNAP] havi számlarészletezőjét (küldeményazonosító, súly, zóna, díj, pótdíjak).
2. A saját feladási listánkat ugyanarra a hónapra (küldeményazonosító, mért súly, célország vagy irányítószám).

A szerződéses díjtábla: [DÍJTÁBLA VAGY FÁJL].

Számolj kóddal, és listázd:
- a kétszer kiszámlázott küldeményeket,
- ahol a számlázott súly több mint [%]-kal nagyobb a mértnél,
- ahol a díj eltér a díjtáblától,
- a pótdíjakat típusonként összesítve.

Készíts összesítést a vitatható összegről, és egy rövid, tárgyszerű reklamációs levelet a fuvarozónak a tételek listájával.
```

## 6. Késések és problémás küldemények: tájékoztasd a vevőt

A vevőt ritkán maga a késés veszíti el, sokkal inkább az, ha senki nem szól neki. A problémás küldemények kezelésének két része jól segíthető AI-jal:

- **Szűrés:** a fuvarozó csomagkövetési exportjából kiszűrni azokat a küldeményeket, amelyek a szokásosnál tovább állnak egy állapotban, vagy amelyeknél kézbesítési hiba történt.
- **Üzenetsablonok:** előre megírni a tipikus helyzetekre szóló üzeneteket (késés, sikertelen kézbesítés, sérült csomag, hibás cím), amelyekben csak a konkrétumokat kell kicserélni.

```prompt
Írj vevőknek szóló üzenetsablonokat a webshopunknak, tegező, nyugodt, segítőkész hangon, ezekre a helyzetekre: a csomag késik, a kézbesítés sikertelen volt, a csomag sérülten érkezett, a cím hiányos.

Mindegyiknél:
- az első mondat mondja meg, mi történt, mentegetőzés nélkül,
- legyen benne egy konkrét következő lépés és határidő,
- ha a vevőnek tennie kell valamit, az legyen egyértelmű,
- legfeljebb 80 szó.

A cserélendő részeket jelöld szögletes zárójelben.
```

Nehezebb, elmérgesedett esetekben a [nehéz ügyfélhelyzet kommunikációja](/promptok/nehez-ugyfelhelyzet-kommunikacioja/) prompt segít.

## 7. Útvonaltervezés: mire jó, mire nem?

Az AI-chatbotok néhány címre tudnak észszerű kiszállítási sorrendet javasolni, de a valódi túratervezéshez (időablakok, járműkapacitás, a sofőrök munkaideje, valós forgalom) erre szakosodott szoftver kell. Az AI-t itt ne magára a tervezésre használd, hanem arra, hogy összehasonlítsd az ilyen szoftvereket, megírd a követelménylistát, vagy elemezd a kiszállítási adatokat (átlagos kézbesítési idő körzetenként, a sikertelen kézbesítések aránya).

## 8. Ellenőrizd, mielőtt döntesz

- **Kódfuttatás vagy fejszámolás?** Ha a válaszban nincs ott, hogyan számolt, kérdezz rá. Fejben számolt eredményre ne alapozz rendelést.
- **Szúrópróba:** két-három cikknél számold újra kézzel vagy táblázatban. Ha ott stimmel, nagyobb eséllyel jó a többi is.
- **A képlet csak modell.** A biztonsági készlet és a rendelési pont képlete egyenletes, szezonalitás nélküli keresletet feltételez. Akcióknál, szezonális és új termékeknél a tapasztalatod fontosabb a képletnél.

## Mire figyelj?

- Táblázatot tölts fel, és kérd, hogy kóddal számoljon, a képletek megmutatásával.
- Szezonális és új cikkeknél az alapképlet félrevezet, ott időszakonként számolj.
- A fuvarszámlákat havonta ellenőrizd, mert a kis eltérések gyorsan összeadódnak.
- Vevői kommunikációnál a gyors, konkrét tájékoztatás többet ér a bocsánatkérésnél.
- Vevők személyes adatait ne másold be, az elemzéshez nincs rájuk szükség.
