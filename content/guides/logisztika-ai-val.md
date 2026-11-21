---
title: "Logisztika AI-jal: készlet, rendelési pont, szállítás és kivételek"
seo_title: "Logisztika AI-jal: készlet és szállítás"
summary: "ABC-elemzés, biztonsági készlet, rendelési pont, fuvarszámla-ellenőrzés és késések kezelése AI-jal, táblázattal és képletekkel, kezdőtől haladóig."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 39
toc: true
related: [tablazat-elso-elemzese, excel-keplet-magyar-excelre, allo-keszlet-ertekesitesi-terve, nehez-ugyfelhelyzet-kommunikacioja]
---
A logisztika tele van olyan döntéssel, amelyhez megvan az adat, csak nincs idő kielemezni: mennyit rendeljünk, mikor, melyik cikkre figyeljünk jobban, melyik fuvarozó számláz rosszul. Az AI itt nem a raktárirányítási rendszert váltja ki, hanem egy gyors elemzőtársat ad, aki egy exportált táblázatból percek alatt megmutatja, hol a baj.

Ez az útmutató egy kis- vagy közepes webshop, nagykereskedés vagy raktár tipikus feladatain megy végig. A képletek bármilyen táblázatkezelőben működnek, a számolást pedig rá is bízhatod az AI-ra, ha kódot futtatva számol.

## Mielőtt elkezded: hogyan adj adatot az AI-nak?

- **Táblázatot tölts fel, ne másolj be szöveget.** A nagy csevegők (ChatGPT, Claude, Gemini) képesek feltöltött Excel- vagy CSV-fájlt kódfuttatással elemezni. Ez sokkal megbízhatóbb, mint ha fejben számolna.
- **Kérd, hogy számoljon, ne becsüljön.** Írd bele: „számolj kóddal, és mutasd meg a képletet”. Így ellenőrizni tudod.
- **Személyes adatot vegyél ki.** Vevők neve, címe, telefonszáma egy készletelemzéshez nem kell.
- **Egy mondatban írd le az oszlopokat.** Mit jelent a „menny.”, milyen mértékegységben, melyik időszakra.

## 1. ABC-elemzés: mire figyelj jobban?

Nem minden cikk egyformán fontos. Az ABC-elemzés érték szerint sorolja a cikkeket három csoportba: az A csoport a kevés, de nagy forgalmú tétel, a C a sok, de kis jelentőségű. A szokásos arány nagyjából 80, 15 és 5 százalék a forgalomból, de ez csak ökölszabály.

```prompt
Feltöltöttem a(z) [IDŐSZAK] cikkenkénti eladási adatait: cikkszám, megnevezés, eladott mennyiség, egységár (nettó, forint).

Számolj kóddal:
1. Cikkenkénti forgalmi érték (mennyiség × egységár), csökkenő sorrendben.
2. Halmozott részesedés a teljes forgalomból.
3. ABC-besorolás: A, amíg a halmozott részesedés 80% alatti, B 95%-ig, C a többi.
4. Összesítés: hány cikk van az egyes csoportokban, és a forgalom hány százalékát adják.

Add vissza táblázatként letölthető fájlban, és írd le a képleteket, amelyekkel ezt magam is meg tudom csinálni a táblázatkezelőben.
```

Haladó változat: kombináld az ABC-t az XYZ-elemzéssel, ami azt nézi, mennyire kiszámítható egy cikk kereslete (a havi eladások szórása az átlaghoz képest). Egy „AX” cikk nagy forgalmú és kiszámítható, ott szűk készlettel is lehet dolgozni. Egy „AZ” cikk nagy forgalmú, de szeszélyes, ott a biztonsági készleten nem érdemes spórolni.

## 2. Biztonsági készlet és rendelési pont

A két legfontosabb szám minden cikknél: mikor rendelj újra (rendelési pont), és mennyi tartalékot tarts a bizonytalanság ellen (biztonsági készlet). A szokásos, egyszerű képletek:

- **Biztonsági készlet** = z × a napi kereslet szórása × √(átfutási idő napokban)
- **Rendelési pont** = átlagos napi kereslet × átfutási idő napokban + biztonsági készlet

A z érték a kívánt kiszolgálási szinttől függ: 95 százalékhoz nagyjából 1,65, 98 százalékhoz 2,05, 99 százalékhoz 2,33. Ez a képlet feltételezi, hogy az átfutási idő állandó. Ha a beszállító ingadozik, bonyolultabb képlet kell, és ezt az AI-tól is kérheted.

```prompt
Feltöltöttem [CIKKEK] napi eladási adatait az elmúlt [HÓNAP] hónapra, és cikkenként a beszállítói átfutási időt napokban.

Számolj kóddal, cikkenként:
1. Átlagos napi kereslet és a napi kereslet szórása.
2. Biztonsági készlet 95%-os kiszolgálási szintre (z = 1,65): z × szórás × √átfutási idő.
3. Rendelési pont: átlagos napi kereslet × átfutási idő + biztonsági készlet.
4. Hasonlítsd össze a jelenlegi készlettel ([OSZLOP NEVE]), és jelöld, melyik cikket kell most rendelni.

Ha egy cikknél kevés az adat vagy erős a szezonalitás, jelezd, hogy ott a képlet félrevezető lehet.
```

Az utolsó mondat fontos: egy karácsonyi termék decemberi eladásaiból számolt biztonsági készlet januárban rengeteg álló készletet jelent. Szezonális cikknél időszakonként külön számolj.

## 3. Mennyit rendelj? A gazdaságos rendelési tétel

A klasszikus gazdaságos rendelési tétel (EOQ) azt adja meg, mekkora rendelésnél a legkisebb a rendelési és a tárolási költség összege:

- **EOQ** = √(2 × éves kereslet × egy rendelés fix költsége ÷ egy egység éves tárolási költsége)

A valóságban a beszállítói minimum, a raklapméret és a mennyiségi kedvezmény felülírja. Kérd az AI-t, hogy ezeket is vegye figyelembe:

```prompt
Egy cikkre: éves kereslet [DARAB], egy rendelés fix költsége [FT] (adminisztráció, szállítás), egy darab éves tárolási költsége [FT], a beszállító minimum rendelése [DARAB], egy raklap [DARAB].

1. Számold ki az elméleti gazdaságos rendelési tételt.
2. Kerekítsd a gyakorlatban rendelhető mennyiségre (minimum, raklap), és mutasd meg, mennyivel drágább ez az elméletinél.
3. A beszállító [DARAB] fölött [%] kedvezményt ad. Megéri-e? Számold ki az éves összköltséget mindkét esetben.
```

## 4. Álló készlet: mit kezdj vele?

Az álló készlet pénzt és helyet köt le. Egy egyszerű lekérdezés megmutatja: mely cikkekből nem fogyott semmi az elmúlt 90 vagy 180 napban, és mennyi a készletértékük. Ezekre aztán stratégia kell: akció, csomagajánlat, más csatorna, visszaküldés a beszállítónak, vagy leírás. Az [álló készlet értékesítési terve](/promptok/allo-keszlet-ertekesitesi-terve/) prompt ehhez ad kész keretet.

## 5. Fuvarszámla-ellenőrzés

A fuvarozói számlákon gyakori a hiba: rossz súlysáv, duplán számlázott küldemény, jogtalan pótdíj, a szerződöttnél magasabb díj. Kézzel ritkán nézi meg valaki, pedig havonta komoly összeg lehet.

```prompt
Feltöltöttem két fájlt:
1. A fuvarozó [HÓNAP] havi számlarészletezőjét (küldeményazonosító, súly, zóna, díj, pótdíjak).
2. A saját feladási listánkat ugyanarra a hónapra (küldeményazonosító, mért súly, célország vagy irányítószám).

A szerződéses díjtábla: [DÍJTÁBLA VAGY FÁJL].

Számolj kóddal, és listázd:
- a duplán számlázott küldeményeket,
- ahol a számlázott súly több mint [%]-kal nagyobb a mértnél,
- ahol a díj eltér a díjtáblától,
- a pótdíjakat típusonként összesítve.

Készíts összesítést a vitatható összegről, és egy rövid, tárgyszerű reklamációs levelet a fuvarozónak a tételek listájával.
```

## 6. Késések és kivételek: kommunikáció a vevővel

A késés önmagában ritkán veszíti el a vevőt, a hallgatás annál inkább. A kivételkezelés két része jól automatizálható AI-jal:

- **Szűrés:** a fuvarozói követési exportból kiszűrni azokat a küldeményeket, amelyek a szokásos időn túl állnak egy státuszban, vagy amelyeknél kézbesítési hiba történt.
- **Üzenetsablonok:** előre megírni a tipikus helyzetekre szóló üzeneteket (késés, sikertelen kézbesítés, sérült csomag, címhiba), amelyekben csak a konkrétumokat kell cserélni.

```prompt
Írj vevőknek szóló üzenetsablonokat webshopunk számára, tegező, nyugodt, segítőkész hangon, ezekre a helyzetekre: a csomag késik, a kézbesítés sikertelen volt, a csomag sérülten érkezett, a cím hiányos.

Mindegyiknél:
- az első mondat mondja meg, mi történt, mentegetőzés nélkül,
- legyen benne egy konkrét következő lépés és határidő,
- ha a vevőnek tennie kell valamit, az legyen egyértelmű,
- legfeljebb 80 szó.

A cserélendő részeket jelöld szögletes zárójelben.
```

Nehezebb, eszkalálódott esetekre a [nehéz ügyfélhelyzet kommunikációja](/promptok/nehez-ugyfelhelyzet-kommunikacioja/) prompt segít.

## 7. Útvonaltervezés: mire jó, mire nem?

A csevegő AI-k egyszerűbb kiszállítási sorrendet tudnak javasolni néhány címre, de egy valódi túratervezéshez (időablakok, járműkapacitás, sofőrök munkaideje, valós forgalom) erre szakosodott szoftver kell. Az AI-t itt arra használd, hogy összehasonlítsd az ilyen szoftvereket, megírd a követelménylistát, vagy elemezd a kiszállítási adatokat (átlagos kézbesítési idő zónánként, sikertelen kézbesítések aránya), ne magára a tervezésre.

## 8. Ellenőrizd, mielőtt döntesz

- **Kódfuttatás vagy fejszámolás?** Ha a válaszban nincs ott, hogyan számolt, kérdezz rá. Fejben számolt eredményre ne alapozz rendelést.
- **Mintavételes ellenőrzés:** két-három cikknél számold újra kézzel vagy táblázatban. Ha ott stimmel, a többinél is valószínűbb.
- **A képlet csak modell.** A biztonsági készlet és a rendelési pont képlete egyenletes, szezon nélküli keresletet feltételez. Akciók, szezon és új termékek esetén a tapasztalatod felülírja.

## Mire figyelj?

- Táblázatot tölts fel, és kérd, hogy kóddal számoljon, a képletek megmutatásával.
- Szezonális és új cikkeknél a standard képlet félrevezet, ott időszakonként számolj.
- A fuvarszámlákat havonta ellenőrizd, mert a kis eltérések gyorsan összeadódnak.
- Vevői kommunikációnál a gyors, konkrét tájékoztatás többet ér a bocsánatkérésnél.
- Vevők személyes adatait ne másold be, az elemzéshez nincs rájuk szükség.
