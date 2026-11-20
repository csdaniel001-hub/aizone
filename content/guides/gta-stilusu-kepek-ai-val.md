---
title: "GTA VI stílusú képek AI-jal: a prompt, ami tényleg működik"
seo_title: "GTA VI stílusú képek AI-jal: prompt Geminihez"
summary: "Kipróbált prompt Geminihez és Midjourney-hez a GTA VI plakátjainak stílusában, és így alakíthatod át vele a saját autódról vagy magadról készült fotót."
date: "2026-11-20"
updated: "2026-11-20"
minutes: 15
order: 34
toc: true
image: /assets/utmutatok/gta-hero.webp
image_alt: "Illusztráció: platinaszőke, rövid hajú nő mentazöld ingben, karba tett kézzel, mögötte lila pálma- és szállodasziluettek, pasztell naplementés ég"
image_caption: "Az útmutató promptjával készült Geminiben, utómunka nélkül"
related: [karakter-illusztracio, portre-kitalalt-szemelyrol, plakat-hatter-szoveghellyel, egyseges-kepi-stilus-sorozathoz]
---
A GTA VI plakátjait és szereplőképeit első pillantásra fel lehet ismerni. Sokan szeretnének ilyen képet magukról vagy egy kitalált szereplőről, csakhogy a legtöbb próbálkozásból képregényes, neonos, vastag kontúros rajz lesz, ami inkább a húsz évvel ezelőtti részekre emlékeztet.

Mi is belefutottunk ebbe. Ez az útmutató azt a promptot adja a kezedbe, amelyik végül bevált, megmutatja, hogyan alakítsd át vele a saját autódról vagy magadról készült fotót, és azokat a próbálkozásokat is, amelyek nem jöttek be.

**Minden képet mi készítettünk az itt közölt promptokkal, Geminiben, Midjourney-ben és ChatGPT-ben, utómunka nélkül.** A fő eszköz a Gemini, mert ingyen is kipróbálható, és ezzel a prompttal adta a legmegbízhatóbb eredményt.

## 1. Mitől GTA VI-os egy kép?

Ha szétszeded a stílust, öt dolog adja ki. A prompt mind az ötöt külön megnevezi, ezért működik.

1. **Részletes, valósághű alak.** Az arc és az arányok élethűek, nem rajzfilmesek. A figura teljes színben, sok részlettel készül.
2. **Vékony, sötét kontúr.** Tiszta, finom vonal fut a figura körül. A vastag, képregényes tusvonal a régebbi részek jellemzője.
3. **Szögletes, éles szélű árnyékfoltok.** Az árnyék nem lágy átmenet, hanem határozott, sarkos folt az arcon és a ruhán.
4. **Meleg, sárga peremfény és rózsaszín árnyék.** A figura szélén világos, sárgás fénycsík fut végig, mintha hátulról sütné a nap. Az árnyékos részekbe rózsaszín vegyül.
5. **Lapos, lila háttér.** Ez a legfontosabb. A háttér két lila árnyalatból álló sziluett: pálmák és art deco épületek részletek nélkül. Fölötte sima pasztell ég, amely lilából rózsaszínen át barackszínbe megy át. A részletes, meleg figura ettől válik el élesen a háttértől.

Amikor a prompt csak annyit mond, hogy „naplementés Miami, erős kontúr, telített színek”, a generátor részletes, színes hátteret rajzol autókkal és neonfényekkel. Az szép lehet, de más stílus.

## 2. A prompt

Ezt másold be egy az egyben. Angolul hagytuk, mert a stílus- és fényleírásokat a képgenerátorok így értik a legpontosabban.

```prompt
Official-artwork-style digital illustration for a modern open-world crime game set in Florida. Waist-up portrait of a confident woman in her early thirties with short platinum blonde hair, round sunglasses pushed up on her head, a mint green bowling shirt and a thin gold chain, arms crossed, looking at the camera. The figure is fully colored and highly detailed: realistic proportions, lifelike face, clean thin dark outlines, crisp hard-edged angular shadow shapes, bright warm yellow rim light on the edges of the figure, pink tints in the shadows. The entire background is a flat monochrome lavender-purple duotone: simple low-contrast silhouettes of palm trees and art deco hotels in two purple tones with no detail and no green, under a smooth pastel gradient sky from violet to pink to peach orange at the horizon. Strong separation between the detailed warm figure and the flat purple background. No vehicles, no text, no logos
```

A cikk tetején látható fekvő kép ebből a szövegből készült Geminiben. Egy másik futtatásból, álló képarányban ez lett:

![Illusztráció álló képen: rövid, platinaszőke hajú nő pálmamintás mentazöld ingben, karba tett kézzel, mögötte halvány lila pálma- és épületsziluettek](/assets/utmutatok/gta-gemini-no.webp "Gemini, álló képarányban. Vékony kontúr, sárga peremfény a kar és a váll szélén, kétszínű lila háttér.")

A két arc különbözik, mert a generátor minden futtatásnál új szereplőt talál ki. A stílus viszont mindkétszer ugyanaz maradt, és ez a lényeg.

### Melyik mondat mit csinál?

- **„Official-artwork-style digital illustration for a modern open-world crime game set in Florida”:** megadja a műfajt a játék neve nélkül. A „modern” szó számít, enélkül a régebbi, képregényes stílus felé húz.
- **„Waist-up portrait … looking at the camera”:** a szereplő leírása. Ezt a részt cseréled majd a sajátodra.
- **„clean thin dark outlines, crisp hard-edged angular shadow shapes”:** vékony kontúr és sarkos árnyékfoltok.
- **„bright warm yellow rim light … pink tints in the shadows”:** a sárga peremfény és a rózsaszín árnyék.
- **„flat monochrome lavender-purple duotone … no detail and no green”:** a kétszínű lila háttér. A „no green” azért kell, mert a generátor különben zöldre színezi a pálmákat, és odavan a hatás.
- **„Strong separation between the detailed warm figure and the flat purple background”:** kimondja, hogy a figura és a háttér másképp legyen megrajzolva.
- **„No vehicles, no text, no logos”:** nem kerül a képre autó, kitalált felirat és logószerű folt.

### Mennyit számít a stílusleírás?

Ugyanazt a szereplőt kértük stílusleírás nélkül is, új beszélgetésben:

```prompt
Generate an image: Waist-up portrait of a confident woman in her early thirties with short platinum blonde hair, round sunglasses pushed up on her head, a mint green bowling shirt and a thin gold chain, arms crossed, looking at the camera. Background: palm trees and art deco hotels at sunset. No vehicles, no text, no logos. Vertical 9:16 image.
```

Húzd a csúszkát a két kép között:

{elotte-utana}
![Fotószerű kép: rövid, platinaszőke hajú nő mentazöld ingben, karba tett kézzel egy pálmafás sétányon, mögötte kivilágított art deco szállodák naplementekor](/assets/utmutatok/gta-elotte.webp "Stílusleírás nélkül")
![Illusztráció: rövid, platinaszőke hajú nő mentazöld ingben, karba tett kézzel, mögötte lila sziluettek és pasztell ég](/assets/utmutatok/gta-gemini-no.webp "A teljes prompttal")

Stílusleírás nélkül a Gemini egy hétköznapi fotót adott. A szereplő leírása tehát keveset számít, a stílust a prompt második fele hozza.

## 3. Így cseréld le a szereplőt

A promptnak két része van, és csak az egyikhez kell hozzányúlnod.

- **Cserélhető:** a „Waist-up portrait of …” kezdetű mondat (ki van a képen, mit visel, mit csinál), és a háttérsziluett tárgya (itt „palm trees and art deco hotels”).
- **Marad szóról szóra:** minden más.

Példa: ötvenes férfi egy út menti motel előtt. A szereplő mondatát és a háttérben az „art deco hotels” részt „a roadside motel”-re cseréltük, a többi változatlan:

```prompt
Official-artwork-style digital illustration for a modern open-world crime game set in Florida. Waist-up portrait of a man in his fifties with slicked-back gray hair and a short gray beard, wearing an open coral short-sleeve shirt with a palm leaf pattern over a white t-shirt, hands in his pockets, looking at the camera. The figure is fully colored and highly detailed: realistic proportions, lifelike face, clean thin dark outlines, crisp hard-edged angular shadow shapes, bright warm yellow rim light on the edges of the figure, pink tints in the shadows. The entire background is a flat monochrome lavender-purple duotone: simple low- contrast silhouettes of palm trees and a roadside motel in two purple tones with no detail and no green, under a smooth pastel gradient sky from violet to pink to peach orange at the horizon. Strong separation between the detailed warm figure and the flat purple background. No vehicles, no text, no logos
```

![Illusztráció: ősz, hátrafésült hajú, szakállas férfi korallszínű pálmamintás ingben, zsebre tett kézzel, mögötte lila motel- és pálmasziluettek](/assets/utmutatok/gta-gemini-ferfi.webp "Gemini, első futtatás.")

Néhány tanács a szereplő mondatához:

- **A kéz legyen egyszerű helyzetben.** Karba tett vagy zsebre tett kéznél ritkább a torz ujj. A kéz az AI-képek leggyengébb pontja.
- **Derékig érő képet kérj** („waist-up portrait”). Így az arc elég nagy ahhoz, hogy részletes legyen.
- **Három-négy jellemző elég:** haj, ruha, egy kiegészítő, testtartás. A hosszú, túlbonyolított szereplőleírás nálunk rontott az eredményen.
- **Képarány:** írd a prompt legvégére, például „Vertical 9:16 image” vagy „Wide 16:9 image”.

## 4. A saját autódból vagy a saját fotódból

A legtöbben nem kitalált szereplőt szeretnének, hanem a saját autójukat vagy saját magukat látni ebben a stílusban. Ehhez ugyanaz a prompt kell, csak az első mondatát cseréled le: nem leírod, mi legyen a képen, hanem azt kéred, hogy a generátor a feltöltött fotót rajzolja újra.

Geminiben így csináld:

1. Kattints a szövegmező bal oldalán a **+** jelre, és töltsd fel a fotót. Az első feltöltésnél a Gemini egy rövid nyilatkozatot kér arról, hogy jogod van a képhez; ezt egyszer kell elfogadni.
2. Másold mellé a lenti promptok közül a megfelelőt.
3. Ha a rendszám, egy felirat vagy más részlet zavar, ugyanabban a beszélgetésben kérd meg, hogy vegye le.

### A saját autód

Az autós példához a „saját fotót” is Geminivel készítettük: egy hétköznapi, telefonnal fotózott CUPRA Formentort egy budapesti mellékutcában. A te fotódnál ez a lépés kimarad, egyszerűen a sajátodat töltöd fel.

```prompt
Redraw the car in the attached photo as an official-artwork- style digital illustration for a modern open-world crime game set in Florida. Keep the exact same car: model, body shape, color, wheels and viewing angle. Move it to an empty beachfront parking lot. The car is fully colored and highly detailed: realistic proportions, clean thin dark outlines, crisp hard-edged angular shadow shapes and reflections on the paint, bright warm yellow rim light on the edges of the car, pink tints in the shadows. The entire background is a flat monochrome lavender-purple duotone: simple low-contrast silhouettes of palm trees and art deco hotels in two purple tones with no detail and no green, under a smooth pastel gradient sky from violet to pink to peach orange at the horizon. Strong separation between the detailed car and the flat purple background. No people, no added text or logos, blank license plate. Wide 16:9 image.
```

A rendszámot a stílusos képen egy második, rövid kéréssel tüntettük el teljesen:

```prompt
Same image, same car, same style and background, but remove the license plate completely: no plate and no plate holder, the front bumper is clean and painted in that area. Wide 16:9 image.
```

Húzd a csúszkát:

{elotte-utana}
![Telefonos fotó: sötétszürke CUPRA Formentor parkol egy esős budapesti mellékutcában, ősszel](/assets/utmutatok/gta-sajat-auto-elotte.webp "A feltöltött fotó")
![Ugyanaz a sötétszürke CUPRA Formentor illusztrációként egy tengerparti parkolóban, mögötte lila pálmák és art deco épületek, rendszám nélkül](/assets/utmutatok/gta-sajat-auto-utana.webp "Gemini, rendszám nélkül")

Nagyítva is átnéztük: a típus, a szín, a felni és a nézőpont is megmaradt, a lökhárító a rendszám helyén tiszta. A márkajelzés a rácson maradt. Saját autónál ez rendben van, hiszen erről ismerhető fel a kocsi.

*Mire figyelj az autós fotónál:*

- **Az egész autó látsszon,** mind a négy kerékkel, ne vágja le a kép széle.
- **Elölről, háromnegyedes szögből** fotózz, ahogy a példán. Ebből a nézetből lesz a leglátványosabb.
- **A „Keep the exact same car” mondat** a lényeg. Enélkül a generátor gyakran egy hasonló, de más típust rajzol.
- **A háttér cserélhető:** a „beachfront parking lot” helyett írhatsz például „a coastal highway at sunset” vagy „a motel parking lot” hátteret.

### Saját magad

Valós ember fotóját nem töltöttük fel, ezért a példához egy Geminivel generált, fotószerű kitalált nő képét használtuk. Ugyanazt a nőt, akit a 2. lépés stílusleírás nélküli képén láthattál.

```prompt
Redraw the person in the attached photo as an official- artwork-style digital illustration for a modern open-world crime game set in Florida. Keep the same face, hairstyle, clothing and pose, so the person stays recognizable. Waist- up portrait, looking at the camera. The figure is fully colored and highly detailed: realistic proportions, lifelike face, clean thin dark outlines, crisp hard-edged angular shadow shapes, bright warm yellow rim light on the edges of the figure, pink tints in the shadows. The entire background is a flat monochrome lavender-purple duotone: simple low- contrast silhouettes of palm trees and art deco hotels in two purple tones with no detail and no green, under a smooth pastel gradient sky from violet to pink to peach orange at the horizon. Strong separation between the detailed warm figure and the flat purple background. No vehicles, no text, no logos. Vertical 9:16 image.
```

{elotte-utana}
![Fotószerű kép: rövid, platinaszőke hajú nő mentazöld ingben, karba tett kézzel egy pálmafás sétányon](/assets/utmutatok/gta-elotte.webp "A feltöltött fotó")
![Ugyanaz a nő illusztrációként: rövid, platinaszőke haj, napszemüveg a fején, mentazöld ing, karba tett kéz, mögötte lila pálmák és art deco épületek](/assets/utmutatok/gta-sajat-portre-utana.webp "Gemini, ugyanazzal a nővel")

A haj, a napszemüveg, az ing, a nyaklánc és a testtartás is megmaradt, az arc felismerhető. A kezeket nagyítva is ellenőriztük, rendben vannak.

Jó kiindulás az olyan fotó, amelyen jól látszik az arcod, nem takarja kéz vagy napszemüveg, egyenletes a fény, és legalább derékig látszol. Ha az eredmény nem hasonlít rád eléggé, kérd újra ugyanabban a beszélgetésben: „Keep the face exactly as in the photo, only change the art style.”

Kinek a fotójával dolgozhatsz?

- **A sajátoddal** bármikor.
- **Más felnőttével** csak az engedélyével.
- **Gyerekfotót** ne tölts fel.
- **Hírességről** ne készíts ilyet: valódi, ismert személy képe félrevezető lehet, és sértheti a személyiségi jogait.

Erről bővebben a [saját fotó átalakítása AI-jal](/utmutatok/sajat-foto-atalakitasa-ai-val/) útmutató szól.

## 5. Autó a főszerepben

A sorozathoz hozzátartoznak az autók, de itt követtük el a legtöbb hibát (lásd a 7. lépést). Ami bevált: az autó legyen a kép egyetlen témája, ember nélkül, és álljon. A stílusrész ugyanaz, csak a „figure” szó helyére „car” kerül.

```prompt
Official-artwork-style digital illustration for a modern open-world crime game set in Florida. A classic black muscle car parked at an angle on an empty beachfront parking lot, seen from a front three-quarter view, the whole car visible with all four wheels, no people. The car is fully colored and highly detailed: realistic proportions, clean thin dark outlines, crisp hard-edged angular shadow shapes and reflections on the paint, bright warm yellow rim light on the edges of the car, pink tints in the shadows. The entire background is a flat monochrome lavender-purple duotone: simple low-contrast silhouettes of palm trees and art deco hotels in two purple tones with no detail and no green, under a smooth pastel gradient sky from violet to pink to peach orange at the horizon. Strong separation between the detailed car and the flat purple background. No people, no text, no logos, no badges, blank license plate. Wide 16:9 image.
```

![Illusztráció: fekete izomautó elölről, háromnegyedes nézetben egy üres parkolóban, mögötte lila pálmák és art deco épületek sziluettje, pasztell naplementés ég](/assets/utmutatok/gta-gemini-auto.webp "Gemini, első futtatás. Üres rendszámtábla, márkajelzés nélkül.")

*Amit a prompt az autónál külön kér:*

- **„parked”:** álló autónál nem tud elromlani a haladási irány.
- **„the whole car visible with all four wheels”:** az autó nem lóg ki a képből. Ebből a szögből a negyedik kereket takarja a karosszéria, ez így természetes.
- **„no badges, blank license plate”:** nincs márkajelzés és nincs kitalált rendszám.
- **„no people”:** ember és autó együtt a legkockázatosabb párosítás, erről a 7. lépés szól.

## 6. Ugyanez Midjourney-ben

Ha van Midjourney-előfizetésed, ugyanazt a promptot változtatás nélkül beírhatod. Mi 2:3 képaránnyal futtattuk. Négy képet kaptunk, közülük ez volt a legjobb:

![Festői hatású illusztráció: szőke, bubifrizurás nő mentazöld ingben, karba tett kézzel, alulról nézve, a haján és a vállán sárga peremfény, mögötte lila pálmák és rózsaszín art deco épületek](/assets/utmutatok/gta-midjourney.webp "Midjourney, ugyanazzal a prompttal. A négy változatból választottuk.")

Miben más, mint a Gemini képe?

- **Festőibb és részletesebb a figura.** A sárga peremfény és a szögletes árnyékfoltok erősebbek, ezekben a Midjourney közelebb áll az eredeti plakátokhoz.
- **A háttér kevésbé lapos.** Az épületek rózsaszínbe hajlanak, és több rajtuk a részlet. A Gemini pontosabban tartotta a kétszínű lila sziluettet.
- **Magától alsó kameraállást választott,** ami illik a műfajhoz.
- **Válogatni kell.** A négy képből kettőn furcsán álltak az ujjak, ezeket kihagytuk.

Melyiket válaszd? Geminivel gyorsabban jutsz megbízható eredményre, és nem kell hozzá előfizetés. Ha plakátra szánod a képet, és van türelmed válogatni, a Midjourney látványosabb.

## 7. Amit elrontottunk, hogy neked ne kelljen

Az első változatokat ChatGPT-ben készítettük egy másik stílusleírással: vastag fekete kontúr, cel shading, telített naplementeszínek. Ezekből négy dolgot tanultunk.

{album}
![Képregényes stílusú portré: sötét hajú nő karba tett kézzel, mögötte részletesen megrajzolt piros kabrió, pálmák és szállodák](/assets/utmutatok/gta-portre.webp "1. Rossz stílus. Vastag kontúr, részletes, színes háttér: ez képregény, a lila sziluettháttérnek nyoma sincs.")
![Hibás kép: nő egy oldalnézetből ábrázolt piros kabrió előtt áll, az autó feltűnően kicsi hozzá képest](/assets/utmutatok/gta-hiba-arany.webp "2. Rossz arány. Az autó teteje alig ér a nő csípőjéig.")
![Hibás kép: nő egy piros kabrió elejének dől, a fényszórók ferdén állnak, és nem illeszkednek a karosszériához](/assets/utmutatok/gta-hiba-lampa.webp "3. Torz részlet. Az előtérbe került autóorron a fényszórók elcsúsztak.")

**1. A „vastag kontúr, cel shading” leírás a régi stílust hozza.** Elsőre mi is így írtuk le a stílust, és képregényt kaptunk. A GTA VI képi világát a vékony kontúr és a lapos lila háttér adja.

**2. Ember és autó egy képen: itt csúszik el a legtöbb.** Az autó hol túl kicsi lett, hol félig eltűnt a szereplő mögött. Ezért kér a végleges portréprompt autó nélküli hátteret („No vehicles”), az autós prompt pedig ember nélküli képet.

**3. Ami az előtérben van, azt a generátornak pontosan meg kell rajzolnia.** A fényszóró, a kerék és a kéz torzul a leggyakrabban. Minél kevesebb bonyolult tárgy van elöl, annál kevesebb a hiba.

**4. A mozgó autó irányát a generátor nem ellenőrzi.** A „driftelő autó a felüljárón” látványos képet adott, csak éppen fizikailag értelmetlent. Álló autóval ez a hiba nem fordulhat elő.

![Hibás kép: fekete izomautó egy esős felüljárón keresztben, a korlát felé tart, miközben az út másfelé kanyarodik](/assets/utmutatok/gta-hiba-irany.webp "Az autó keresztben áll a sávokon, és a korlát felé tart.")

Két további tapasztalat Geminiből:

- **A játék nevének beírása nem segített.** Amikor a leírás helyett egyszerűen „GTA VI stílust” kértünk, rosszabb képet kaptunk, mint a fenti prompttal. A stílust leírni kell, nem megnevezni.
- **A túlbonyolított szereplő is rontott.** Minél több apró részletet írtunk a szereplőről, annál jobban eltért a kép a stílustól.

## 8. Ellenőrizd nagyítva

Kicsiben szinte minden AI-kép jól néz ki. Mielőtt bárhová felteszed, nagyítsd ki, és menj végig ezen a listán:

- **Kezek és ujjak:** megvan mind az öt, nem olvadnak össze?
- **Arc és szemek:** egyforma méretűek a szemek, egy irányba néznek?
- **Kerekek, lámpák, tükrök:** szimmetrikusak, a helyükön vannak?
- **Arányok:** az ember, az autó és az épületek mérete stimmel egymáshoz képest?
- **Feliratok és logók:** nem került a képre kitalált szöveg vagy márkajelzés?
- **Értelmes-e a jelenet?** Arra néz az autó, amerre az út visz? Onnan jön a fény, ahonnan az árnyék mutatja?

Ha egy kép hibás, generáld újra ugyanazzal a prompttal, ez általában gyorsabb, mint javíttatni. A generátorok futtatásonként mást adnak, ezért egy jó prompt mellett is előfordul gyengébb kép.

## 9. Mit ne kérj, és mire használhatod?

A stílus (vonalvezetés, színek, kompozíció) önmagában nem védett. A játék konkrét elemei viszont igen, ezeket hagyd ki:

- **a játék szereplőit:** ne kérd őket név szerint, és ne próbáld leírással újraalkotni őket;
- **a logót, a címet és a jellegzetes betűtípust;**
- **a hivatalos képeket:** ne tölts fel referenciának borítót, plakátot vagy képernyőképet.

Ha feliratot szeretnél a képre (a neved, egy szülinap, egy kitalált városnév), generálj szöveg nélküli képet, és a szöveget utólag tedd rá Canvában vagy más képszerkesztőben. Az ékezetes betűket a generátorok gyakran elrontják. Ha előre helyet hagynál a címnek, a [plakátháttér szöveghellyel](/promptok/plakat-hatter-szoveghellyel/) prompt segít.

Felhasználás:

- **Profilképnek, baráti csoportba, meghívóra:** nyugodtan, ha a fentieket betartottad.
- **Közösségi médiában:** kapcsold be a platform AI-jelölését, ha van. Erről az [AI-képek a marketingben](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) útmutató ír.
- **Üzleti célra, reklámban, terméken:** légy óvatos. Egy kép, amely félreérthetően a játékra utal, a kiadó védjegyjogait sértheti. Előtte kérj jogi véleményt, és olvasd el a képgenerátor felhasználási feltételeit.

Ha sorozatot készítenél ugyanazzal a szereplővel, az [egységes képi stílus egy sorozathoz](/promptok/egyseges-kepi-stilus-sorozathoz/) prompt segít.

## Mire figyelj?

- A stílust írd le, ne a játék nevét kérd. A prompt második feléhez ne nyúlj, csak a szereplőt és a háttér tárgyát cseréld.
- Saját fotónál a „Keep the exact same car” vagy „Keep the same face” mondat tartja meg az eredetit. A rendszámot egy második kéréssel tüntetheted el.
- Embert és autót ne tegyél egy képre, amíg nem megy biztosan külön-külön.
- Minden képet nézz át nagyítva: kezek, szemek, kerekek, arányok, és hogy értelmes-e a jelenet.
- Más ember fotóját csak az engedélyével használd, gyerekfotót és hírességet egyáltalán ne.
- A szöveg nem jogi tanácsadás. Üzleti felhasználás előtt kérj szakmai véleményt.
