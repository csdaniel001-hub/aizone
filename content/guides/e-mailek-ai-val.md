---
title: "E-mailek AI-jal: gyorsabb levelezés, kínos mondatok nélkül"
seo_title: "E-mail írása AI-jal: így lesz gyorsabb és jobb"
summary: "Egy valós levél a rossz kéréstől a kész változatig, a gépies magyar fordulatok listája, és hogyan tanítsd meg az AI-t a saját hangodra."
date: "2026-11-19"
updated: "2026-11-21"
minutes: 8
order: 21
related: [kenyes-email-megirasa, email-lanc-osszefoglalasa, ugyfel-email-osszefoglalasa]
---
Az AI-jal írt leveleket messziről meg lehet ismerni. Túl hosszúak, túl udvariasak, mentegetőznek, és a végén mindig ott van, hogy „Ha bármi kérdésed van, ne habozz keresni”. A címzett ilyenkor nem azt érzi, hogy figyeltél rá, hanem azt, hogy egy géppel íratott levelet kapott.

Ez nem az AI hibája, hanem a kérésé. Ebben az útmutatóban egy valós helyzeten megyünk végig a rossz kéréstől a kész levélig. Utána jön a gépies magyar fordulatok listája és a saját hangod megtanítása, végül egy ellenőrzőlista küldés előttre.

## Egy levél az elejétől a végéig

A helyzet: a negyedéves riport két napot csúszik, mert a pénzügy késve küldte az adatokat. Szólni kell a vezetődnek, Katalinnak.

### Az első, rossz kérés

```prompt
Írj egy e-mailt a főnökömnek, hogy csúszik a riport.
```

Erre jellemzően ilyesmi jön vissza (Claude-dal készült példa):

> Tárgy: Tájékoztatás a negyedéves riport határidejével kapcsolatban
>
> Kedves Katalin!
>
> Remélem, jól telik a heted. Szeretnélek tájékoztatni arról, hogy sajnos a negyedéves riport elkészítése a vártnál több időt vesz igénybe. Előre nem látható körülmények miatt a határidő módosulhat. Mindent megteszek annak érdekében, hogy a lehető leghamarabb elkészüljek vele. Nagyon sajnálom a kellemetlenséget, és köszönöm a megértésedet.
>
> Ha bármi kérdésed van, ne habozz keresni.

Mi a baj vele?
- **Nem mond semmit.** Mennyit csúszik? Miért? Mikor lesz kész? Egyik sem derül ki belőle.
- **Nem kér semmit.** Katalinnak döntenie kellene, de nem tudja, miről.
- **Mentegetőzik.** Háromszor kér bocsánatot egy két napos csúszásért, amiről ráadásul nem is te tehetsz.
- **Gépiesen szól.** A „Remélem, jól telik a heted”, a „vártnál több időt vesz igénybe” és a „ne habozz keresni” mind árulkodó.

### A jó kérés

A különbség nem a varázsszavakon múlik, hanem azon, hogy megadod-e a tényeket. Négy dolgot írj le: kinek írsz és milyen viszonyban vagytok, mi a hír, mit szeretnél elérni, és milyen hosszú legyen.

```prompt
Írj e-mailt Katalinnak, a közvetlen vezetőmnek. Tegeződünk, jó a viszonyunk.
A hír: a negyedéves riport nem pénteken, hanem jövő kedden lesz kész, mert a pénzügy szerdán küldte meg a szükséges adatokat a hétfői határidő helyett.
Amit szeretnék: hagyja jóvá a keddi határidőt, vagy szóljon, ha pénteken mindenképp kell valami, mert akkor egy rövid előzetes összefoglalót tudok adni.
Legfeljebb öt mondat. Ne kérj bocsánatot többször, és ne használj udvariassági töltelékmondatokat.
```

Az eredmény:

> Tárgy: Riport: kedd lesz a péntek helyett
>
> Szia Katalin!
>
> A negyedéves riport jövő kedden lesz kész, nem pénteken. A pénzügy a hétfői határidő helyett szerdán küldte az adatokat, és ezek nélkül nem tudom lezárni a számokat.
>
> Jóváhagyod a keddi határidőt? Ha pénteken mindenképp kell valami, egy rövid előzetes összefoglalót addig is össze tudok rakni.
>
> Köszi!
> Péter

Ez egy perc alatt elolvasható, és Katalin pontosan tudja, mi a dolga.

### A finomítás

Az első jó változaton is érdemes egy kört menni. Két kérdés szinte mindig segít:

- „Melyik mondatot lehet félreérteni, vagy rosszul fogadni?” Itt például a modell jelezheti, hogy a pénzügy említése hibáztatásnak hathat. Ha a pénzügyes kolléga is másolatot kap, érdemes semlegesebben írni: „az adatok szerdán érkeztek meg”.
- „Rövidítsd, ahol lehet, a lényeg maradjon.” A gépi levelek első változata szinte mindig hosszabb a kelleténél.

## A gépies magyar fordulatok listája

Az AI-modellek magyarul is ugyanazokat a fordulatokat ismétlik. Ezeket a címzett egyre inkább felismeri. Ha a levélben ott vannak, húzd ki vagy írd át őket. A kérésben is megadhatod, hogy kerülje őket.

| Gépies | Helyette |
|---|---|
| Remélem, jól vagy / jól telik a heted. | Hagyd el, vagy írj valami valódit („Köszi a tegnapi segítséget!”). |
| Szeretnélek tájékoztatni arról, hogy… | Mondd ki egyből, mi a hír. |
| …a vártnál több időt vesz igénybe | Mennyit csúszik, és meddig? |
| Előre nem látható körülmények miatt | Mi történt pontosan? |
| Mindent megteszek annak érdekében, hogy… | Mit teszel, és mikorra? |
| Ha bármi kérdésed van, ne habozz keresni. | Hagyd el, vagy kérj konkrét választ („Kedd jó?”). |
| Köszönöm a megértésedet. | Elég egy „Köszi!”, vagy semmi. |
| Bízom benne, hogy a fentiek segítenek. | Hagyd el. |

A közös bennük: mindegyik szavakat ad információ helyett.

## Tegezés, megszólítás, aláírás

A magyar levélben a hangnem a megszólításnál dől el, és az AI ezt gyakran elvéti: tegező levélbe „Tisztelettel” aláírást tesz, magázó levél közepén tegezésre vált. Ezért a kérésben mindig mondd meg, hogyan szólítjátok egymást.

- **Kolléga, jó viszony:** „Szia Katalin!”, a végén „Köszi!” vagy „Üdv”.
- **Ügyfél, hivatalosabb viszony:** „Kedves Kovács Úr!” vagy „Kedves Anna!”, magázva, a végén „Üdvözlettel”.
- **Hivatal, ismeretlen címzett:** „Tisztelt Ügyfélszolgálat!”, a végén „Tisztelettel”.

Ha ugyanannak a címzettnek a korábbi leveleiből kiderül, hogyan írtok egymásnak, másold be az utolsó levelet is. Az AI abból veszi át a hangnemet.

## Tanítsd meg a saját hangodra

Ha sokat levelezel AI-jal, egyszer érdemes leíratni vele a saját stílusodat. Ezt utána minden kérés mellé bemásolhatod, vagy beírhatod a csevegőd állandó utasításai közé.

```prompt
Itt van három e-mail, amit én írtam, és elégedett vagyok velük:
[LEVELEK]

Írd le a stílusomat öt-hat pontban, úgy, hogy egy másik AI ebből utánozni tudja: milyen hosszúak a mondataim, hogyan kezdek és zárok, mennyire vagyok közvetlen, milyen szavakat használok, és mit nem használok soha.
```

Egy ilyen leírás például így nézhet ki:

> - Rövid, egyenes mondatok, a lényeg az első sorban.
> - Kollégáknak „Szia [név]!”, a végén „Köszi!” vagy semmi.
> - Nem kérek bocsánatot, ha nem én hibáztam, csak közlöm a tényt.
> - Kérdéssel zárok, ha választ várok („Kedd jó?”).
> - Nem használok udvariassági töltelékmondatokat.

A leírást olvasd át, és javítsd ki, ahol nem pontos. Ez lesz a „stíluslapod”.

## Hosszú levélváltásba kapcsolódsz be

Ha egy húszleveles láncot kapsz továbbítva, ne olvasd végig, és ne is válaszolj rá olvasatlanul. Másold be (a külső partnerek személyes adatait előtte töröld), és kérd: „Foglald össze, mi a kérdés, ki mit vállalt, mi dőlt el, és mit várnak tőlem.” Az [e-mail-lánc összefoglalása](/promptok/email-lanc-osszefoglalasa/) prompt erre készült. A válaszodat csak az összefoglaló után írasd meg, és add meg mellé, mit szeretnél reagálni.

## Kényes levelek

Nemet mondani, reklamálni, kellemetlen hírt közölni: ezeknél az első változat ritkán jó. Kérj két hangnemet, egy barátságosabbat és egy határozottabbat, és válaszd ki, melyik illik a helyzethez. Ha dühös vagy, írd meg a levelet, de ne küldd el rögtön. Egy óra múlva kérd: „Írd át nyugodtabbra, a tartalom maradjon.” A [kényes e-mail megírása](/promptok/kenyes-email-megirasa/) prompt ezt a menetet követi.

## Ellenőrzés küldés előtt

Fél perc, és megóv a kínos helyzetektől:

1. **Nevek, dátumok, összegek:** egyeznek-e azzal, amit megadtál? Az AI néha kitalál egy határidőt vagy egy részletet.
2. **Megszólítás és aláírás:** jó hangnemben szól, és végig ugyanabban?
3. **A kérés:** egy mondatban kiderül, mit vársz a címzettől?
4. **A gépies fordulatok:** maradt benne a fenti listából?
5. **A címzettek:** jó emberek kapják, és nincs olyan a másolatban, akinek nem kellene látnia?

## Mire figyelj?

- **Bizalmas adat maradjon a céges eszközben.** Ügyféladatot, belső számokat csak olyan AI-ba írj, amelyet a munkahelyed engedélyez. Részletek: [Mit ne írj be egy AI-csevegőbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)
- **Ne küldd el olvasatlanul.** A levél a te neveddel megy ki, akkor is, ha az AI írta.
- **A tények tőled jönnek.** Ha valamit nem adtál meg, az AI kitalálja. A jó kérés legfontosabb része a pontos tényanyag.
- **Ismétlődő válaszokra készíts sablont.** Ha naponta ugyanazt a tíz kérdést kapod, a [válaszsablonok gyakori kérdésekre](/promptok/valaszsablonok-gyakori-kerdesekre/) prompttal egyszer elkészítheted őket.
