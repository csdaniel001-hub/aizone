---
title: "Profi képgenerálás: a teljes munkafolyamat a megbízástól a kész képig"
seo_title: "Profi AI képgenerálás: a teljes munkafolyamat"
summary: "Hogyan dolgoznak azok, akik AI-jal ügyfélnek, webshopnak vagy kampányhoz gyártanak képet? Megbízás, képarány, eszközválasztás, prompt, javítás, minőségellenőrzés és utómunka egy helyen."
date: "2026-11-16"
updated: "2026-11-16"
minutes: 8
order: 4.1
related: [termekfoto-webshopba, plakat-hatter-szoveghellyel, blogcikk-boritokep, kozossegi-poszt-hatterkep]
---
Aki csak kipróbálja a képgenerálást, egy promptot ír, és megnézi, mi jön ki. Aki használható anyagot gyárt vele, az folyamatban dolgozik: előre tudja, hová kerül a kép, mekkora legyen, mi legyen rajta, és mi nem. A különbség nem a prompt hosszában van, hanem abban, hogy a döntések a generálás *előtt* születnek meg.

Ez az útmutató azt a sorrendet mutatja be, amelyben egy kép a megbízástól a kész fájlig eljut. Ha még nem olvastad, előbb érdemes átfutni a [képgeneráló prompt öt építőelemét](/utmutatok/kepgeneralo-prompt-felepitese/): itt arra építünk.

## 1. Megbízás: öt kérdés a generálás előtt

Egy grafikus sem kezd neki a munkának úgy, hogy nem tudja, mire kell a kép. Írd le magadnak (vagy kérd el az ügyféltől) ezt az öt dolgot:

1. **Mi a kép feladata?** Eladni egy terméket, hangulatot teremteni egy cikkhez, megállítani a görgetést egy hirdetésben? Más kép kell mindháromhoz.
2. **Hol jelenik meg?** Ebből következik a képarány és a felbontás (lásd a táblázatot lent).
3. **Kerül-e rá szöveg?** Ha igen, hová, és mekkora helyet foglal. Ezt üres területként kell tervezni.
4. **Milyen színek és hangulat illenek a márkához?** Két-három szín és három jelző elég („letisztult, meleg, prémium”).
5. **Mi nem lehet a képen?** Versenytárs, más márka logója, valós személy, olyan termékváltozat, amit nem árulsz.

Ha ezt a listát egyszer kitöltöd egy márkához, a következő tíz képnél már csak bemásolod.

## 2. Képarány és felbontás: a csatorna dönt

A leggyakoribb profi hiba nem a csúnya kép, hanem a rossz formátum: négyzetes kép story-ba, ahol a lényeg kilóg a vágásból. Válaszd ki a képarányt **a generálás előtt**, és add meg a promptban vagy az eszköz beállításaiban.

| Hová kerül? | Képarány | Megjegyzés |
|---|---|---|
| Instagram- és Facebook-hírfolyam | 4:5 vagy 1:1 | a 4:5 nagyobb helyet foglal a telefonon |
| Story, Reels, TikTok | 9:16 | fent és lent hagyj üres sávot a felületi elemeknek |
| Weboldal fejléc, YouTube-indexkép | 16:9 | a szöveghely legyen az egyik oldalon |
| Blogborító, linkmegosztás | kb. 1,91:1 | a széleket a felületek levághatják |
| Webshop termékkép | 1:1 | egységes háttér az összes terméknél |
| Nyomtatott plakát, szórólap | a papírméret aránya | lásd a nyomdai résznél |

A képgenerálók általában 1-2 megapixeles képet adnak. Webre és közösségi médiába ez bőven elég, nyomtatáshoz viszont felskálázás kell (erről lent).

## 3. Referenciák: mutasd meg, ne csak mondd

Egy profi munka ritkán indul üres lapról. Gyűjts össze három-öt képet, amelyek megmutatják az irányt: saját korábbi fotóid, a márka meglévő anyagai, egy szín- vagy anyagminta. A legtöbb mai eszköz elfogad feltöltött referenciaképet, és ebből sokkal pontosabban dolgozik, mint a leírásból.

Két szabály:

- **Saját vagy jogtiszta képből dolgozz.** Más fotós vagy grafikus munkáját ne töltsd fel azzal, hogy „ilyet csinálj”: az eredmény túl közel kerülhet az eredetihez.
- **A stílust írd le szavakkal is.** A „puha, szórt fény, pasztell háttér, sok levegő a téma körül” leírás akkor is működik, ha nincs kéznél referencia, és nem köt egyetlen képhez.

Ha nincs még színpalettád, a [színpaletta-generátorral](/szinpaletta/) pár kattintással összeállíthatsz egyet, és a prompt-exporttal egyből a leírásba másolhatod.

## 4. Melyik eszközt mire?

Az eszközök gyorsan változnak, ezért itt nem verziószámokat, hanem erősségeket érdemes megjegyezni (2026 novemberi állapot szerint):

| Eszköztípus | Példák | Mire a legjobb? |
|---|---|---|
| Csevegőbe épített képgenerátor | ChatGPT, Gemini | beszélgetős finomítás, meglévő kép átszerkesztése lépésenként, szövegértés |
| Esztétikára hangolt generátor | Midjourney | hangulatos, stílusos képek, sok változat gyorsan |
| Szerkesztőprogramba épített AI | Adobe Firefly, Photoshop, Canva | meglévő fotó kiegészítése, háttércsere, retus, kész sablonba illesztés |
| Nyílt, helyben futtatható modellek | különféle nyílt modellek | teljes kontroll, nagy mennyiség, de technikai tudást igényel |

A gyakorlatban a profik ritkán használnak egyetlen eszközt. Tipikus út: az alapképet egy generátor adja, a javításokat a csevegőben kérik lépésenként, a végső simítás (szöveg, színkorrekció, méretre vágás) pedig szerkesztőprogramban történik.

## 5. A prompt profi sorrendben

A modell nem olvas olyan figyelmesen, mint egy ember: ami a prompt elején áll, az általában nagyobb súlyt kap. Ezért a fontos dolgok kerüljenek előre. Egy bevált sorrend:

1. **Médium és formátum:** „Valósághű reklámfotó, 4:5 álló formátum.”
2. **Téma:** mi a főszereplő, pontosan.
3. **Kompozíció:** hol áll a téma, hová kerül az üres hely a szövegnek.
4. **Kamera:** nézőpont, objektív, mélységélesség.
5. **Fény:** irány, minőség, színhőmérséklet.
6. **Anyagok és felületek:** matt, fényes, üveg, fém, textil. Ezen múlik, hogy valódinak hat-e a kép.
7. **Színek és hangulat:** a márka két-három színe, három jelző.
8. **Tiltólista:** felirat, logó, vízjel, extra tárgyak, emberek.

Egy összerakott példa:

> Valósághű reklámfotó, 4:5 álló formátum. Matt fekete termoszkulacs áll egy nedves, sötét palakövön, a kulacs oldalán apró vízcseppek. A kulacs a kép alsó harmadában, középtől kissé balra; a felső harmad üres, sötét háttér maradjon a szövegnek. Enyhén alulról, 85 mm-es objektívvel, a háttér erősen életlen. Hátulról és jobbról keskeny, kemény fény rajzolja ki a kulacs körvonalát, elölről nagyon halvány derítés. Hideg, kékesszürke tónusok, egyetlen meleg narancs fényfolt a háttérben. Hűvös, prémium, sportos hangulat. Ne legyen a képen felirat, logó, márkajelzés vagy más tárgy.

Magyarul is jól működik a legtöbb eszköz, de ha egy részlet nem jön át, próbáld ki angolul is. Erről bővebben: [Magyarul vagy angolul promptolj?](/utmutatok/magyarul-vagy-angolul/)

## 6. Javítás: egyszerre egy változó

Az első kép szinte soha nem a végleges. A profik ilyenkor sem kezdik újra, hanem célzottan javítanak:

- **Kérj több változatot**, és válaszd ki azt, amelyiknek a *kompozíciója* jó. A színt és a fényt könnyebb utólag igazítani, mint a beállítást.
- **Egyszerre egy dolgot változtass:** „ugyanez, csak a fény legyen melegebb”. Ha egyszerre öt dolgot kérsz, nem tudod, melyik mondat mit rontott el.
- **Mondd meg, mi maradjon:** „A kulacs formája, színe és helye maradjon pontosan ugyanaz, csak a háttér legyen világosabb.”
- **Kijelölős szerkesztés:** sok eszközben ki lehet jelölni a kép egy részét, és csak azt újragenerálni. Egy elrontott kézre vagy egy fölösleges tárgyra ez a leggyorsabb megoldás.

Ha egy kép három-négy javítás után is rossz irányba megy, akkor a prompt alapjaiban hibás. Ilyenkor érdemes visszalépni a megbízáshoz, és a leírást átírni, nem tovább foltozni.

## 7. Minőségellenőrzés: a tíz leggyakoribb hiba

Mielőtt egy kép kikerül, nézd meg 100%-os nagyításon is. Ezek a tipikus árulkodó jelek:

1. **Kezek és ujjak:** szám, hajlás, összeolvadó ujjak.
2. **Szemek és fogak:** eltérő irányba néző szemek, túl sok vagy egybefolyó fog.
3. **Szöveg:** értelmetlen betűk a háttérben, címkéken, táblákon.
4. **Logók és márkajelek:** a modell néha kitalál egy logót, vagy egy létezőre emlékeztetőt rajzol.
5. **Fizika:** árnyék, ami nem a fényforrás felől esik; tükröződés, ami nem azt mutatja, ami a tükör előtt van.
6. **Perspektíva:** asztal, polc, épület, ami nem egyenes, vagy nem illeszkedik a térbe.
7. **Ismétlődés:** ugyanaz a levél, kő, arc többször a háttérben.
8. **Anyaghibák:** üveg, ami nem átlátszó; fém, ami műanyagnak tűnik.
9. **Termékhűség:** ha valódi terméket ábrázolsz, egyezik-e a forma, a szín, a kupak, a címke?
10. **Széleken lévő részletek:** a kép szélén gyakran torzul a tárgy vagy a háttér.

## 8. Utómunka: amitől a jó kép késznek látszik

A generált kép nyersanyag. Néhány perc utómunka teszi profivá:

- **Vágás és igazítás:** a végső képarányra vágás, a horizont kiegyenesítése.
- **Színkorrekció:** ugyanaz a beállítás minden képre egy sorozaton belül, így egységesnek hatnak.
- **Szöveg rátétele:** a feliratot mindig szerkesztőben tedd rá, ne generáltasd. A magyar ékezeteket a képgenerálók gyakran elrontják.
- **Felskálázás:** nagyobb méret kell? A legtöbb képgenerátorban és szerkesztőprogramban van AI-felskálázó, amely a részleteket is pótolja, nem csak felnagyítja a pixeleket.
- **Export:** webre JPG vagy WebP sRGB színtérben, áttetsző háttérhez PNG.

### Nyomdai anyagnál

A nyomda általában 300 dpi felbontást kér. Ebből kiszámolható a szükséges pixelméret: milliméter ÷ 25,4 × 300.

| Méret | Szükséges pixel (300 dpi) |
|---|---|
| A5 (148 × 210 mm) | 1748 × 2480 |
| A4 (210 × 297 mm) | 2480 × 3508 |
| A3 (297 × 420 mm) | 3508 × 4961 |

Ehhez szinte mindig felskálázás kell. A színeket nyomtatás előtt egyeztesd a nyomdával, mert a képernyőn látott élénk színek papíron tompábbak lehetnek. Plakátnál, molinónál, amit távolról néznek, kisebb felbontás is elfogadható: ezt is a nyomda tudja megmondani.

## 9. Napló: a következő képhez

A legtöbb időt az viszi el, hogy egy jól sikerült kép után nem emlékszel, mivel készült. Vezess egyszerű jegyzetet minden használt képről: eszköz, dátum, a teljes prompt, a referenciák, és hogy mit javítottál utólag. Egy sorozat következő képénél ebből indulsz, nem a nulláról. Erről szól részletesen az [egységes képsorozatról szóló útmutató](/utmutatok/egyseges-kepsorozat-ai-val/).

## Röviden

A jó AI-kép nem szerencse kérdése. Előbb döntsd el, hová kerül és mi a feladata, válaszd ki a formátumot, adj referenciát, írd meg a promptot fontossági sorrendben, javíts egyszerre egy dolgot, ellenőrizd nagyításon, és fejezd be utómunkával. Ha marketinganyagot gyártasz, olvasd el a [fotorealisztikus marketingképekről](/utmutatok/fotorealisztikus-marketingkepek-ai-val/) és az [AI-képek jogi és jelölési szabályairól](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) szóló útmutatót is.
