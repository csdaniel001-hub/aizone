---
title: "Excel-képlet kérése AI-tól: így kapsz működő képletet"
seo_title: "Excel-képlet kérése AI-tól magyar Excelhez"
summary: "Miért ad az AI nem működő Excel-képletet, és hogyan kérd úgy, hogy elsőre jó legyen? Magyar függvénynevek, pontosvessző, példaadatok."
date: "2026-11-15"
updated: "2026-11-23"
minutes: 6
order: 10
related: [excel-keplet-magyar-excelre, excel-hibauzenet-megfejtese, kimutatas-pivot-terv]
---
Az Excel-képletek írása az egyik leghálásabb feladat egy AI-chatnek: pontosan le tudod írni, mit szeretnél, és azonnal kiderül, működik-e. Mégis sokan csalódnak, mert a kapott képletre az Excel hibát jelez. Az ok többnyire nem a logika, hanem három apróság, amelyek a magyar Excel sajátosságai.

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

Egy jó válasz valami ilyesmi:

```
=SZUMHATÖBB(C2:C500;B2:B500;"Kiss Anna";A2:A500;">="&DÁTUM(2026;3;1);A2:A500;"<"&DÁTUM(2026;4;1))
```

- `C2:C500`: ezeket az összegeket adja össze,
- `B2:B500;"Kiss Anna"`: csak azokat a sorokat, ahol a név Kiss Anna,
- a két dátumfeltétel: csak a március 1. és április 1. közötti napokat.

Ha a nevet nem akarod a képletbe írni, kérd meg, hogy egy cellából vegye (például `E2`), így a képletet másolni is tudod más üzletkötőkre.

## Második példa: keresés egy másik táblázatban

Gyakori feladat, hogy egy listához egy másik munkalapról kell adatot hozni, például a termékkódhoz az árat.

> Magyar nyelvű Excel, Microsoft 365. A Rendelések munkalapon az A oszlopban termékkód van (például TK-1042), a 2. sortól. Az Árlista munkalapon az A oszlopban ugyanilyen kódok, a C oszlopban a nettó ár. A Rendelések munkalap D2 cellájába olyan képletet kérek, ami kikeresi a kódhoz tartozó árat. Ha a kód nincs az árlistában, írja ki, hogy „nincs ár”. Magyar függvénynevek, pontosvessző.

A várható válasz:

```
=XKERES(A2;Árlista!A:A;Árlista!C:C;"nincs ár")
```

Az `XKERES` csak az újabb Excel-verziókban van meg. Ha régebbi Excelt használsz, és `#NÉV?` hibát kapsz, írd vissza a modellnek, és kérj `FKERES`-es változatot.

**Google Táblázatoknál** is írd oda a kérés elejére, hogy melyik programot használod. Ha a kapott képlet ott hibát ad, másold vissza a hibaüzenettel együtt, és kérd, hogy a Google Táblázatokhoz igazítsa.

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

Másold vissza a modellnek a pontos hibaüzenetet és a képletet, ahogy beírtad. A `#NÉV?` majdnem mindig azt jelenti, hogy angol függvénynév maradt benne, a `#HIÁNYZIK` azt, hogy a keresett érték nincs meg, az `#ÉRTÉK!` azt, hogy szöveggel próbál számolni.

## Három tanács

- **Kérj magyarázatot a képlethez.** Így legközelebb magad is át tudod írni.
- **Ellenőrizd egy kézzel kiszámolt sorral.** A logikai hiba csendes: a képlet működik, csak nem azt számolja, amit szeretnél.
- **Valódi adatot ne másolj be.** Az oszlopnevek és egy kitalált példasor elég; ügyfél- és béradatokra nincs szükség.
