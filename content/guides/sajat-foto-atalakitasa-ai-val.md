---
title: "Saját fotó átalakítása AI-jal: profilkép, avatar, új háttér"
seo_title: "Saját fotó átalakítása AI-jal: így csináld"
summary: "Profilkép, rajzfilmes avatar vagy új háttér a saját fotódból úgy, hogy felismerhető maradj: kész promptok, javítókörök és a gyakori hibák."
date: "2026-11-15"
updated: "2026-11-23"
minutes: 9
order: 11
toc: true
related: [profilkep-sajat-fotobol, rajzfilmes-avatar, kisallat-portre]
---
A képgenerálás egyik legnépszerűbb felhasználása ma már nem az, hogy a semmiből kérünk képet, hanem hogy egy meglévő fotót alakíttatunk át: jobb háttér, rendezettebb öltözet, más stílus. A chatbotokba épített képgenerátorok ezt tudják: feltöltöd a képet, és leírod, mi változzon.

A nehézség az, hogy a modell szívesen változtat azon is, amin nem kellene. A végeredmény szép, csak éppen már nem te vagy rajta. Ez az útmutató arról szól, hogyan kerüld el ezt.

Ha nem átalakítanád, csak feljavítanád a képet (élesség, zaj, régi fotó), a [fotók feljavításáról](/utmutatok/fotok-feljavitasa-ai-jal/) szóló útmutatót nézd.

## Melyik eszközzel?

**ChatGPT.** A szövegmező melletti **+** jellel töltöd fel a fotót, és leírod, mit szeretnél. A november eleji Images 2.6 frissítés óta [a képen meg is jelölheted](https://openai.com/index/introducing-images-2-6/), melyik részét kell módosítani, ami háttér- vagy ruhacserénél sokat segít. Az OpenAI szerint a szereplők a többszöri szerkesztés során is egységesebbek maradnak.

**Gemini.** Szintén a **+** jellel tölts fel. Az első feltöltésnél a Gemini rövid nyilatkozatot kér arról, hogy jogod van a képhez. A Flash vagy Pro modell mellett a Nano Banana 2 dolgozik, amely [több referenciaképet is elfogad](https://support.google.com/gemini/answer/14286560). Figyelj arra, hogy a gyors Flash-Lite mód nem többszöri szerkesztésre készült, és hogy a Google szerint saját fiókkal képet szerkeszteni csak 18 éven felül lehet.

**Midjourney.** A V8-as modellekben a weboldal Edit funkciójával dolgozhatsz, amely [legfeljebb négy referenciaképet](https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference) kezel. Előfizetés kell hozzá, és inkább stilizált, látványos képekhez erős; ha az arcod hű megtartása a cél, a chatbe épített eszközökkel általában kevesebb a javítgatás.

Mindhárom szolgáltatás elérhető Magyarországon, és a ChatGPT meg a Gemini magyar promptot is jól ért.

## Az alapszabály: előbb azt mondd meg, mi marad

A legtöbben azzal kezdik, mit szeretnének megváltoztatni. Fordítsd meg a sorrendet:

> A csatolt képen látható személy maradjon pontosan ugyanaz: arcvonások, arcforma, szemszín, bőrtónus, hajszín. Ne szépíts, ne fiatalíts.

Csak ezután jöjjön, hogy mi legyen más: a háttér, a ruha, a fény, a stílus. Az oldal képgeneráló promptjainál ezt egy kattintással hozzáadhatod: a „Csatolt kép alapján” sorban választhatsz, hogy a szereplő maradjon, vagy csak a stílust, illetve a kompozíciót vegye át a modell.

## A négyrészes sablon

Szinte minden átalakításhoz ez a váz működik. Másold ki, és töltsd ki a saját adataiddal:

> **Ami marad:** a csatolt képen látható személy arca, arcformája, szemszíne, bőrtónusa, haja és testalkata. Ne szépíts, ne fiatalíts, ne vékonyíts.
> **Ami változik:** [háttér / ruha / fény / stílus, konkrétan].
> **Ami semmiképp ne változzon:** [szemüveg, anyajegy, szakáll, ékszer, ami rád jellemző].
> **Formátum:** [képkivágás, képarány, például fej-váll kép, 1:1].

A harmadik sor azért kell külön, mert a modellek előszeretettel tüntetik el a szemüveget, a szeplőket vagy egy anyajegyet, amitől az ismerőseid épp felismernének.

## Négy tipikus feladat kész prompttal

Az alábbi promptok mintaként szolgálnak, a zárójeles részeket cseréld a sajátodra.

### Profilkép hétköznapi fotóból

> A csatolt fotóból készíts LinkedIn-profilképet. Ami marad: az arcom, az arcformám, a szemszínem, a bőröm textúrája és a hajam. Ne szépíts, ne simítsd ki a bőrt. Ami változik: sötétkék zakó, alatta fehér ing; semleges, világosszürke, enyhén elmosódott háttér; lágy, egyenletes fény elölről. Fej-váll képkivágás, egyenesen a kamerába nézek, természetes, enyhe mosollyal. Négyzetes kép.

Jó kiinduló fotó kell hozzá: szemből készült, éles, egyenletesen megvilágított kép, napszemüveg és erős szűrő nélkül. A kész prompt az oldalon is megvan: [profilkép saját fotóból](/promptok/profilkep-sajat-fotobol/).

### Rajzfilmes vagy 3D avatar

Itt a stílus változik, ezért sorold fel azt a három-négy ismertetőjegyet, amelynek meg kell maradnia.

> A csatolt fotó alapján készíts rólam rajzolt avatart. Felismerhető maradjon: rövid, göndör, sötétbarna haj, kerek, fekete keretes szemüveg, rövid szakáll, barna szem. Stílus: lapos, vektoros illusztráció vastag körvonalakkal, kevés árnyalással, meleg narancs és mélykék színekkel. Mellkasig látszódjak, egyszínű, világos háttér előtt. Négyzetes kép.

A stílust saját szavakkal írd le; létező stúdió, film vagy rajzfilm nevét ne használd. Egy ilyen leírás pontosabb is, mert te döntöd el, mi legyen a képen.

### Háttércsere

> A személy, a testtartása, a ruhája és a fények iránya maradjon pontosan ugyanaz. Csak a hátteret cseréld le: világos, modern iroda, nagy ablakokkal, erősen elmosódva. A háttér fénye illeszkedjen a személyen lévő fényhez.

Az utolsó mondat a lényeg: ha a háttér fénye nem egyezik az arcodon lévővel, a kép azonnal „kivágott és beillesztett” hatású lesz. ChatGPT-ben jelöld is meg a hátteret a képen.

### Ruhacsere vagy rendezettebb öltözet

> Az arcom, a hajam, a testtartásom és a háttér maradjon változatlan. Csak a ruhát cseréld: a pólót cseréld le egy sötétzöld, egyszerű kötött pulóverre. A pulóver gyűrődései és árnyékai illeszkedjenek a testtartásomhoz.

## Javítókörök: ha valami elcsúszik

Ne kezdd újra az egészet. Ugyanabban a chatben mondd meg pontosan, mi a baj, és tedd hozzá, hogy minden más maradjon. Néhány gyakori hiba és a rá adható válasz:

| Ami történt | Amit írj |
|---|---|
| túl sima, „műanyag” bőr | Add vissza a bőr természetes textúráját, a pórusokat és az apró egyenetlenségeket. |
| más lett a szemszín | A szemem barna, ahogy az eredeti fotón. Csak ezt javítsd. |
| eltűnt a szemüveg vagy az anyajegy | Tedd vissza a szemüveget pontosan olyan kerettel, mint az eredeti képen. |
| fiatalabbnak, vékonyabbnak tűnök | Ne fiatalíts és ne vékonyíts. Az arcom és a testalkatom legyen olyan, mint az eredeti fotón. |
| túl tökéletes, fehér fogak | A fogaim legyenek természetesek, ne fehérítsd őket. |
| a haj formája megváltozott | A hajam rövidebb, és a választék a bal oldalon van, ahogy az eredeti képen. |

Ha két-három javítás után is egyre távolabb kerül az eredmény, nyiss új chatet, töltsd fel újra az eredeti fotót, és a sablonban írd hangsúlyosabban azt, ami félrecsúszott. A javított képet ne töltsd fel újra kiindulásnak, mert minden kör egy kicsit eltávolít az eredeti arcodtól.

## Milyen fotót tölts fel?

- **Éles és jól megvilágított.** A modell abból dolgozik, amit lát.
- **Szemből vagy enyhén oldalról.** Erősen elfordított fejnél több a torzulás.
- **Egyedül szerepelsz rajta.** Csoportképről a modell nem tudja, kiről van szó; ha mégis ilyen a kép, előbb vágd ki magad.
- **Két-három kép jobb, mint egy.** Több nézetből pontosabban megtartja az arcodat, és a Gemini meg a Midjourney Edit is kezel több referenciát.
- **Szűrő nélkül.** A szépítő filterek simítását a modell tényként kezeli, és tovább erősíti.

## Mielőtt bárhol használod

Tedd egymás mellé az eredeti és az új képet, és nagyítsd ki. Nézd meg a szemeket, a fülek és a haj vonalát, a kezeket és az ujjakat, valamint a háttérben lévő feliratokat. A torzulás többnyire ezeken a részeken bújik meg, és kis méretben nem tűnik fel.

Ha a kép üzleti célra kell (céges oldalra, hirdetésbe), olvasd el az [AI-képek marketingben való használatáról](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) szóló útmutatót is, mert bizonyos esetekben jelölni kell, hogy a kép AI-jal készült.

## Mikor ne használd?

- **Hivatalos okmányhoz.** Személyi igazolványba, útlevélbe, jogosítványba valódi, szerkesztetlen fotó kell.
- **Ha már nem hasonlít rád.** Egy profilképnek az a dolga, hogy felismerjenek róla. Ha a kép egy szebb idegent mutat, az állásinterjún vagy az első találkozón visszaüt.
- **Más ember fotójával, engedély nélkül.** Barátról, kollégáról, ismerősről csak a beleegyezésével készíts képet.
- **Gyerekfotóval.** Gyerekről készült képet ne tölts fel nyilvános szolgáltatásba.

## Mi történik a feltöltött képpel?

A fotó a szolgáltató szerverére kerül, és a beállításaidtól függően megőrizhetik. Egyes szolgáltatások ma már kifejezetten tárolnak referenciaképet vagy avatart rólad, hogy ne kelljen mindig újra feltölteni: a Gemini például arcból és hangból készíthet avatart, amelyet meg is oszthatsz másokkal. Ez kényelmes, de érdemes tudatosan dönteni róla, és megnézni a fiókod adatvédelmi beállításait, mielőtt arcképet töltesz fel. Erről bővebben a [Mit ne írj be egy AI-chatbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/) útmutató szól.

## Források

- [OpenAI: Images 2.6 bemutatása](https://openai.com/index/introducing-images-2-6/)
- [Gemini súgó: képek készítése és szerkesztése](https://support.google.com/gemini/answer/14286560)
- [Midjourney: Omni Reference és az Edit modell](https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference)
