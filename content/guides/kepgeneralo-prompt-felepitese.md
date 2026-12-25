---
title: "Képgeneráló prompt felépítése: téma, kamera, fény, stílus"
seo_title: "Képgeneráló prompt felépítése lépésről lépésre"
summary: "Miért lesz a generált kép „majdnem jó”? Hét építőelem, képarány, felirat és javítókörök, kész példákkal ChatGPT-hez, Geminihez és Midjourney-hez."
date: "2026-11-15"
updated: "2026-12-26"
minutes: 10
order: 4
toc: true
related: [filmes-jelenet, termekfoto-webshopba, plakat-hatter-szoveghellyel]
---
A képgenerálók mindent kitalálnak, amit nem mondasz meg nekik. Ha annyit írsz, hogy „egy kávézó belseje”, a modell dönti el a napszakot, a nézőpontot, a színeket, a stílust és azt is, hány ember ül bent. Ezért lesz az eredmény szép, de nem az, amire gondoltál.

A megoldás az, hogy úgy írod le a képet, ahogy egy fotósnak vagy grafikusnak adnál megbízást. Ez az útmutató sorra veszi, mi kerüljön egy ilyen megbízásba, hogyan add meg a képarányt és a feliratot, és mit csinálj, ha az első kép nem jó.

## A váz egy mondatban

Egy jó képprompt nagyjából ebben a sorrendben halad:

**műfaj → téma → helyszín → kompozíció és nézőpont → fény → színek és hangulat → képarány → ami ne legyen rajta**

Nem kell mindegyik elem minden képhez. Egy gyors ötletképhez elég kettő-három. Ha viszont a kép valahová kikerül (webshopba, plakátra, bemutatóba), annál kevesebb újragenerálásod lesz, minél több elemet te döntesz el.

Az első helyre azért kerül a műfaj, mert az határozza meg az egész képet. „Valósághű fotó”, „lapos vektoros illusztráció”, „akvarell”, „3D render”: ha ez a mondat végén áll, a modell addigra sokszor már egy másik stílusban gondolkodik.

## 1. A téma: ki vagy mi van a képen?

Konkrétan, főnevekkel. Ahol fontos, adj meg kort, anyagot, méretet, mozdulatot.

| Gyenge | Jobb |
|---|---|
| egy nő dolgozik | húszas évei végén járó nő laptopon ír, mellette egy kávéscsésze |
| egy kutya | idős, őszülő pofájú labrador fekszik egy kockás pléden |
| egy szép bögre | matt, homokszínű kerámiabögre, kézzel formázott, enyhén egyenetlen peremmel |

Ha több szereplő vagy tárgy van, mondd meg, melyik a főszereplő, és hol áll a képen. A „mögötte”, „balra tőle”, „az előtérben” típusú helymeghatározásokat a mai modellek jól követik.

## 2. A helyszín és a környezet

A helyszín adja a kép hitelét. Egy-két jellemző részlet többet ér egy hosszú felsorolásnál: „régi pesti bérház konyhája, kopott csempe, ablakpárkányon fűszernövények”. Ha a háttér ne vonja el a figyelmet, mondd ki: „egyszínű, világosszürke háttér” vagy „erősen elmosódott háttér”.

## 3. Kompozíció és nézőpont

Honnan látjuk a jelenetet, és mennyit látunk belőle? Ehhez a filmes és fotós szavak a legpontosabbak, mert a modellek rengeteg ilyen leírással tanultak.

| Kifejezés | Mit kapsz |
|---|---|
| szemmagasságból | természetes, semleges nézet |
| alulról (békaperspektíva) | a téma nagyobbnak, erősebbnek hat |
| felülről (madártávlat) | áttekintés, alaprajzszerű kép |
| felülnézetből, merőlegesen | asztalon elrendezett tárgyak, ételfotó, „flat lay” |
| közeli | arc vagy tárgy, kevés környezet |
| félalak | derékig látszik a szereplő |
| teljes alak | tetőtől talpig, környezettel |
| totál | a helyszín a főszereplő, az ember kicsi benne |

Fotószerű képnél az objektív megnevezése is segít:

| Objektív | Hatás |
|---|---|
| nagy látószög (24 mm) | sok látszik a térből, belső terekhez, tájhoz |
| normál (50 mm) | olyan, ahogy a szem lát |
| portréobjektív (85 mm) | az arc nem torzul, a háttér szépen elmosódik |
| makró | apró részletek közelről |

A „kis mélységélesség” azt jelenti, hogy csak a téma éles, a háttér elmosódik. Ha később szöveget tennél a képre, kérj **üres teret**: „a szereplő a kép jobb harmadában, a bal oldal egyszínű és üres”.

## 4. A fény

A fény adja a kép hangulatát, mégis ez marad ki a leggyakrabban. Három dolgot adj meg: **honnan** jön, **milyen** (lágy vagy kemény), és **milyen színű**.

| Fény | Hangulat, mire jó |
|---|---|
| lágy ablakfény oldalról | természetes, otthonos, portréhoz és ételhez |
| aranyóra, alacsony napállás | meleg, nosztalgikus, hosszú árnyékok |
| borús, szórt nappali fény | egyenletes, árnyék nélküli, termékekhez |
| stúdiófény, nagy fényforrás elölről | tiszta, katalógusszerű |
| ellenfény | a téma körvonala világít, drámaibb |
| kemény déli napfény | erős árnyékok, nyári, poros hangulat |
| neon és utcai lámpák éjjel | városi, filmes, telített színek |

Az „ablakon beszűrődő lágy délelőtti fény balról” egyetlen félmondat, és teljesen más képet ad, mint ha a fényt meg sem említed.

## 5. Stílus, színek, hangulat

Írd le saját szavakkal a stílust, és adj meg két-három színt. Néhány használható műfajmegjelölés: valósághű fotó, filmes állókép, lapos vektoros illusztráció, ceruzarajz, akvarell, linómetszet hatású grafika, gyurmafigura, izometrikus 3D, retró plakát.

Élő művész, stúdió vagy konkrét film nevét ne használd. A leírás („lapos, vektoros illusztráció vastag körvonalakkal, lila és sárga színekkel”) ugyanúgy működik, és nem más munkáját másolod. Sok szolgáltató egyébként is visszautasítja vagy felpuhítja az ilyen kérést.

A hangulathoz egy-két szó elég: „nyugodt”, „feszült”, „játékos”, „ünnepélyes”. Ennél többet a fény és a színek mondanak el.

## 6. Képarány

A képarány nem utólagos kérdés: a modell másképp rendezi el a jelenetet álló és fekvő képen. Ha kivágással akarod utólag megoldani, gyakran épp a lényeg esik ki.

| Hová kell? | Képarány |
|---|---|
| Instagram-poszt | 4:5 (álló) vagy 1:1 |
| Story, Reels, TikTok, telefonháttér | 9:16 |
| YouTube-borító, blogfejléc, bemutató dia | 16:9 |
| Klasszikus fotó | 3:2 |
| Plakát, nyomtatott álló kép | 2:3 |

Chatbe épített generátornál (ChatGPT, Gemini) szavakkal is megadhatod: „fekvő, 16:9 arányú kép”. A Midjourney-ben a `--ar` paraméter való erre (például `--ar 4:5`), alapból négyzetes képet ad.

## 7. Ami ne legyen a képen

A leggyakoribb hívatlan vendégek: felirat, logó, vízjel, fölösleges emberek, plusz tárgyak, eltorzult kéz. Egy záró sor ezekről sok újragenerálást megspórol.

Chatbe épített generátornál írd le egyszerűen a prompt végére: „Ne legyen a képen felirat, logó vagy más ember.” A Midjourney-ben erre a `--no` paraméter szolgál (például `--no text, logo, people`). Ott ne a prompt szövegébe írd, hogy „no text”, mert a „text” szó épp behozhatja a feliratot.

## Felirat a képen

A mai modellek sokkal jobban írnak, mint egy-két éve: a Google a Nano Banana 3-nál a feliratok pontos irányítását ígéri, a Midjourney pedig a V9-nél hosszabb szövegrészeket is. Ennek ellenére a magyar, ékezetes szövegnél gyakori a hiba (kimaradt vagy rossz ékezet, elcserélt betű). Ha mégis a modellel íratod:

- **Idézőjelben add meg a pontos szöveget:** „A plakáton nagy betűkkel ez álljon: »Nyári vásár«.”
- **Legyen rövid.** Két-három szó még jól megy, egy bekezdés ritkán.
- **Mondd meg a helyét és a betűt:** „felül középen, vastag, talpatlan betűkkel, fehér színnel”.
- **Betűnként ellenőrizd**, mielőtt bárhol felhasználnád.

Nyomtatott anyagnál, logónál és árnál biztosabb, ha üres helyet hagyatsz, és a szöveget egy szerkesztőben (Canva, Photoshop, akár PowerPoint) teszed rá.

## Eszközönként

**ChatGPT.** A november eleji Images 2.6 frissítés óta minden csomagban gyorsabb a képgenerálás, és a szerkesztésnél [a képen meg is jelölheted](https://openai.com/index/introducing-images-2-6/), melyik részt kell megváltoztatni. Természetes, teljes mondatokkal írt prompttal dolgozik a legjobban, magyarul is. Az egymás utáni javításokat ugyanabban a chatben kérd.

**Gemini.** A Gemini appban 18 év felett a [Nano Banana 3](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/) készíti a képeket, és [több referenciaképet is elfogad](https://support.google.com/gemini/answer/14286560). Referenciaképekből, színekből és betűtípusokból saját stílust menthetsz el, amelyet a promptban @ jellel hívsz elő. A kép egyes elemeit külön is módosíthatod, és átlátszó hátterű képet is kérhetsz.

**Midjourney.** Az alapértelmezett verzió december 9. óta [a V9](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version), amely a dokumentáció szerint négyszer hosszabb promptot is követ, mint a V8.2. Itt a prompt mellett paraméterekkel is irányítasz: `--ar` a képarány, `--no` a kizárás, `--raw` a kevésbé „feldíszített”, a szöveghez hívebb kép, `--s` (stylize) a művészi szabadság mértéke, `--c` (chaos) a változatok közti eltérés. A stílus átvételére a `--sref` való egy referenciaképpel, az erősségét a `--sw` állítja 0 és 1000 között. Régebbi cikkekben még `--cref` vagy `--oref` szerepel: ezekre a V9-ben ne építs, a helyüket a webes Edit funkció vette át. Midjourney-ben az angol prompt általában pontosabb eredményt ad (erről bővebben: [Magyarul vagy angolul promptolj?](/utmutatok/magyarul-vagy-angolul/)).

## Három példa összerakva

Az alábbi promptok mintaként szolgálnak, a saját helyzetedhez igazítsd őket.

**Blogfejléc, fotószerű:**

> Valósághű fotó: húszas évei végén járó nő laptopon ír egy kávézó ablak melletti asztalánál, mellette kávéscsésze. Szemmagasságból, 50 milliméteres objektívvel, a háttér enyhén elmosódott. Balról lágy délelőtti ablakfény. Meleg, visszafogott színek: barna, krém, mélyzöld. A nő a kép jobb harmadában ül, a bal oldalon üres tér marad. Fekvő, 16:9 arányú kép. Ne legyen a képen felirat, logó vagy más ember.

**Termékfotó webshopba:**

> Katalógusszerű termékfotó: matt, homokszínű, kézzel formázott kerámiabögre egy világos tölgyfa asztalon. Enyhén felülről, közelről, a bögre fogója jobbra néz. Szórt, egyenletes nappali fény, lágy árnyék a bögre alatt. Világos, semleges háttér. 4:5 arányú álló kép. Ne legyen rajta felirat, logó vagy más tárgy.

**Ugyanez Midjourney-ben, angolul, paraméterekkel:**

> product photo of a matte sand-colored handmade ceramic mug on a light oak table, slightly high angle, close-up, handle facing right, soft diffused daylight, soft shadow, neutral light background --ar 4:5 --raw --no text, logo, props

## Ha az első kép nem jó

Ne kezdd elölről, és ne írd újra az egész promptot. Nézd meg, **melyik elem** csúszott el, és csak azt javítsd, ugyanabban a chatben:

1. **Első kör:** elküldöd a teljes promptot.
2. **Második kör, célzott javítás:** „Jó, de a fény legyen melegebb, és a nő ne nézzen a kamerába, hanem a laptopra. Minden más maradjon.”
3. **Harmadik kör, finomítás:** „A kávéscsésze legyen fehér, a bal oldali üres rész pedig világosabb.”

Egyszerre egy-két dolgot változtass. Így megtanulod, melyik mondat mit okoz, és nem rontod el azt, ami már jó volt. Ha három-négy kör után is rossz irányba megy, akkor érdemes új chatben, átírt prompttal kezdeni, mert a korábbi körök „beragadhatnak”.

Midjourney-ben más a logika: ott egyszerre négy változat készül, és a legjobbat viszed tovább a variálás vagy az Edit gombokkal. Ha egy képet később is meg akarsz ismételni kis változtatással, jegyezd fel a `--seed` számát.

## Gyakori hibák

- **Hangulatszavak tényleírás helyett.** A „gyönyörű, lenyűgöző, csodálatos” semmit nem mond a képről. Írd le, mitől lenne gyönyörű.
- **Egymásnak ellentmondó kérés.** „Minimalista, sok részlettel”, „sötét, napsütéses”: a modell valahogy kompromisszumot köt, és egyik sem lesz igazán.
- **Túl sok szereplő és tárgy.** Öt-hat fontos elem fölött nő a hibák száma. Inkább kevesebbet, pontosabban.
- **Kimaradt képarány.** Utólag kivágva épp a lényeg esik le.
- **Valódi ember kérése.** Ismert vagy megnevezett személy helyett kérj kitalált szereplőt; saját magadról pedig a saját fotódból dolgoztass (erről szól a [saját fotó átalakítása](/utmutatok/sajat-foto-atalakitasa-ai-val/) útmutató).

## Gyors ellenőrzőlista generálás előtt

- Megvan a műfaj az elején?
- Konkrét a téma, és tudni, ki a főszereplő?
- Megadtad a nézőpontot és a fényt?
- Van két-három szín vagy egy hangulatszó?
- Megvan a képarány?
- Leírtad, mi ne legyen a képen?

A könyvtár képgeneráló promptjai ezeket az elemeket külön mezőkben kérik, így elég a saját elképzelésedet beírni. Ha sorozatot készítesz, ugyanazzal a stílussal, az [egységes képsorozatról](/utmutatok/egyseges-kepsorozat-ai-val/) szóló útmutató segít.

## Források

- [OpenAI: Images 2.6 bemutatása](https://openai.com/index/introducing-images-2-6/)
- [Gemini súgó: képek készítése és szerkesztése](https://support.google.com/gemini/answer/14286560)
- [Midjourney: verziók](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version)
- [Midjourney: stílusreferencia](https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference)
