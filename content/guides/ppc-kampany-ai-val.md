---
title: "PPC-kampány AI-jal: kulcsszavak, hirdetések, keresési kifejezések, landing"
seo_title: "PPC AI-jal: keresőhirdetés profiknak"
summary: "Kulcsszó-struktúra, válaszkész hirdetésszövegek, kizáró kulcsszavak a keresési kifejezésekből, landing-ellenőrzés és riport AI-jal, PPC-szakembereknek."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 42
toc: true
related: [hirdetesszoveg-harom-szogbol, landing-oldal-szovegvazlat, ab-teszt-terve-es-kiertekelese, cim-es-lead-valtozatok]
---
A kattintásalapú hirdetések (PPC) kezelése nagyrészt adatfeldolgozás: kulcsszólisták, keresésikifejezés-jelentések, hirdetésváltozatok, riportok. A hirdetési platformok maguk is egyre több automatizmust és beépített AI-t kínálnak, de a stratégiai döntések, a minőségellenőrzés és a fiókstruktúra még mindig a szakember dolga. Az általános AI-csevegők ebben gyors, fáradhatatlan elemzőtársak.

Ez az útmutató keresőhirdetésekre (Google Ads, Microsoft Advertising) épül, de a legtöbb lépés közösségi hirdetésekre is átvihető. A platformok felülete és szabályai gyakran változnak, ezért konkrét beállításoknál mindig a platform saját súgóját nézd.

## 1. Kulcsszókutatás: szándék szerint, nem szólista szerint

A kulcsszólista önmagában keveset ér. Az számít, mit akar az, aki a keresést beírja: tájékozódik, összehasonlít, vagy vásárolni akar. Az AI jól csoportosít szándék szerint, de a keresési mennyiségeket és költségeket ne tőle kérd. Azokat a platform kulcsszótervezőjéből exportáld, és add oda neki.

```prompt
Feltöltöttem a kulcsszótervező exportját a(z) [TERMÉK VAGY SZOLGÁLTATÁS] témában: kulcsszó, havi keresésszám, verseny, javasolt ajánlat.

1. Csoportosítsd a kulcsszavakat keresési szándék szerint: tájékozódó, összehasonlító, vásárlási szándékú, márkás (saját és versenytárs), irreleváns.
2. A vásárlási és összehasonlító szándékú kulcsszavakból alakíts szorosan összetartozó témacsoportokat, amelyek egy-egy hirdetéscsoport alapjai lehetnek. Egy csoportba csak olyan kulcsszó kerüljön, amelyre ugyanaz a hirdetés és ugyanaz a céloldal jó válasz.
3. Az irrelevánsakból készíts kezdő kizárókulcsszó-listát.
4. Jelöld azokat a kulcsszavakat, amelyeknél bizonytalan a szándék, és amelyeket érdemes lenne előbb kis költséggel tesztelni.

A keresésszámokat csak a fájlból vedd, ne becsülj.
```

Magyar nyelvű kampánynál külön figyelj a toldalékokra és az ékezetekre: a keresők ugyan sokat kezelnek automatikusan, de az ékezet nélküli és a ragozott változatok viselkedését érdemes a keresésikifejezés-jelentésben ellenőrizni.

## 2. Fiókstruktúra: ahol a legtöbb pénz elfolyik

A rossz struktúra drága: ha egy kampányban keveredik a márkás és az általános forgalom, vagy egy hirdetéscsoport túl sok, különböző szándékú kulcsszót fed le, a költségkeret és az optimalizálás is rossz irányba megy. Írd le a jelenlegi struktúrát (kampányok, hirdetéscsoportok, költségkeret, célok), és kérj kritikát:

```prompt
Itt a jelenlegi keresőhirdetési fiókunk struktúrája: [KAMPÁNYOK, HIRDETÉSCSOPORTOK, KÖLTSÉGKERET, AJÁNLATTÉTELI STRATÉGIA, CÉLOK].
Üzleti cél: [PÉLDÁUL ÉRDEKLŐDŐK GYŰJTÉSE, CÉL-EGYSÉGKÖLTSÉG].

1. Hol keveredik a márkás és nem márkás forgalom, vagy a különböző szándékú keresések?
2. Melyik kampány költségkerete korlátoz egy jól teljesítő területet?
3. Javasolj átalakított struktúrát, és írd le, mi indokolja az egyes változtatásokat.
4. Mi az, amit átalakítás előtt érdemes megmérni, hogy lássuk, javult-e?

Ne javasolj olyan beállítást, amelyről nem vagy biztos, hogy az adott platformon létezik. Ha bizonytalan vagy, írd, hogy ellenőrizni kell a platform súgójában.
```

## 3. Hirdetésszövegek: sok, de kombinálható elem

A keresőhirdetések ma jellemzően több címből és leírásból álló, a rendszer által kombinált (válaszkész) formátumban futnak. Ehhez sok, egymástól eltérő, de bármilyen sorrendben értelmes elem kell. Ez az AI-nak jó feladat, ha szigorú szabályokat adsz:

```prompt
Írj válaszkész keresőhirdetéshez elemeket a(z) [HIRDETÉSCSOPORT TÉMÁJA] hirdetéscsoporthoz. Céloldal: [MIT TALÁL OTT A FELHASZNÁLÓ].

- 15 cím, mindegyik legfeljebb 30 karakter, szóközzel együtt.
- 4 leírás, mindegyik legfeljebb 90 karakter.
- Minden elem önállóan is értelmes legyen, és bármelyik másikkal kombinálva is.
- Legalább 3 cím tartalmazza a fő kulcsszót vagy közeli változatát.
- Legyen cím az előnyre, a bizonyítékra ([VALÓS BIZONYÍTÉKOK]), az ajánlatra és a cselekvésre ösztönzésre is.
- Ne ígérj olyat, ami a céloldalon nincs. Ne használj felkiáltójelet a címekben, és ne írj csupa nagybetűs szót.

A végén számold meg kóddal minden elem karakterszámát, és jelöld, ha valamelyik túllépi a korlátot.
```

Az utolsó sor fontos: az AI gyakran rosszul számolja a karaktereket, különösen ékezetes szövegnél. A kódos ellenőrzés kiszűri ezt. Az ékezetek a karakterkorlátba ugyanúgy beleszámítanak. A különböző szögek kipróbálásához a [hirdetésszöveg három szögből](/promptok/hirdetesszoveg-harom-szogbol/) prompt is jó.

## 4. Keresésikifejezés-jelentés: a heti aranybánya

A keresésikifejezés-jelentés megmutatja, milyen tényleges keresésekre jelent meg a hirdetésed. Itt derül ki, hogy a „tanfolyam” kulcsszóra a „tanfolyam ingyen” és a „tanfolyam állás” keresések is pénzt visznek. Hetente érdemes átnézni, és az AI ebben órákat spórol:

```prompt
Feltöltöttem az elmúlt [IDŐSZAK] keresésikifejezés-jelentését: keresési kifejezés, kattintás, költség, konverzió, a hozzá tartozó kulcsszó és hirdetéscsoport.

Számolj kóddal, és készíts három listát:
1. Kizárásra javasolt kifejezések: költöttünk rájuk, nincs konverzió, és a szándékuk láthatóan nem illik hozzánk (ingyen, állás, használt, házi, másik termék). Csoportosítsd őket, és javasolj kizáró kulcsszót, figyelve, hogy ne zárjunk ki jó forgalmat.
2. Új kulcsszónak javasolt kifejezések: konvertáltak, de még nincsenek kulcsszóként a fiókban.
3. Rossz hirdetéscsoportba került kifejezések, amelyekre egy másik hirdetéscsoport hirdetése és céloldala jobb válasz lenne.

Minden javaslat mellett szerepeljen a költség és a konverzió. A kevés kattintású kifejezéseknél jelezd, hogy az adat még kevés a döntéshez.
```

A kizáró kulcsszavaknál légy óvatos: egy túl tág kizárás (például az „ár” szó kizárása) jó forgalmat is elvághat. A javasolt listát mindig te hagyd jóvá.

## 5. Céloldal: a hirdetés ígéretének folytatása

A legjobb hirdetés is pénzkidobás, ha a céloldal nem azt adja, amit ígért. Másold be a céloldal szövegét (vagy tölts fel képernyőképet), és a hirdetést, majd kérj ellenőrzést:

```prompt
Itt a hirdetés: [CÍMEK ÉS LEÍRÁSOK]. Itt a céloldal szövege: [SZÖVEG], és egy képernyőkép a mobilnézet első képernyőjéről.

1. Az első képernyőn látszik-e az, amit a hirdetés ígért, ugyanazokkal a szavakkal?
2. Egyértelmű-e az első képernyőn, mit kell tenni (egy fő cselekvésre ösztönzés)?
3. Milyen kérdés vagy kétely maradhat a látogatóban, amire az oldal nem válaszol?
4. Mi zavarhatja el a fő céltól (felesleges link, túl hosszú űrlap, lassan betöltő elem)?
5. Három konkrét változtatás, sorrendben, és mindegyikhez egy tesztelhető hipotézis.
```

A céloldal-szöveg újraírásához a [landing oldal szövegvázlata](/promptok/landing-oldal-szovegvazlat/) prompt ad szerkezetet.

## 6. Riport, amit a megrendelő is megért

Az ügyfél vagy a vezetés nem kattintási arányokra kíváncsi, hanem arra, mit kapott a pénzéért, és mi a következő lépés. Az exportált adatokból az AI gyorsan megírja a havi összefoglaló vázlatát:

```prompt
Itt a havi teljesítményadat kampányonként, az előző hónappal és a tavalyi azonos hónappal együtt: [TÁBLÁZAT]. Az ügyfél fő célja: [CÉL].

Írj egyoldalas, vezetőknek szóló összefoglalót:
1. Három mondat a lényegről: elértük-e a célt, és mi volt a legnagyobb változás.
2. Mi okozta a változást? Csak olyan okot írj, amit az adat vagy az általam megadott események alátámasztanak: [ESEMÉNYEK, PÉLDÁUL AKCIÓ, ÁRVÁLTOZÁS, ÚJ KAMPÁNY].
3. A következő hónap három teendője, mindegyikhez a várt hatással.

Ne nevezz meg okot, amelyre nincs bizonyíték. Ha a változás lehet szezonális vagy véletlen, írd le.
```

## 7. Ahol az AI tévedhet

- **Platformbeállítások:** a hirdetési felületek gyakran változnak, és az AI régebbi állapotot ismerhet, vagy nem létező beállítást írhat le. Minden konkrét beállítást ellenőrizz a platform súgójában.
- **Számok:** keresésszámot, kattintási költséget, átlagos konverziós arányt ne fogadj el tőle forrás nélkül. A saját fiókod adata a mérvadó.
- **Hirdetési irányelvek:** egyes ágazatokban (egészség, pénzügy, szerencsejáték, politika) szigorú szabályok vannak arra, mit lehet állítani. Az AI szövege ezeket nem feltétlenül tartja be.
- **Védjegyek:** versenytárs márkanevét hirdetésszövegben használni jogi és platformszabályi kérdés is lehet.

## Mire figyelj?

- Keresésszámot és költséget a platform exportjából adj, ne az AI becslésére hagyatkozz.
- Egy hirdetéscsoport, egy szándék, egy céloldal.
- A karakterkorlátokat kódos számolással ellenőriztesd, az ékezetek is beleszámítanak.
- A kizáró kulcsszavakat mindig te hagyd jóvá, mert egy túl tág kizárás jó forgalmat is elvág.
- Platformbeállítást és hirdetési irányelvet a platform saját súgójában ellenőrizz. Ez nem jogi tanácsadás.
