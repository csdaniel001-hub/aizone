---
title: "Saját promptkönyvtár: ne írd újra ugyanazt minden héten"
seo_title: "Saját promptkönyvtár építése: sablonok AI-hoz"
summary: "Ha minden héten ugyanazt a heti jelentést vagy e-mailt kéred az AI-tól, építs belőle sablont. Így gyűjtsd, nevezd el és javítsd a saját promptjaidat."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 5
order: 48
related: [heti-statuszjelentes, sajat-szoveg-javitasa, kenyes-email-megirasa]
---
Aki rendszeresen használ AI-t, hamar észreveszi, hogy ugyanazokat a feladatokat kéri újra és újra: heti jelentés, ügyfélválasz, szövegjavítás, összefoglaló. Minden alkalommal újra begépelni a hátteret fárasztó, ezért a legtöbben rövidebbre fogják, és a válasz is gyengébb lesz.

A megoldás egy saját promptkönyvtár: azok a promptok, amelyek egyszer jól működtek, sablonként elmentve. Ez az útmutató megmutatja, hogyan építsd fel úgy, hogy tényleg használd is.

## 1. Mentsd el, ami egyszer jól működött

Ne előre próbálj sablonokat írni. Akkor ments el egy promptot, amikor egy beszélgetés végén elégedett vagy az eredménnyel. Ilyenkor a legjobb, ha megkéred a modellt, hogy foglalja össze, mit kellett volna rögtön az elején megírnod.

```prompt
Ez a beszélgetés végül jó eredményt adott. Írd meg azt az egyetlen promptot, amivel legközelebb rögtön az első válaszra ezt kapnám.
A változó részeket (amik minden alkalommal mások) tedd szögletes zárójelbe, nagybetűvel, például [ÜGYFÉL NEVE].
A végére írd oda, milyen formában várom a választ.
```

Ez a lépés sokat ér, mert a beszélgetés közbeni javítások (rövidebben, más hangnemben, táblázatban) egyetlen pontos promptba kerülnek.

## 2. Jelöld a változó részeket

Egy jó sablonban jól látszik, mi állandó és mi változik. A szögletes zárójeles, nagybetűs mezők ezt egyszerűen megoldják. Egy heti jelentés sablonja például így nézhet ki:

```prompt
Írj heti státuszjelentést a vezetőmnek a jegyzeteim alapján.

A hét jegyzetei: [JEGYZETEK]
A projekt neve: [PROJEKT]

Formátum:
- Három pont: mi készült el, mi van folyamatban, hol akadtunk el.
- Ha valamiben döntést kérek, azt külön, a végén.
- Legfeljebb 150 szó, felsorolással.
- Csak azt írd le, ami a jegyzetekben szerepel.
```

Az állandó rész a formátum és a szabályok. Ezeket egyszer kell jól megírni, és utána minden héten csak a jegyzeteket cseréled.

## 3. Nevezd el és csoportosítsd

Egy könyvtár akkor használható, ha gyorsan megtalálod benne, amit keresel. Néhány egyszerű szabály:

- **Beszédes név:** „Heti jelentés a vezetőnek”, ne „prompt 3”.
- **Csoportok feladat szerint:** levelezés, jelentések, szövegjavítás, tanulás, otthon.
- **Egy rövid megjegyzés:** mikor használod, és melyik AI-jal működött jól.

Nem kell külön program hozzá. Egy jegyzetalkalmazás, egy szöveges dokumentum vagy egy táblázat is elég. A lényeg, hogy egy helyen legyen, és gyorsan ki tudd másolni belőle.

## 4. Tedd állandóvá, amit mindig megadsz

Ha vannak dolgok, amelyeket minden promptba beírsz (például hogy tegezve, magyarul, rövid mondatokban írjon), azokat nem kell minden sablonban megismételni. A legtöbb csevegőben van lehetőség állandó utasításokra, vagy arra, hogy egy projekthez vagy egy saját asszisztenshez rögzített utasításokat adj meg. A ChatGPT-ben ilyenek a projektek és az egyéni GPT-k, a Claude-ban a projektek, a Geminiben a Gemek.

Ide azt tedd, ami minden feladatra igaz: a hangnemet, a nyelvet, a formai elvárásokat. A feladatonként változó részek maradjanak a sablonokban.

## 5. Javítsd, amikor nem működik

Egy sablon nem kész egyszer s mindenkorra. Ha egyszer gyengébb választ ad, ne csak a beszélgetésben javíts, hanem a sablonban is. Írd hozzá azt a szabályt, ami hiányzott (például „ne kezdd azzal, hogy »ez a hét is sikeres volt«”).

Egy egyszerű szokás: a sablon alá írd oda a dátumot, amikor utoljára módosítottad, és egy mondatot arról, mit változtattál. Így látod, hogyan fejlődik.

## Mire figyelj?

- **Személyes adat ne kerüljön a sablonba.** A sablonban csak mezők legyenek, a valódi neveket és adatokat minden alkalommal te írod be, és csak annyit, amennyi szükséges.
- **A céges sablonoknál nézd meg a szabályokat.** Ha a munkahelyed meghatározza, milyen AI-t és milyen adatokkal használhatsz, a sablonokat is ehhez igazítsd.
- **Ne legyen túl hosszú.** Ha egy sablon egy oldal, nehéz átlátni, és a modell is kihagyhat belőle részeket. Bontsd két lépésre.
- **Nem minden AI ugyanúgy válaszol.** Egy sablon, ami az egyiknél jól működik, a másiknál finomításra szorulhat.

## Kezdd öttel

Nem kell rögtön ötven sablon. Gondold végig, mi az az öt feladat, amit a legtöbbször kérsz az AI-tól, és a következő két hétben mindegyikből ments el egy jól működő promptot. Ez az öt sablon több időt spórol meg, mint bármilyen új funkció. Ha ötleted kell, az oldal promptgyűjteményében minden prompt mezőkkel, sablonként van megírva.
