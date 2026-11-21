---
title: "Táblázat elemzése AI-jal: kérdezz az adataidtól Excel-tudás nélkül"
seo_title: "Táblázat és adatok elemzése AI-jal, lépésről lépésre"
summary: "Egy valós eladási táblázaton megmutatjuk, mit kérdezz, hogyan ellenőrizd az AI számolását, és melyik az a három hiba, amit szinte mindig elkövet."
date: "2026-11-19"
updated: "2026-11-21"
minutes: 8
order: 22
related: [tablazat-elso-elemzese, adattisztitasi-terv, kimutatas-pivot-terv]
---
A legtöbb irodában van egy táblázat, amiből többet lehetne kiolvasni, csak senkinek nincs ideje kimutatást építeni. Az AI-csevegők ma már feldolgoznak egy feltöltött Excel- vagy CSV-fájlt, összegeket és átlagokat számolnak, diagramot rajzolnak. A gond az, hogy a válasz akkor is meggyőzően hangzik, ha rossz.

Ebben az útmutatóban egy kis eladási táblázaton megyünk végig. Megnézzük, mit érdemes kérdezni, és hogyan ellenőrizd az eredményt. Megmutatjuk azt a három hibát is, amelyet az AI (és sokszor az ember is) a leggyakrabban elkövet.

## A példatáblázat

Egy kétboltos üzlet harmadik negyedéve:

| Bolt | Hónap | Bevétel (Ft) | Vásárlók |
|---|---|---|---|
| Buda | július | 4 200 000 | 1 400 |
| Buda | augusztus | 3 900 000 | 1 300 |
| Buda | szeptember | 4 500 000 | 1 500 |
| Pest | július | 6 100 000 | 2 600 |
| Pest | augusztus | 5 200 000 | 2 000 |
| Pest | szeptember | 6 400 000 | 2 500 |
| **Összesen** | | **30 300 000** | **11 300** |

A kérdés: melyik boltban költenek többet a vásárlók egy-egy alkalommal, és mennyi az átlagos kosárérték az egész üzletben?

## Először: kérj áttekintést, ne választ

Ne a nagy kérdéssel kezdd. Előbb derüljön ki, hogy az AI jól érti-e a táblázatot.

```prompt
Nézd át ezt a táblázatot. Mielőtt bármit kiszámolsz, mondd el:
- milyen oszlopok vannak, és mit jelentenek szerinted,
- hány adatsort látsz, és van-e összesítő sor,
- milyen időszakot fed le,
- látsz-e hiányzó, furcsa vagy szövegként beolvasott értéket.
```

Ennél a táblázatnál egy jó válasz jelzi, hogy az utolsó sor összesítő, és nem adatsor. Ha ezt nem veszi észre, minden összeg duplán számolódik, a negyedéves bevétel 60 600 000 Ft lesz 30 300 000 helyett. Ez az első és leggyakoribb hiba.

## Utána: konkrét kérdés, számítással

```prompt
Az összesítő sort hagyd ki.
1. Számold ki boltonként a negyedéves bevételt, a vásárlók számát és az átlagos kosárértéket (bevétel osztva a vásárlók számával).
2. Számold ki az egész üzlet átlagos kosárértékét.
3. Minden számnál írd le, melyik sorokból és hogyan számoltál.
```

A helyes eredmény:

| | Bevétel | Vásárlók | Átlagos kosár |
|---|---|---|---|
| Buda | 12 600 000 Ft | 4 200 | 3 000 Ft |
| Pest | 17 700 000 Ft | 7 100 | kb. 2 493 Ft |
| **Az egész üzlet** | **30 300 000 Ft** | **11 300** | **kb. 2 681 Ft** |

Vagyis Budán kevesebben vásárolnak, de egy-egy alkalommal többet költenek.

## A második hiba: átlagok átlaga

Az egész üzlet átlagos kosárértékénél az AI néha a két bolt átlagát átlagolja: (3 000 + 2 493) / 2 = kb. 2 746 Ft. Ez rossz, mert Pesten majdnem kétszer annyian vásárolnak, az ő kosaruknak nagyobb súllyal kell számítania. A helyes számítás az összes bevétel osztva az összes vásárlóval: 30 300 000 / 11 300 = kb. 2 681 Ft.

A különbség itt 65 Ft vásárlónként. Ez kicsinek tűnik, de egy döntésnél (például egy kosárérték-növelő akció céljának kitűzésénél) már számít. Ugyanez a hiba jön elő arányoknál, százalékoknál és mindenféle mutatónál: **ha a csoportok mérete eltér, nem szabad egyszerűen átlagolni az átlagokat.**

Ha a válaszban ilyen számítást látsz, kérdezz rá: „Súlyozva számoltál, vagy az átlagokat átlagoltad?”

## A harmadik hiba: magyar számformátum

A magyar Excel szóközzel tagolja az ezreseket („4 200 000”) és vesszővel jelöli a tizedest („2,5”). Ha egy ilyen táblázatot CSV-ként mentesz, az AI néha szövegként olvassa be a számokat, vagy a vesszőt elválasztónak nézi. Ilyenkor furcsa vagy hiányos eredmény jön ki, néha szó nélkül.

Mit tehetsz?
- Lehetőleg az eredeti Excel-fájlt töltsd fel, ne CSV-t.
- Ha CSV kell, nézd meg, hogy pontosvessző-e az elválasztó, és írd meg az AI-nak: „A fájlban pontosvessző az elválasztó, a tizedesjel vessző.”
- Az áttekintő kérdésnél figyeld, hogy az AI számnak látja-e a számokat. Ha egy összeg gyanúsan kicsi, valószínűleg ez a baj.

## Ellenőrizd magad is, két perc alatt

Az AI számolását nem kell vakon elfogadni. Két egyszerű ellenőrzés a saját táblázatodban:

1. **Egy összeg:** jelöld ki az egyik bolt bevételeit Excelben. A jobb alsó sarokban, az állapotsorban azonnal látod az összegüket. Egyezik az AI számával?
2. **Egy arány:** számold ki az egyik bolt kosárértékét egy cellában (bevétel / vásárlók). Egyezik?

Ha ez a kettő stimmel, a többi is valószínűleg rendben van. Ha nem, kérdezz rá, melyik sorokat vette figyelembe.

## Vidd vissza az Excelbe

Ha egy elemzést havonta meg kell csinálni, ne kérdezd meg minden hónapban az AI-t. Kérd meg, hogy írja le lépésről lépésre, hogyan építsd fel kimutatásként (pivot táblaként) vagy képletekkel. Így legközelebb AI nélkül, egy kattintással frissíted. A [kimutatás (pivot tábla) összeállítása](/promptok/kimutatas-pivot-terv/) prompt és az [Excel-képlet kérése AI-tól](/utmutatok/excel-keplet-kerese-ai-tol/) útmutató ebben segít.

## Mire figyelj?

- **Előbb a személyes adatok.** Nevek, e-mail-címek, telefonszámok helyett elég egy sorszám vagy kód. Céges adatot csak olyan AI-ba tölts fel, amelyet a munkahelyed engedélyez. Részletek: [Mit ne írj be egy AI-csevegőbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)
- **Rendetlen táblázat, rossz eredmény.** Összevont cellák, díszítő sorok, részösszegek, több fejlécsor: ezeket az AI félreolvashatja. Az [adattisztítási terv](/promptok/adattisztitasi-terv/) prompt megmondja, mit kell rendbe tenni.
- **Nagy fájlnál kérdezz rá a sorok számára.** Ha a táblázat nagyon nagy, a modell néha csak egy részét dolgozza fel. Kérdezd meg, hány sort vett figyelembe.
- **Az együttmozgás nem ok.** Ha két szám együtt nő, az nem jelenti, hogy az egyik okozza a másikat. Döntés előtt gondold végig, mi állhat még mögötte.
