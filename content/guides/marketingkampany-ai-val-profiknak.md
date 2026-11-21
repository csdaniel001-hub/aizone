---
title: "Marketingkampány AI-jal profiknak: a valós adattól a kreatívtesztig"
seo_title: "Marketingkampány AI-jal: profi munkafolyamat"
summary: "Hogyan lesz az AI-ból valódi kampánypartner, nem szöveggyár? Célcsoport valós adatból, üzenetmátrix, kreatívváltozatok, tesztterv és kiértékelés."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 37
toc: true
related: [celcsoport-kutatas-interjukkal, kampanystrategia-egy-oldalon, hirdetesszoveg-harom-szogbol, ab-teszt-terve-es-kiertekelese]
---
Hirdetésszöveget ma bárki ír AI-jal, és éppen ez a baj: a kimenet felismerhetően egyforma. Ugyanazok a fordulatok, ugyanaz a lelkesedés, ugyanaz a „fedezd fel” és „emeld új szintre”. A profi felhasználás nem ott kezdődik, hogy több szöveget gyártatsz, hanem ott, hogy az AI-t a kampány gondolkodós részeiben használod: a célcsoport megértésében, az üzenetek rendszerezésében, a tesztek megtervezésében és az eredmények értelmezésében.

Ez az útmutató egy teljes kampányon vezet végig. A lépések bármilyen csatornára működnek, a közösségi hirdetéstől a hírlevélen át a keresőhirdetésig.

## 1. Valós adatból indulj, ne kitalált perszónából

A leggyakoribb hiba, hogy az AI-val kitaláltatod a célcsoportot: „35 éves, kétgyermekes, budapesti Anna”. Ez a perszóna hihetően hangzik, de semmi köze a valódi vevőidhez, és minden belőle született szöveg is általános lesz.

Ehelyett gyűjts össze nyers anyagot arról, mit mondanak a vevőid a saját szavaikkal:

- **Értékelések:** a saját termékeid és a versenytársakéi, a jók és a rosszak is.
- **Ügyfélszolgálati kérdések és panaszok:** mit kérdeznek vásárlás előtt, min akadnak el utána.
- **Értékesítési jegyzetek:** milyen kifogások jönnek elő, mi győzi meg végül az ügyfelet.
- **Interjúk és kérdőívek nyílt válaszai,** ha vannak.

A személyes adatokat (név, e-mail-cím, telefonszám) előtte töröld ki. Utána add oda az anyagot így:

```prompt
Az alábbiakban valódi vásárlói értékelések, ügyfélszolgálati kérdések és értékesítési jegyzetek vannak a(z) [TERMÉK VAGY SZOLGÁLTATÁS] kapcsán.

Elemezd őket, és írd le:
1. A vásárlás mögötti fő problémákat és helyzeteket, a vevők saját szavaival idézve (rövid idézetekkel, forrásmegjelöléssel: melyik típusú anyagból jött).
2. A vásárlást megelőző félelmeket és kifogásokat, gyakoriság szerint.
3. Azokat a szavakat és kifejezéseket, amelyeket a vevők használnak a problémára. Ezek kellenek a szövegekhez, nem a mi belső szakszavaink.
4. Legfeljebb három jól elkülöníthető vevőcsoportot, és hogy mi különbözteti meg őket.

Csak abból dolgozz, ami az anyagban van. Ha valamire nincs elég adat, írd ki, hogy nincs, és ne egészítsd ki feltételezéssel.

[ANYAG]
```

Az utolsó bekezdés a legfontosabb: anélkül az AI kitölti a hézagokat, és visszakapod a kitalált perszónát, csak most hihetőbb köntösben. Ha interjúkat készítesz, a [célcsoport-kutatás interjúkkal](/promptok/celcsoport-kutatas-interjukkal/) prompt a kérdések megírásában is segít.

## 2. Pozicionálás és ígéret egy mondatban

A kampány minden eleme egyetlen ígéretből nő ki. Ha ez nincs kimondva, minden kreatív mást fog mondani, és egyik sem marad meg. Kérj az AI-tól több, egymástól tényleg különböző változatot, ne ugyanannak az átfogalmazását:

```prompt
Az előző elemzés alapján írj öt különböző pozicionáló állítást a(z) [TERMÉK] számára, mindegyik egy mondatban, ebben a szerkezetben: „[Kinek], aki [milyen helyzetben van], a(z) [termék] [milyen változást hoz], mert [miért hihető].”

Az öt változat öt különböző szögből induljon: ár, idő, kockázat, státusz, egyszerűség. Mindegyik mellé írd oda, melyik vevőcsoportnak szól, melyik vevői idézet támasztja alá, és mi a gyenge pontja.
```

A gyenge pont kérése nem udvariassági formula: rákényszeríti az AI-t, hogy ne csak eladja neked a saját ötletét. A végső döntést te hozod, de így látod a kockázatot is.

## 3. Üzenetmátrix: ki, mikor, mit hall

Profi kampányban nem egy szöveg van, hanem egy rendszer. Az üzenetmátrix egy táblázat, amelynek sorai a vevőcsoportok, oszlopai a vásárlási út szakaszai:

- **Figyelemfelkeltés:** még nem tudja, hogy van megoldás a problémájára.
- **Mérlegelés:** keres, összehasonlít, kifogásai vannak.
- **Döntés:** már majdnem vásárol, egy utolsó lökés kell.
- **Vásárlás után:** használat, ajánlás, újravásárlás.

Minden cellába egy fő üzenet, egy bizonyíték és egy cselekvésre ösztönzés kerül. Az AI ezt gyorsan kitölti, a te dolgod, hogy kihúzd a gyenge cellákat. Ha egy csoporthoz egy szakaszban nincs hihető bizonyítékod, ott ne is kampányolj.

```prompt
Készíts üzenetmátrixot táblázatban. Sorok: a fenti [2-3] vevőcsoport. Oszlopok: figyelemfelkeltés, mérlegelés, döntés, vásárlás után.

Minden cellába írd:
- fő üzenet (egy mondat),
- bizonyíték (amit ténylegesen fel tudunk mutatni: [VALÓS BIZONYÍTÉKOK, PÉLDÁUL VÉLEMÉNYEK, SZÁMOK, GARANCIA]),
- cselekvésre ösztönzés.

Ahol nincs valós bizonyíték, írd a cellába, hogy „nincs bizonyíték”, és ne találj ki számot vagy véleményt.
```

Az egyoldalas összefoglalóhoz, amit a csapatnak vagy az ügyfélnek viszel, a [kampánystratégia egy oldalon](/promptok/kampanystrategia-egy-oldalon/) prompt ad keretet.

## 4. Kreatívváltozatok, amelyek tényleg különböznek

Ha azt kéred, hogy „írj tíz hirdetésszöveget”, tíz szinonimát kapsz. A tesztelhető változatokhoz egy változót kell változtatni, a többit rögzíteni. A leggyakoribb változók:

- **Szög:** melyik problémát vagy előnyt emeled ki (idő, pénz, kockázat, érzelem).
- **Nyitás:** kérdés, állítás, szám, történet, kifogás megfordítása.
- **Bizonyíték típusa:** vásárlói vélemény, szám, szakértő, bemutató.
- **Cselekvésre ösztönzés:** puha („nézd meg”) vagy kemény („rendeld meg ma”).

```prompt
A mátrix [VEVŐCSOPORT] / [SZAKASZ] cellájához írj hirdetésszöveget [CSATORNA] formátumra ([KARAKTERKORLÁTOK]).

Készíts négy változatot, amelyek CSAK a szögben különböznek: idő, pénz, kockázat, érzelem. A nyitás típusa, a bizonyíték és a cselekvésre ösztönzés legyen mind a négyben azonos.

Stílus: [MÁRKAHANG 2-3 JELZŐVEL]. Kerüld ezeket a kifejezéseket: „fedezd fel”, „emeld új szintre”, „forradalmi”, „egyedülálló”. A vevők saját szavait használd az elemzésből.
```

Ha a változatokat nem tesztelni, csak ötletelni akarod, a [hirdetésszöveg három szögből](/promptok/hirdetesszoveg-harom-szogbol/) prompt gyorsabb.

**Márkahang:** érdemes egyszer egy rövid stílusleírást készíteni a legjobb meglévő szövegeidből (milyen hosszúak a mondatok, tegezel-e, milyen szavakat soha nem használsz), és ezt minden szövegírós kérés elejére bemásolni. Így nem kell minden alkalommal újramagyarázni.

## 5. Tesztterv, mielőtt pénzt költesz

A kreatívteszt akkor ér valamit, ha előre tudod, mit akarsz megtudni belőle. Az AI ebben fegyelmező partner: rákérdez arra, amit kihagytál.

```prompt
Tesztelni szeretném ezt a négy hirdetésváltozatot [CSATORNA] csatornán. Napi költség: [ÖSSZEG], tervezett időtartam: [NAP]. A jelenlegi átlagos kattintási arány: [%], konverziós arány: [%].

Segíts megtervezni a tesztet:
1. Fogalmazd meg a hipotézist egy mondatban.
2. Mi legyen az elsődleges mérőszám, és miért?
3. Becsüld meg, nagyjából mennyi kattintás vagy konverzió kell ahhoz, hogy a különbség ne a véletlen műve legyen. Írd le a feltételezéseidet és a számítás menetét.
4. Ha a költségkeretből ez nem jön ki, mit javasolsz (kevesebb változat, hosszabb idő, más mérőszám)?
5. Mi az a leállítási szabály, amit előre rögzítsünk?
```

A becslésre ne vakon hagyatkozz: az AI számolhat rosszul, és a hirdetési rendszerek saját tesztfunkciói másképp számolhatnak. Arra viszont kiváló, hogy már a tervezésnél kiderüljön: négy változatra napi pár ezer forintból sosem lesz értelmezhető eredmény. Az [A/B teszt terve és kiértékelése](/promptok/ab-teszt-terve-es-kiertekelese/) prompt ezt részletesebben végigviszi.

## 6. Mérés: elnevezések, amelyeket később is értesz

Egy kampány kiértékelése ott bukik el legtöbbször, hogy fél év múlva senki nem tudja, melyik link melyik hirdetésből jött. Rögzíts egy elnevezési szabályt a linkek követőparamétereire (UTM) és a hirdetésnevekre, és ezt használja mindenki.

Az AI-val gyorsan felépíthetsz egy táblázatot, amely a mátrix minden cellájához legenerálja a követőlinkeket egy egységes séma szerint, például: forrás, csatorna, kampány neve, vevőcsoport, változat. Kérd, hogy csak kisbetűt, ékezet nélküli szavakat és kötőjelet használjon, mert az ékezetes vagy szóközös paraméterek a mérőeszközökben széttöredezhetnek.

## 7. Kiértékelés: mit tanultunk, nem csak mi nyert

A kampány végén töltsd le az eredményeket táblázatba (személyes adat nélkül), és add oda így:

```prompt
Itt a kampány eredménye változatonként és vevőcsoportonként: [TÁBLÁZAT].

1. Melyik változat teljesített jobban az elsődleges mérőszám alapján, és elég nagy-e a különbség ahhoz, hogy komolyan vegyük? Írd le, mire alapozod.
2. Van-e olyan vevőcsoport, ahol más változat nyert, mint összesítve?
3. Mit tanultunk a szögekről, amit a következő kampányban hasznosítani tudunk?
4. Mire nem ad választ ez az adat, és mit kellene legközelebb másképp mérni?

Ne magyarázz meg olyan különbséget, ami a véletlen műve is lehet.
```

Az utolsó mondat itt is a lényeg. Az AI szívesen gyárt történetet minden számhoz, a kis mintás különbségekhez is. A jó kiértékelés azt is kimondja, amit nem tudunk.

## 8. Ami a profikat megkülönbözteti

- **Az AI a vázlatot írja, nem a végső szöveget.** A végső változatot mindig olvasd fel hangosan: ami gépiesen hangzik, azt írd át.
- **Tényt, számot, véleményt soha ne találtass ki.** Minden állítás mögött legyen valós forrás. A kitalált vásárlói vélemény a fogyasztóvédelmi szabályok szerint is megtévesztő.
- **A képi anyagnál is ugyanez a fegyelem.** AI-képeknél nézd meg a platform jelölési szabályait. Erről az [AI-képek a marketingben](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) útmutató szól.
- **Az ügyféladat nem promptba való.** Személyes adatot ne másolj be. Ha mégis kell, nézd meg, hogy a használt eszköz céges csomagja mit vállal az adatkezelésről.

## Mire figyelj?

- Valós vevői szövegekből indulj, és tiltsd meg, hogy az AI kitöltse a hézagokat.
- Egy ígéret, egy üzenetmátrix: minden kreatív ebből nőjön ki.
- Tesztváltozatnál egyszerre csak egy dolgot változtass, és a tesztet a költés előtt tervezd meg.
- Az AI statisztikai becslését ellenőrizd, és ne hagyd, hogy a véletlen különbségekhez történetet gyártson.
- Kitalált szám, vélemény vagy bizonyíték soha ne kerüljön hirdetésbe. Ez nem jogi tanácsadás: kétes esetben kérd ki szakember véleményét.
