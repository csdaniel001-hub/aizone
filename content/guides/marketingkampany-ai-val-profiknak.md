---
title: "Marketingkampány AI-jal profiknak: a valós vevői adattól a tesztekig"
seo_title: "Marketingkampány AI-jal: profi munkafolyamat"
summary: "Hogyan lesz az AI-ból valódi kampánypartner, nem szöveggyár? Célcsoport valós adatból, üzenetrendszer, hirdetésváltozatok, tesztterv és kiértékelés."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 37
toc: true
related: [celcsoport-kutatas-interjukkal, kampanystrategia-egy-oldalon, hirdetesszoveg-harom-szogbol, ab-teszt-terve-es-kiertekelese]
---
Hirdetésszöveget ma bárki ír AI-jal, és éppen ez a baj: ezek a szövegek messziről felismerhetők. Ugyanazok a fordulatok, ugyanaz a túlzott lelkesedés, ugyanaz a „fedezd fel” és „lépj szintet”. A profi felhasználás nem azzal kezdődik, hogy több szöveget íratsz, hanem azzal, hogy az AI-t a kampány gondolkodást igénylő részeiben használod: a célcsoport megértésében, az üzenetek rendszerezésében, a tesztek megtervezésében és az eredmények értelmezésében.

Ez az útmutató egy teljes kampányon vezet végig. A lépések bármelyik csatornán működnek, a közösségi médiától a hírlevélen át a keresőhirdetésig.

## 1. Valós adatból indulj, ne kitalált vevőből

A leggyakoribb hiba, hogy az AI-val találtatod ki a célcsoportot: „Anna, 35 éves, két gyereke van, Budapesten él”. Az ilyen leírás hihetően hangzik, de semmi köze a valódi vevőidhez, és minden belőle született szöveg is általános marad.

Gyűjts inkább nyers anyagot arról, hogyan beszélnek a vevőid a saját szavaikkal:

- **Értékelések:** a saját termékeidről és a versenytársakéiről, a jókat és a rosszakat is.
- **Ügyfélszolgálati kérdések és panaszok:** mit kérdeznek vásárlás előtt, és hol akadnak el utána.
- **Értékesítési jegyzetek:** milyen kifogások merülnek fel, és mi győzi meg végül az ügyfelet.
- **Interjúk és kérdőívek szöveges válaszai,** ha vannak.

A személyes adatokat (nevet, e-mail-címet, telefonszámot) előtte töröld ki. Utána így add oda az anyagot:

```prompt
Az alábbiakban valódi vásárlói értékelések, ügyfélszolgálati kérdések és értékesítési jegyzetek vannak a(z) [TERMÉK VAGY SZOLGÁLTATÁS] kapcsán.

Elemezd őket, és írd le:
1. Milyen problémák és helyzetek vezetnek a vásárláshoz, a vevők saját szavaival, rövid idézetekkel. Jelöld, melyik fajta anyagból származik az idézet.
2. Milyen félelmek és kifogások merülnek fel vásárlás előtt, gyakoriság szerint.
3. Milyen szavakkal írják le a vevők a problémájukat. Ezekre van szükség a szövegekhez, nem a mi belső szakszavainkra.
4. Legfeljebb három, egymástól jól elkülönülő vevőcsoportot, és hogy miben különböznek.

Csak abból dolgozz, ami az anyagban van. Ha valamire nincs elég adat, írd le, hogy nincs, és ne egészítsd ki feltételezéssel.

[ANYAG]
```

Az utolsó bekezdés a legfontosabb. Enélkül az AI kitölti a hézagokat, és visszakapod a kitalált vevőt, csak hihetőbb formában. Ha interjúkat készítesz, a [célcsoport-kutatás: interjúterv és kérdéssor](/promptok/celcsoport-kutatas-interjukkal/) prompt a kérdések megírásában is segít.

## 2. Pozicionálás: egy mondat, amiből minden kinő

A kampány minden eleme egyetlen ígéretre épül. Ha ezt nem mondod ki, minden hirdetés mást fog állítani, és egyik sem marad meg. Kérj az AI-tól több, egymástól valóban különböző változatot, ne ugyanannak az átfogalmazását:

```prompt
Az előző elemzés alapján írj öt különböző pozicionáló mondatot a(z) [TERMÉK] számára, ebben a szerkezetben: „[Kinek], aki [milyen helyzetben van], a(z) [termék] [milyen változást hoz], mert [miért hihető].”

Az öt változat öt különböző irányból induljon: ár, időmegtakarítás, kockázat, presztízs, egyszerűség. Mindegyik mellé írd oda, melyik vevőcsoportnak szól, melyik vevői idézet támasztja alá, és mi a gyenge pontja.
```

A gyenge pont kérése nem udvariassági formula. Arra kényszeríti az AI-t, hogy ne csak eladja neked a saját ötletét. A döntést te hozod meg, de így a kockázatot is látod.

## 3. Üzenetrendszer: ki, mikor, mit hall

Egy profi kampányban nem egyetlen szöveg van, hanem egy rendszer. Ezt egy táblázatban (üzenetmátrixban) érdemes rögzíteni: a sorok a vevőcsoportok, az oszlopok a vásárlás szakaszai.

- **Figyelemfelkeltés:** még nem tudja, hogy van megoldás a problémájára.
- **Mérlegelés:** keres, összehasonlít, kételyei vannak.
- **Döntés:** már majdnem vásárol, egy utolsó lökés kell.
- **Vásárlás után:** használat, ajánlás, újabb vásárlás.

Minden cellába egy fő üzenet, egy bizonyíték és egy cselekvésre ösztönzés kerül. Az AI ezt gyorsan kitölti, a te dolgod, hogy kihúzd a gyenge cellákat. Ha egy csoportnak egy szakaszban nincs hiteles bizonyítékod, ott ne is hirdess.

```prompt
Készíts üzenetmátrixot táblázatban. A sorok a fenti [2-3] vevőcsoport, az oszlopok: figyelemfelkeltés, mérlegelés, döntés, vásárlás után.

Minden cellába írd be:
- a fő üzenetet (egy mondat),
- a bizonyítékot, amelyet ténylegesen fel tudunk mutatni ([VALÓS BIZONYÍTÉKOK, PÉLDÁUL VÉLEMÉNYEK, SZÁMOK, GARANCIA]),
- a cselekvésre ösztönzést.

Ahol nincs valós bizonyíték, írd a cellába, hogy „nincs bizonyíték”, és ne találj ki számot vagy véleményt.
```

Ha egyoldalas összefoglalót viszel a csapatnak vagy az ügyfélnek, a [kampánystratégia egy oldalon](/promptok/kampanystrategia-egy-oldalon/) prompt ad hozzá keretet.

## 4. Hirdetésváltozatok, amelyek tényleg különböznek

Ha azt kéred, hogy „írj tíz hirdetésszöveget”, tíz szinonimát kapsz. Ahhoz, hogy a változatokat tesztelni lehessen, egyszerre csak egy dolgot szabad változtatni, a többit rögzíteni kell. A leggyakoribb változók:

- **Megközelítés:** melyik problémát vagy előnyt emeled ki (idő, pénz, kockázat, érzelem).
- **Nyitás:** kérdés, állítás, szám, rövid történet, egy kifogás megfordítása.
- **Bizonyíték:** vásárlói vélemény, szám, szakértő, bemutató.
- **Cselekvésre ösztönzés:** finom („nézd meg”) vagy határozott („rendeld meg ma”).

```prompt
A mátrix [VEVŐCSOPORT] / [SZAKASZ] cellájához írj hirdetésszöveget [CSATORNA] formátumban ([KARAKTERKORLÁTOK]).

Készíts négy változatot, amelyek CSAK a megközelítésben különböznek: idő, pénz, kockázat, érzelem. A nyitás típusa, a bizonyíték és a cselekvésre ösztönzés mind a négyben legyen azonos.

Stílus: [MÁRKAHANG 2-3 JELZŐVEL]. Kerüld ezeket a kifejezéseket: „fedezd fel”, „lépj szintet”, „forradalmi”, „egyedülálló”. Használd a vevők saját szavait az elemzésből.
```

Ha nem tesztelni, csak ötletelni szeretnél, a [hirdetésszöveg három szögből](/promptok/hirdetesszoveg-harom-szogbol/) prompt gyorsabb.

**Márkahang:** érdemes egyszer rövid stílusleírást készíteni a legjobb meglévő szövegeidből (milyen hosszúak a mondatok, tegezel-e, milyen szavakat soha nem használsz), és ezt minden szövegírási kérés elejére bemásolni. Így nem kell minden alkalommal újra elmagyarázni.

## 5. Tesztterv, mielőtt pénzt költesz

Egy hirdetésteszt akkor ér valamit, ha előre tudod, mit akarsz megtudni belőle. Az AI ebben azért hasznos, mert rákérdez arra, amit kihagytál.

```prompt
Ezt a négy hirdetésváltozatot szeretném tesztelni [CSATORNA] csatornán. Napi keret: [ÖSSZEG], tervezett időtartam: [NAP]. A mostani átlagos átkattintási arány: [%], a konverziós arány: [%].

Segíts megtervezni a tesztet:
1. Fogalmazd meg a feltevést egy mondatban.
2. Mi legyen az elsődleges mérőszám, és miért?
3. Becsüld meg, nagyjából hány kattintás vagy konverzió kell ahhoz, hogy a különbség ne a véletlen műve legyen. Írd le a feltételezéseidet és a számítás menetét.
4. Ha ez a keretből nem jön ki, mit javasolsz (kevesebb változat, hosszabb időtartam, más mérőszám)?
5. Milyen leállítási szabályt rögzítsünk előre?
```

A becslésre ne hagyatkozz vakon: az AI tévedhet a számolásban, és a hirdetési rendszerek beépített tesztfunkciói másképp is számolhatnak. Arra viszont kiváló, hogy már a tervezésnél kiderüljön, ha négy változatra egy kis napi keretből sosem lesz értelmezhető eredmény. Az [A/B teszt terve és kiértékelése](/promptok/ab-teszt-terve-es-kiertekelese/) prompt ezt részletesebben is végigviszi.

## 6. Mérés: elnevezések, amelyeket fél év múlva is értesz

A kampányok kiértékelése sokszor ott bukik el, hogy fél év múlva senki sem tudja, melyik link melyik hirdetésből jött. Rögzíts egységes elnevezési szabályt a linkek követőparamétereire (UTM-paraméterekre) és a hirdetések neveire, és ezt használja mindenki.

Az AI-val gyorsan összeállíthatsz egy táblázatot, amely a mátrix minden cellájához egységes séma szerint előállítja a követőlinkeket, például: forrás, csatorna, kampánynév, vevőcsoport, változat. Kérd, hogy csak kisbetűt, ékezet nélküli szavakat és kötőjelet használjon, mert az ékezetes vagy szóközt tartalmazó paraméterek a mérőeszközökben szétszóródhatnak több sorra.

## 7. Kiértékelés: mit tanultunk, nem csak mi nyert

A kampány végén töltsd le az eredményeket egy táblázatba (személyes adatok nélkül), és így add oda:

```prompt
Itt a kampány eredménye változatonként és vevőcsoportonként: [TÁBLÁZAT].

1. Melyik változat teljesített jobban az elsődleges mérőszám alapján, és elég nagy-e a különbség ahhoz, hogy komolyan vegyük? Írd le, mire alapozod.
2. Van-e olyan vevőcsoport, ahol más változat nyert, mint összesítve?
3. Mit tanultunk a megközelítésekről, amit a következő kampányban hasznosíthatunk?
4. Mire nem ad választ ez az adat, és mit kellene legközelebb másképp mérni?

Ne magyarázz meg olyan különbséget, amely a véletlen műve is lehet.
```

Az utolsó mondat itt is kulcsfontosságú. Az AI szívesen gyárt magyarázatot minden számhoz, a kis mintából adódó különbségekhez is. A jó kiértékelés azt is kimondja, amit nem tudunk.

## 8. Ami a profikat megkülönbözteti

- **Az AI vázlatot ír, nem végleges szöveget.** A végső változatot mindig olvasd fel hangosan, és amelyik mondat gépiesen hangzik, azt írd át.
- **Tényt, számot, véleményt soha ne találtass ki.** Minden állítás mögött legyen valós forrás. A kitalált vásárlói vélemény a fogyasztóvédelmi szabályok szerint is megtévesztő.
- **A képeknél ugyanez a fegyelem kell.** AI-képeknél nézd meg a platform jelölési szabályait, erről az [AI-képek a marketingben](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) útmutató szól.
- **Ügyféladat nem való promptba.** Személyes adatot ne másolj be. Ha mégis szükséges, nézd meg, mit vállal a használt eszköz céges csomagja az adatkezelésről.

## Mire figyelj?

- Valós vevői szövegekből indulj, és tiltsd meg, hogy az AI kitöltse a hézagokat.
- Egy ígéret, egy üzenetrendszer: minden hirdetés ebből induljon.
- Teszteléskor egyszerre csak egy dolgot változtass, és a tesztet a költés előtt tervezd meg.
- Az AI statisztikai becslését ellenőrizd, és ne hagyd, hogy a véletlen különbségekhez magyarázatot gyártson.
- Kitalált szám, vélemény vagy bizonyíték soha ne kerüljön hirdetésbe. Ez nem jogi tanácsadás, kétes esetben kérd ki szakember véleményét.
