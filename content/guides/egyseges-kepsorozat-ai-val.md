---
title: "Egységes képsorozat AI-jal: ugyanaz a termék, szereplő és stílus minden képen"
seo_title: "Egységes AI képsorozat: konzisztens stílus és szereplő"
summary: "Egy kép könnyű, tíz egyforma stílusú már nehéz. Stíluslap, referenciakép, karakterlap és közös utómunka: így lesz a kampány, a webshop vagy a közösségi oldal képanyaga egységes."
date: "2026-11-16"
updated: "2026-11-16"
minutes: 5
order: 4.3
related: [karakterlap-tobb-nezetbol, ikonkeszlet-egyseges-stilusban, termekfoto-webshopba, kozossegi-poszt-hatterkep]
---
Egyetlen szép AI-képet ma bárki tud készíteni. Egy márkához viszont nem egy kép kell, hanem sorozat: tíz termékkép ugyanazzal a háttérrel, egy hónapnyi poszt ugyanazzal a hangulattal, egy mesekönyv, amelyben a főszereplő minden oldalon ugyanúgy néz ki. Itt bukik el a legtöbb próbálkozás, mert a képgenerátor minden alkalommal újra dob.

Ez az útmutató azt mutatja be, hogyan teheted kiszámíthatóvá az eredményt.

## Miért nehéz?

A képgenerálók minden kérésnél véletlenszerű kiindulópontból dolgoznak. Ugyanaz a prompt kétszer lefuttatva két különböző képet ad. Ez egy képnél előny (több változatból választhatsz), egy sorozatnál viszont ellenség. A cél ezért az, hogy minél kevesebb dolgot hagyj a véletlenre.

## 1. Stíluslap: a fix blokk

Írj egy rövid, állandó szövegrészt, amely minden képre ugyanaz, és amelyet minden promptba szóról szóra bemásolsz. Ez a sorozat „stíluslapja”:

> Stílus: valósághű termékfotó. Háttér: világos homokszínű, egyszínű fal, alatta azonos színű felület, lágy átmenettel. Fény: balról nagy, lágy, szórt fény, jobbról halvány derítés, a tárgy alatt puha árnyék. Kamera: szemmagasságból enyhén felülről, 70 mm, a háttér enyhén életlen. Színek: homok, törtfehér, egy mélyzöld kiegészítő elem. Felirat, logó, vízjel nélkül.

A prompt többi része változik (a termék, a kiegészítő tárgy), a stíluslap soha. Ha a stíluslapon egy szót is átírsz, a sorozat elcsúszik. Ha mégis javítani kell rajta, az összes képet újra kell gyártani vele.

## 2. Referenciakép: a legerősebb eszköz

A szöveges leírás sosem lesz olyan pontos, mint egy kép. Ezért a sorozat **első jól sikerült képe** legyen a referencia a többihez:

- **Csevegőbe épített generátornál** (ChatGPT, Gemini) töltsd fel az első képet, és kérd: „Pontosan ebben a stílusban, ugyanezzel a háttérrel és fénnyel készíts egy képet erről a termékről.” Egyes eszközökben a referenciaképet el is mentheted névvel, így nem kell minden alkalommal újra feltölteni.
- **Midjourney-nél** és más hasonló eszközöknél külön stílusreferencia funkció van: a megadott kép stílusát veszi át, a tartalmát nem. Nézd meg az aktuális súgóban, hogyan kell megadni.
- **Szerkesztőprogramokban** (Firefly, Photoshop) a stílusreferencia mellett a legbiztosabb, ha egy kész alapképen csak a terméket cseréled.

Fontos: a referencia akkor működik jól, ha a stíluslap szövege is ott van mellette. A kettő együtt adja a legegyenletesebb eredményt.

## 3. Termék: mindig ugyanabból a fotóból

Ha a sorozatban valódi termék szerepel, minden képhez ugyanazt a valódi termékfotót használd. Kérd kifejezetten:

> A csatolt képen látható termék formája, színe, címkéje és minden részlete maradjon pontosan ugyanaz. Csak a környezet változzon.

Ezután mindig ellenőrizd a terméket a kész képen. A modell néha „megszépíti” a címkét, kerekebbre veszi a formát vagy elcsúsztatja a színt. Ha ez állandóan előfordul, biztosabb út, ha csak a hátteret generáltatod, és a terméket szerkesztőprogramban illeszted rá. Így a termék pixelre ugyanaz marad.

## 4. Szereplő: karakterlap több nézetből

Visszatérő szereplőnél (kabalafigura, mesekönyv főhőse, egy kitalált „márkaarc”) készíts először egy karakterlapot: ugyanaz a figura szemből, oldalról, hátulról, egy képen. Ez lesz a referencia minden további jelenethez.

- A [karakterlap több nézetből](/promptok/karakterlap-tobb-nezetbol/) prompt pont ehhez készült.
- A [karakterépítővel](/karakter-epito/) kattintással állíthatod össze a szereplő részletes leírását. Ezt a leírást minden jelenetbe szóról szóra másold be, a karakterlap mellé.
- Írd le a megkülönböztető jegyeket konkrétan: „rövid, vörös, hullámos haj, bal szemöldökében apró heg, mustársárga kötött pulóver”. A „csinos nő barna hajjal” leírásból minden képen más ember lesz.

Egy figyelmeztetés: valós személyről (magadról vagy másról) ne készíts karakterlapot más fotójából. Saját magadról is csak a saját képedből dolgozz.

## 5. Sorozatterv: előre, táblázatban

Mielőtt egyetlen képet generálnál, írd le a teljes sorozatot. Ez profi munkánál alapkövetelmény, de egy havi közösségimédia-csomagnál is rengeteg időt spórol:

| # | Csatorna | Formátum | Jelenet | Szöveghely |
|---|---|---|---|---|
| 1 | Instagram | 4:5 | a termék a posztamensen, mellette eukaliptusz | felül |
| 2 | Instagram | 4:5 | a termék kézben, csak a kéz látszik | jobb oldalt |
| 3 | Story | 9:16 | a termék felülről, flat lay | felül és alul |
| 4 | Weboldal | 16:9 | a termék a polcon, a háttérben életlen fürdőszoba | bal oldalt |

Így látod előre, hány formátum kell, és mely jelenetek lógnának ki a sorból.

## 6. Utómunka: az egységesítés utolsó lépése

Még a legjobb referenciával is lesz különbség a képek között: egy árnyalattal melegebb fény, egy kicsit telítettebb szín. Ezt utómunkában érdemes kiegyenlíteni:

- **Közös színbeállítás.** Lightroomban, Canvában vagy más szerkesztőben mentsd el az első kép színkorrekcióját beállításként, és alkalmazd az összesre.
- **Azonos vágás és elhelyezés.** A termék mindig ugyanakkora legyen a képen, ugyanott.
- **Azonos szövegsablon.** A feliratok betűtípusa, mérete és helye legyen állandó.

A [színpaletta-generátorral](/szinpaletta/) rögzítheted a sorozat színeit, a [háttér- és mintagenerátorral](/hatter-generator/) pedig egységes, márkaszínű hátteret vagy textúrát készíthetsz, amelyre a kivágott termékek kerülnek.

## Gyakori hibák

- **Minden képnél kicsit átírod a stílusleírást.** Apránként elcsúszik a sorozat. A stíluslap szent.
- **Túl sokat bízol a modellre.** „Ugyanolyan stílusban” kérni referencia nélkül szinte soha nem működik.
- **Nem mented a promptot.** Három hét múlva kell még két kép, és nem tudod, mivel készült az első tíz.
- **Más eszközzel folytatod.** Két különböző generátor ugyanarra a leírásra eltérő képet ad. Egy sorozaton belül maradj egy eszköznél.

## Röviden

Az egységes sorozat négy dolgon múlik: fix stíluslap, referenciakép, mindig ugyanaz a valódi termékfotó vagy karakterlap, és közös utómunka. Tervezd meg előre táblázatban, és mentsd el minden kép promptját. A teljes munkafolyamatról a [profi képgenerálásról szóló útmutatóban](/utmutatok/profi-kepgeneralas-munkafolyamat/) olvashatsz.
