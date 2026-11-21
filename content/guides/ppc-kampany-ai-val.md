---
title: "PPC-kampány AI-jal: kulcsszavak, hirdetések, keresési kifejezések, céloldal"
seo_title: "PPC AI-jal: keresőhirdetés profiknak"
summary: "Kulcsszavak csoportosítása, reszponzív hirdetésszövegek, kizáró kulcsszavak a keresési kifejezésekből, céloldal-ellenőrzés és jelentés AI-jal."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 42
toc: true
related: [hirdetesszoveg-harom-szogbol, landing-oldal-szovegvazlat, ab-teszt-terve-es-kiertekelese, cim-es-lead-valtozatok]
---
A kattintásalapú (PPC) hirdetések kezelése nagyrészt adatfeldolgozás: kulcsszólisták, keresésikifejezés-jelentések, hirdetésváltozatok, havi jelentések. A hirdetési platformok maguk is egyre több automatizmust és beépített AI-t kínálnak, de a stratégiai döntések, a minőség ellenőrzése és a fiók felépítése továbbra is a szakember dolga. Ebben az általános AI-chatbotok gyors és fáradhatatlan segítők.

Ez az útmutató keresőhirdetésekre épül (Google Ads, Microsoft Advertising), de a legtöbb lépés közösségi médiás hirdetésekre is átvihető. A platformok felülete és szabályai gyakran változnak, ezért konkrét beállításoknál mindig a platform saját súgóját nézd meg.

## 1. Kulcsszókutatás: keresési szándék szerint, nem szólista szerint

Egy kulcsszólista önmagában keveset ér. Az számít, mit akar az, aki a keresést beírja: tájékozódik, összehasonlít, vagy vásárolna. Az AI jól csoportosít szándék szerint, de a keresési mennyiségeket és a költségeket ne tőle kérd. Ezeket a platform kulcsszótervezőjéből exportáld, és add oda neki.

```prompt
Feltöltöttem a kulcsszótervező exportját a(z) [TERMÉK VAGY SZOLGÁLTATÁS] témában: kulcsszó, havi keresésszám, verseny, javasolt ajánlat.

1. Csoportosítsd a kulcsszavakat keresési szándék szerint: tájékozódó, összehasonlító, vásárlási szándékú, márkanevet tartalmazó (saját vagy versenytárs), nem releváns.
2. A vásárlási és összehasonlító szándékú kulcsszavakból alakíts szorosan összetartozó témacsoportokat, amelyekből egy-egy hirdetéscsoport lehet. Egy csoportba csak olyan kulcsszavak kerüljenek, amelyekre ugyanaz a hirdetés és ugyanaz a céloldal jó válasz.
3. A nem relevánsakból készíts kezdő listát kizáró kulcsszavakból.
4. Jelöld azokat a kulcsszavakat, amelyeknél bizonytalan a szándék, és amelyeket érdemes előbb kis költséggel kipróbálni.

A keresésszámokat csak a fájlból vedd, ne becsülj.
```

Magyar nyelvű kampánynál külön figyelj a ragozott és az ékezet nélküli keresésekre. A keresők sok változatot automatikusan kezelnek, de hogy ezek a gyakorlatban hogyan viselkednek, azt a keresésikifejezés-jelentésben érdemes ellenőrizni.

## 2. A fiók felépítése: itt folyik el a legtöbb pénz

A rossz felépítés drága. Ha egy kampányban keveredik a márkanévre és az általános kifejezésekre érkező forgalom, vagy egy hirdetéscsoport túl sok, eltérő szándékú kulcsszót fed le, a költségkeret és az optimalizálás is rossz irányba megy. Írd le a jelenlegi felépítést (kampányok, hirdetéscsoportok, költségkeret, célok), és kérj róla kritikát:

```prompt
Ez a keresőhirdetési fiókunk jelenlegi felépítése: [KAMPÁNYOK, HIRDETÉSCSOPORTOK, KÖLTSÉGKERET, AJÁNLATTÉTELI STRATÉGIA, CÉLOK].
Az üzleti cél: [PÉLDÁUL ÉRDEKLŐDŐK GYŰJTÉSE, CÉLZOTT KÖLTSÉG EGY ÉRDEKLŐDŐRE].

1. Hol keveredik a márkanévre és az általános kifejezésekre érkező forgalom, vagy a különböző szándékú keresések?
2. Melyik kampányban korlátozza a költségkeret egy jól teljesítő területet?
3. Javasolj átalakított felépítést, és írd le, mi indokolja az egyes változtatásokat.
4. Mit érdemes megmérni az átalakítás előtt, hogy utána lássuk, javult-e?

Ne javasolj olyan beállítást, amelyről nem vagy biztos, hogy az adott platformon létezik. Ha bizonytalan vagy, írd le, hogy ezt a platform súgójában ellenőrizni kell.
```

## 3. Hirdetésszövegek: sok, egymással kombinálható elem

A keresőhirdetések ma jellemzően reszponzív formában futnak: te sok címsort és leírást adsz meg, a rendszer pedig ezekből állítja össze a hirdetést. A Google Ads súgója szerint egy reszponzív keresési hirdetéshez legfeljebb 15 címsor és 4 leírás adható meg. Ehhez sok, egymástól eltérő, de bármilyen sorrendben értelmes szövegelem kell. Ez jó feladat az AI-nak, ha szigorú szabályokat adsz neki:

```prompt
Írj szövegelemeket reszponzív keresési hirdetéshez a(z) [HIRDETÉSCSOPORT TÉMÁJA] hirdetéscsoportba. Céloldal: [MIT TALÁL OTT A FELHASZNÁLÓ].

- 15 címsor, mindegyik legfeljebb 30 karakter, szóközökkel együtt.
- 4 leírás, mindegyik legfeljebb 90 karakter.
- Minden elem önmagában is értelmes legyen, és bármelyik másikkal kombinálva is.
- Legalább 3 címsorban szerepeljen a fő kulcsszó vagy egy közeli változata.
- Legyen címsor az előnyre, a bizonyítékra ([VALÓS BIZONYÍTÉKOK]), az ajánlatra és a cselekvésre ösztönzésre is.
- Ne ígérj olyat, ami a céloldalon nincs. A címsorokban ne használj felkiáltójelet és csupa nagybetűs szót.

A végén számold meg kóddal minden elem karakterszámát, és jelöld, ha valamelyik túllépi a korlátot.
```

Az utolsó sor fontos: az AI gyakran rosszul számolja a karaktereket, különösen ékezetes szövegben. A kódos számolás ezt kiszűri. Az ékezetes betű ugyanúgy egy karakternek számít, mint bármelyik másik. Ha különböző megközelítéseket szeretnél kipróbálni, a [hirdetésszöveg három szögből](/promptok/hirdetesszoveg-harom-szogbol/) prompt is jó.

## 4. Keresésikifejezés-jelentés: hetente érdemes átnézni

A keresési kifejezések jelentése megmutatja, milyen tényleges keresésekre jelent meg a hirdetésed. Itt derül ki például, hogy a „tanfolyam” kulcsszóra a „tanfolyam ingyen” és a „tanfolyam állás” keresések is pénzt visznek. Érdemes hetente átnézni, és az AI ebben sok időt spórol:

```prompt
Feltöltöttem az elmúlt [IDŐSZAK] keresésikifejezés-jelentését: keresési kifejezés, kattintások, költség, konverziók, a hozzá tartozó kulcsszó és hirdetéscsoport.

Számolj kóddal, és készíts három listát:
1. Kizárásra javasolt kifejezések: költöttünk rájuk, nem hoztak konverziót, és a szándékuk láthatóan nem illik hozzánk (ingyen, állás, használt, házilag, másik termék). Csoportosítsd őket, és javasolj kizáró kulcsszavakat úgy, hogy ne zárjunk ki értékes forgalmat.
2. Új kulcsszónak javasolt kifejezések: hoztak konverziót, de még nincsenek kulcsszóként a fiókban.
3. Rossz hirdetéscsoportba került kifejezések: egy másik hirdetéscsoport hirdetése és céloldala jobb válasz lenne rájuk.

Minden javaslat mellett szerepeljen a költség és a konverziók száma. A kevés kattintást kapott kifejezéseknél jelezd, hogy a döntéshez még kevés az adat.
```

A kizáró kulcsszavakkal légy óvatos: egy túl tág kizárás (például az „ár” szó kizárása) értékes forgalmat is elvághat. A javasolt listát mindig te hagyd jóvá.

## 5. A céloldal: a hirdetés ígéretének folytatása

A legjobb hirdetés is pénzkidobás, ha a céloldal nem azt adja, amit a hirdetés ígért. Másold be a céloldal szövegét (vagy tölts fel róla képernyőképet) és a hirdetést, és kérj ellenőrzést:

```prompt
Ez a hirdetés: [CÍMSOROK ÉS LEÍRÁSOK]. Ez a céloldal szövege: [SZÖVEG], és mellékeltem egy képernyőképet a mobilnézet első képernyőjéről.

1. Az első képernyőn látszik-e az, amit a hirdetés ígért, ugyanazokkal a szavakkal?
2. Egyértelmű-e az első képernyőn, mit kell tenni (van-e egy fő cselekvésre ösztönzés)?
3. Milyen kérdés vagy kétely maradhat a látogatóban, amelyre az oldal nem válaszol?
4. Mi terelheti el a fő céltól (felesleges link, túl hosszú űrlap, lassan betöltődő elem)?
5. Három konkrét változtatás fontossági sorrendben, mindegyikhez egy tesztelhető feltevéssel.
```

A céloldal szövegének átírásához a [landing oldal szövegvázlata](/promptok/landing-oldal-szovegvazlat/) prompt ad szerkezetet.

## 6. Jelentés, amelyet a megrendelő is megért

Az ügyfelet vagy a vezetőséget nem a kattintási arányok érdeklik, hanem az, hogy mit kapott a pénzéért, és mi a következő lépés. Az exportált adatokból az AI gyorsan megírja a havi összefoglaló vázlatát:

```prompt
Itt a havi teljesítmény kampányonként, az előző hónap és a tavalyi azonos hónap adataival együtt: [TÁBLÁZAT]. Az ügyfél fő célja: [CÉL].

Írj egyoldalas, vezetőknek szóló összefoglalót:
1. Három mondatban a lényeg: elértük-e a célt, és mi volt a legnagyobb változás.
2. Mi okozta a változást? Csak olyan okot írj le, amelyet az adat vagy az általam megadott események alátámasztanak: [ESEMÉNYEK, PÉLDÁUL AKCIÓ, ÁRVÁLTOZÁS, ÚJ KAMPÁNY].
3. A következő hónap három teendője, mindegyiknél a várt hatással.

Ne nevezz meg olyan okot, amelyre nincs bizonyíték. Ha a változás szezonális vagy véletlen is lehet, írd le.
```

## 7. Ahol az AI tévedhet

- **Platformbeállítások:** a hirdetési felületek gyakran változnak, és az AI régebbi állapotot ismerhet, vagy nem létező beállítást írhat le. Minden konkrét beállítást ellenőrizz a platform súgójában.
- **Számok:** keresésszámot, kattintásonkénti költséget vagy átlagos konverziós arányt ne fogadj el tőle forrás nélkül. A saját fiókod adatai a mérvadók.
- **Hirdetési irányelvek:** egyes ágazatokban (egészségügy, pénzügy, szerencsejáték, politika) szigorú szabályok határozzák meg, mit lehet állítani. Az AI által írt szöveg ezeket nem feltétlenül tartja be.
- **Védjegyek:** egy versenytárs márkanevének használata a hirdetésszövegben jogi és platformszabályi kérdés is lehet.

## Mire figyelj?

- Keresésszámot és költséget a platform exportjából adj meg, ne az AI becslésére hagyatkozz.
- Egy hirdetéscsoport, egy keresési szándék, egy céloldal.
- A karakterkorlátokat kódos számolással ellenőriztesd.
- A kizáró kulcsszavakat mindig te hagyd jóvá, mert egy túl tág kizárás értékes forgalmat is elvág.
- Platformbeállítást és hirdetési irányelvet a platform saját súgójában ellenőrizz. Ez nem jogi tanácsadás.
