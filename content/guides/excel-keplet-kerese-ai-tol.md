---
title: "Excel-képlet kérése AI-tól: így kapsz működő képletet"
seo_title: "Excel-képlet kérése AI-tól magyar Excelhez"
summary: "Miért ad az AI nem működő Excel-képletet, és hogyan kérd úgy, hogy elsőre jó legyen? Magyar függvénynevek, pontosvessző, példaadatok."
date: "2026-11-15"
updated: "2026-11-15"
minutes: 3
order: 10
related: [excel-keplet-magyar-excelre, excel-hibauzenet-megfejtese, kimutatas-pivot-terv]
---
Az Excel-képletek írása az egyik leghálásabb feladat egy AI-csevegőnek: pontosan le tudod írni, mit szeretnél, és azonnal kiderül, működik-e. Mégis sokan csalódnak, mert a kapott képletre az Excel hibát jelez. Az ok többnyire nem a logika, hanem három apróság, amely a magyar Excel sajátossága.

## Miért nem működik a kapott képlet?

**1. Angol függvénynév.** A modell alapból angol neveket ír: `VLOOKUP`, `SUMIF`, `IF`. A magyar nyelvű Excel ezeket nem ismeri fel, ott `FKERES`, `SZUMHA`, `HA` a nevük.

**2. Vessző a pontosvessző helyett.** Az angol Excel vesszővel választja el az argumentumokat, a magyar pontosvesszővel, mert nálunk a vessző a tizedesjel.

**3. A modell nem látja a táblázatodat.** Ha nem mondod meg, melyik oszlopban mi van, kitalálja, és a képlet rossz cellákra hivatkozik.

## Mit adj meg a kérésben?

Négy dolog elég ahhoz, hogy elsőre jó képletet kapj:

- **A program és a nyelve:** „magyar nyelvű Excel, Microsoft 365” vagy „Google Táblázatok”.
- **Az oszlopok:** melyik betű mit tartalmaz, egy-egy példaértékkel.
- **A cél:** mit szeretnél látni, és melyik cellában.
- **Egy kiszámolt példa:** „a 2. sorban 15 000-nek kell kijönnie”. Ez a legjobb ellenőrzés.

## Példa

Gyenge kérés:

> Írj képletet, ami összeadja az eladásokat.

Jó kérés:

> Magyar nyelvű Excelt használok. Az A oszlopban dátum van, a B-ben az üzletkötő neve, a C-ben a nettó összeg, az adatok a 2. sortól az 500. sorig tartanak. Az F2 cellába olyan képletet kérek, amely összeadja Kiss Anna márciusi eladásait. Magyar függvényneveket és pontosvesszőt használj, és magyarázd el röviden, melyik rész mit csinál.

A második kérésre olyan képletet kapsz, amelyet be tudsz másolni, és azt is érted, mit csinál.

## Néhány gyakori függvény magyarul

| Angol | Magyar |
|---|---|
| IF | HA |
| SUMIF, SUMIFS | SZUMHA, SZUMHATÖBB |
| COUNTIF | DARABTELI |
| VLOOKUP | FKERES |
| XLOOKUP | XKERES |
| IFERROR | HAHIBA |
| LEFT, RIGHT, LEN | BAL, JOBB, HOSSZ |

## Ha mégis hibát kapsz

Másold vissza a modellnek a pontos hibaüzenetet és a képletet, ahogy beírtad. A `#NÉV?` majdnem mindig azt jelenti, hogy angol függvénynév maradt benne; a `#HIÁNYZIK` azt, hogy a keresett érték nincs meg; az `#ÉRTÉK!` azt, hogy szöveggel próbál számolni.

## Három tanács

- **Kérj magyarázatot a képlethez.** Így legközelebb magad is át tudod írni.
- **Ellenőrizd egy kézzel kiszámolt sorral.** A logikai hiba csendes: a képlet működik, csak nem azt számolja, amit szeretnél.
- **Valódi adatot ne másolj be.** Az oszlopnevek és egy kitalált példasor elég; ügyfél- és béradatokra nincs szükség.
