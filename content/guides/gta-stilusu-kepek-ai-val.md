---
title: "GTA VI stílusú képek AI-jal: így készül a betöltőképernyő-hangulat"
seo_title: "GTA VI stílusú képek AI-jal, lépésről lépésre"
summary: "Festett, napfényes, plakátszerű képek a GTA-borítók hangulatában: hogyan írd le a stílust név és logó nélkül, és hogyan alakítsd át a saját fotódat."
date: "2026-11-20"
updated: "2026-11-20"
minutes: 14
order: 34
toc: true
image: /assets/utmutatok/gta-autos-jelenet.webp
image_alt: "Fekete izomautó driftel egy esős, neonfényes éjszakai felüljárón, mögötte felhőkarcolók és pálmafák"
image_caption: "Az útmutató autós promptjával készült ChatGPT-ben"
related: [karakter-illusztracio, portre-kitalalt-szemelyrol, plakat-hatter-szoveghellyel, egyseges-kepi-stilus-sorozathoz]
---
A Grand Theft Auto sorozat borítói és betöltőképei saját műfajt teremtettek: festett hatású, erős kontúrú illusztrációk, napfényben úszó tengerparti város, sportautók, pálmafák, és egy-egy szereplő, aki magabiztosan néz a kamerába. A GTA VI körüli felhajtás miatt most sokan szeretnének ilyen képet magukról, a barátaikról vagy egy kitalált szereplőről.

Az AI-képgenerátorokkal ez néhány perc alatt elkészül, de két buktatója van. Az egyik, hogy ha egyszerűen beírod a játék nevét, sok generátor nem teljesíti a kérést, vagy egészen mást ad, mint amit vártál. A másik, hogy a játék szereplői, logója és betűtípusa a kiadó védett szellemi tulajdona, ezeket nem szabad lemásolni.

Ez az útmutató megmutatja, hogyan írd le **magát a stílust** úgy, hogy a generátor pontosan értse, és hogyan készíts saját, egyedi képet, amely a hangulatot hozza, de nem másolat.

**Minden kép ebben az útmutatóban a lent közölt promptokkal készült ChatGPT-ben, képszerkesztős utómunka nélkül.** A rosszul sikerült próbálkozásokat is megmutatjuk, mert azokból lehet a legtöbbet tanulni.

## 1. Mitől „GTA-s” egy kép?

Mielőtt promptot írsz, érdemes szétszedni, mi adja ezt a hangulatot. Ha ezeket az elemeket egyenként leírod, a generátor sokkal jobban eltalálja, mint a játék nevéből.

**A rajzstílus**
- festett, digitális illusztráció, nem fotó;
- erős, fekete tusvonal a körvonalaknál;
- kevés, határozott árnyéklépcső (ezt angolul „cel shading”-nek hívják);
- kissé idealizált, magazinborító-szerű arcok és alakok.

**A színek és a fény**
- telített, meleg naplementeszínek: narancs, rózsaszín, lila ég;
- erős napfény, kontrasztos, hosszú árnyékok;
- éjszakai változatban neonfények, rózsaszín és türkiz.

**A helyszín**
- napfényes, trópusi nagyváros: pálmafák, tengerpart, art deco épületek, autópálya-felüljárók;
- mocsaras, vidéki tájak, motel, benzinkút: az amerikai Dél hangulata.

**A kompozíció**
- egy szereplő vagy egy pár középen, derékig vagy térdig, a kamerába néz;
- gyakran alulról fényképezett, „hősies” szögből;
- a klasszikus borítókon több kis képkocka egy rácsban, mint egy képregényoldal.

## 2. Amit ne tegyél bele

Ez nem csak udvariassági kérdés. A stílus, vagyis a festett hatás, a színek, a kompozíció, nem védett, ezt bárki használhatja. Ami viszont védett:

- **a játék szereplői:** ne kérd, hogy a képen a GTA VI főszereplői legyenek, és ne próbáld leírással újraalkotni őket;
- **a logó és a cím:** ne kérj „GTA” vagy „Grand Theft Auto” feliratot, és a jellegzetes betűtípust se;
- **a kiadó neve és emblémái;**
- **a játék konkrét képei:** ne tölts fel referenciának hivatalos borítót vagy képernyőképet.

Ráadásul a legtöbb képgenerátor a márkanevekre és ismert szereplőkre eleve óvatosabban reagál. Ha leírod a stílust, jobb eredményt kapsz, és nem kell attól tartanod, hogy a kép jogot sért.

## 3. Melyik képgenerátort használd?

A stílus a legtöbb mai képgenerátorral elkészíthető. Ha a saját fotódat szeretnéd átalakítani, olyan eszköz kell, amelyik képet is tud fogadni (ChatGPT, Gemini és több más generátor is tudja).

Egy tipp: a képpromptokat a legtöbb generátor angolul érti a legpontosabban, főleg a stílus- és fényleírásoknál. Az alábbi mintákat ezért angolul adjuk meg, mellettük magyar magyarázattal. Ha magyarul írod, az is működik, csak kevésbé kiszámítható. Erről bővebben a [Magyarul vagy angolul?](/utmutatok/magyarul-vagy-angolul/) útmutatóban olvashatsz.

## 4. A prompt felépítése

Egy jó prompt öt részből áll. Mindig ebben a sorrendben gondold végig:

1. **Ki van a képen?** Kor, kinézet, ruha, testtartás, arckifejezés.
2. **Hol?** Helyszín, napszak.
3. **Milyen a fény és a színvilág?**
4. **Milyen a stílus?** Itt jönnek az 1. lépés elemei.
5. **Milyen a kompozíció és a képarány?** Álló vagy fekvő, honnan nézünk.

Ez a felépítés minden képpromptnál működik. Részletesen a [képgeneráló prompt felépítése](/utmutatok/kepgeneralo-prompt-felepitese/) útmutató írja le.

### 4.1. A stílusblokk, amit mindig bemásolhatsz

Ezt a részt érdemes elmenteni, és minden prompt végére odatenni. Ez hozza a hangulatot:

```
Stylized digital illustration in the style of a 2020s open-world crime
game loading screen: bold black ink outlines, cel-shaded lighting with
two or three tone steps, saturated sunset colors (orange, hot pink,
violet sky), strong sunlight with long shadows, glossy magazine-cover
look. No text, no logos.
```

A „No text, no logos” a végén fontos: enélkül a generátor néha kitalált feliratokat vagy logószerű foltokat rajzol a képre.

**Mit tesz hozzá a stílusblokk?** Ugyanazt a jelenetet kértük kétszer, két külön beszélgetésben: egyszer stílusblokk nélkül, egyszer azzal. A leírás szóról szóra azonos volt.

{elotte-utana}
![Fotószerű kép: sötét, hullámos hajú nő karba tett kézzel egy tengerparti sétányon, mögötte piros veterán kabrió és pasztellszínű szállodák](/assets/utmutatok/gta-elotte.webp "Stílusblokk nélkül")
![Ugyanez a jelenet festett, erős kontúrú illusztrációként, rózsaszín-lila naplementével](/assets/utmutatok/gta-portre.webp "Stílusblokkal")

Stílusblokk nélkül a ChatGPT egy szép, de teljesen átlagos fotót adott. A stílusblokkal ugyanabból a leírásból lett a vastag kontúros, naplementés borítókép. A különbséget tehát nem a jelenet leírása adja, hanem az az öt sor.

### 4.2. Első példa: kitalált szereplő portréja

```
Waist-up portrait of a confident woman in her early thirties with wavy
dark hair, sunglasses pushed up on her head, a white tank top and a thin
gold chain, arms crossed, looking at the camera. Behind her, slightly
out of focus, a red vintage convertible parked along an ocean boulevard
with palm trees and pastel art deco hotels, golden hour. Realistic size
proportions between the person and the car.
[ide jön a stílusblokk]
Eye-level camera, vertical 2:3.
```

Ugyanezzel a felépítéssel, másik szereplővel és helyszínnel (férfi virágmintás ingben, motel előtt, szürkületkor) készült a második portré:

{album}
![Festett stílusú portré: sötét, hullámos hajú nő karba tett kézzel, mögötte piros veterán kabrió, pálmafák és art deco szállodák naplementében](/assets/utmutatok/gta-portre.webp "A fenti prompttal, új beszélgetésben, első próbálkozásra.")
![Festett stílusú portré: borostás férfi virágmintás ingben, zsebre tett kézzel egy rózsaszín neonfényes motel előtt, a parkolóban régi szedán](/assets/utmutatok/gta-ferfi-portre.webp "Ugyanaz a stílusblokk, másik szereplő és helyszín. Szintén elsőre.")

*Mit csinál az egyes rész, és miért így:*

- **„Waist-up portrait”:** derékig érő kép. A szereplő van a középpontban, a kéz és a láb kevesebb hibalehetőséget ad.
- **„Arms crossed” és „hands in his pockets”:** a kéz az AI-képek leggyengébb pontja. Ha a kéz egyszerű helyzetben van vagy nem is látszik, sokkal ritkább a hatujjas, torz kéz.
- **„Behind her, slightly out of focus”:** az autó csak háttér. Így a generátornak nem kell minden részletét pontosan megrajzolnia.
- **„Realistic size proportions”:** kimondja, hogy az ember és az autó mérete legyen arányos.
- **„Eye-level camera”:** szemmagasságból nézünk, nincs torzító perspektíva.

**Miért nem úgy, ahogy elsőre próbáltuk?** Az első promptunk látványosabbnak ígérkezett: a nő a kocsinak dől, alulról fényképezve, háromnegyedes alakkal. Két hibás képet kaptunk:

{album}
![Hibás kép: a nő egy piros kabrió elejének dől, a kép előterében a fényszórók ferdén, a karosszériából kilógva állnak](/assets/utmutatok/gta-hiba-lampa.webp "1. hiba: az alacsony kameraállás az előtérbe hozta a kocsi orrát, a fényszórók ferdék és nem illeszkednek a karosszériához.")
![Hibás kép: a nő egy oldalnézetből ábrázolt piros kabrió előtt áll, az autó feltűnően kicsi hozzá képest](/assets/utmutatok/gta-hiba-arany.webp "2. hiba: a javítás után a kocsi túl kicsi lett a nőhöz képest, a teteje alig ér a csípőjéig.")

A tanulság: **minél több bonyolult tárgy van az előtérben, annál több a hiba.** Az autók, a kezek, a kerekek és a fényszórók részletei torzulnak a leggyakrabban. Ha a fő téma egy ember, a tárgyakat tedd a háttérbe. Ha a fő téma az autó (mint a következő példában), akkor az embert hagyd ki, vagy legyen alig látható.

### 4.3. Második példa: autós jelenet

```
A black muscle car drifting on a wet highway overpass at night, city
skyline with neon signs in the background, motion blur on the wheels,
rain reflections in pink and teal.
[ide jön a stílusblokk, de a „sunset colors” helyett: neon pink and
teal night lighting]
Wide cinematic shot, horizontal 16:9.
```

![Fekete izomautó driftel egy esős, éjszakai felüljárón, kerekei vizet fröcskölnek, mögötte rózsaszín és türkiz neonfényes felhőkarcolók és pálmafák](/assets/utmutatok/gta-autos-jelenet.webp)

*Ez az autós jelenet ChatGPT-ben, első próbálkozásra.* Itt az autó a főszereplő, a sofőr csak egy sziluett. Figyeld meg a rózsaszín és türkiz tükröződéseket a vizes aszfalton: ezt a „rain reflections in pink and teal” rész hozta. Egy apróság: a „no text” ellenére a hűtőrácson megjelent egy apró, olvashatatlan embléma. Ilyenkor ezt a részt egyszerűen kivágod, vagy újragenerálod.

*Mit csinál:* az éjszakai változatban a naplemente helyett neonfény van. Ezt a stílusblokkban is át kell írni, különben a generátor összekeveri a kettőt.

### 4.4. Harmadik példa: a klasszikus rácsos borító

A betöltőképek és borítók ismertetőjele a több kis képkockából álló rács. Ezt is lehet kérni, de a generátorok ezzel küzdenek a legjobban, ezért légy nagyon konkrét:

```
A poster made of six rectangular panels in a 3 by 2 grid with thin white
borders, like a comic book page. Panel 1: a woman in sunglasses on a
yacht. Panel 2: a man holding a duffel bag in a motel parking lot.
Panel 3: a red sports car on a beach road. Panel 4: a neon-lit night
club entrance. Panel 5: an alligator in a swamp at sunset. Panel 6:
a police helicopter over the skyline.
[ide jön a stílusblokk]
Vertical 2:3.
```

![Hat képkockából álló, képregényoldalszerű plakát fehér keretekkel: nő napszemüvegben egy jachton, férfi sporttáskával egy motel parkolójában, piros sportautó a tengerparti úton, neonfényes szórakozóhely bejárata, aligátor egy mocsárban naplementében, rendőrségi helikopter a felhőkarcolók fölött](/assets/utmutatok/gta-racsos-borito.webp)

*A rácsos borító ChatGPT-ben, mind a hat panellel, a megadott sorrendben.* A színvilág minden panelen egységes maradt, mert a stílusblokk az egész képre vonatkozik. Ez a legnagyobb előnye annak, ha egyben kéred, és nem paneleként külön.

Ha nálad mégis elcsúszik a rács, vagy kevesebb panel jön ki, kérj kevesebbet (négyet 2 × 2-ben), vagy készítsd el a paneleket külön-külön, és rakd össze egy képszerkesztőben vagy Canvában.

## 5. A saját fotódból

A legnépszerűbb felhasználás: a saját fotódat alakítod át ilyen stílusúvá. Így csináld:

### 5.1. Válassz jó fotót

- jól látszik az arcod, nem takarja napszemüveg vagy kéz;
- egyenletes, nem túl sötét fény;
- egyszerű háttér, mert úgyis le fogod cserélni;
- derékig vagy mellig érő kép, nem csak egy arc közelről.

### 5.2. A prompt a feltöltött képhez

Töltsd fel a fotót, és írd mellé:

```
Turn the person in the attached photo into a character on a stylized
crime game loading screen. Keep their face, hairstyle and body shape
recognizable. Change the outfit to [például: a pastel linen shirt and
sunglasses] and the background to [például: a sunny beach boulevard
with palm trees and a vintage convertible].
[ide jön a stílusblokk]
Vertical 2:3.
```

A „Keep their face recognizable” rész nélkül a generátor gyakran egy általános arcot rajzol helyetted. Ha így is túlságosan eltér, írd hozzá: „Do not change facial features, only the art style.”

### 5.3. Kinek a fotójával dolgozhatsz?

- **A sajátoddal** bármikor.
- **Más felnőttével** csak az engedélyével, és ne olyan helyzetben ábrázold, amit ő kínosnak érezne.
- **Gyerekfotót** ne tölts fel. Ennek adatvédelmi okai vannak, és sok szolgáltatás szabályai is tiltják.
- **Hírességekről** ne készíts ilyet. Valódi, ismert személy képe könnyen félrevezető, és sértheti a személyiségi jogait.

Bővebben a [saját fotó átalakítása AI-jal](/utmutatok/sajat-foto-atalakitasa-ai-val/) útmutatóban olvashatsz arról, mire figyelj a feltöltésnél.

## 6. Felirat a képre, logó nélkül

A borítóhangulathoz gyakran hozzátartozik egy nagy, félkövér cím. A játék logóját ne használd, de egy saját címet igen: a neved, egy esemény neve („Péter 30. szülinapja”), vagy egy kitalált városnév.

Két lehetőséged van:

1. **A generátorral íratod rá.** Írd a promptba pontosan, idézőjelben: `Large bold title text at the bottom: "BALATON NIGHTS"`. A mai generátorok rövid feliratokat már elég jól írnak, de ékezetes betűknél gyakran hibáznak. Ha a szöveg hibás, kérd újra, vagy válaszd a második módszert.
2. **Utólag teszed rá.** Készíts képet szöveg nélkül („no text”), és a feliratot Canvában vagy más képszerkesztőben add hozzá. Ez a megbízhatóbb, főleg magyar szövegnél. Ha előre helyet akarsz hagyni a címnek, a [plakátháttér szöveghellyel](/promptok/plakat-hatter-szoveghellyel/) prompt segít.

## 7. Finomítás: ha nem az jön ki, amit vártál

Ritkán jön ki elsőre tökéletes kép. A leggyakoribb gondok és a megoldásuk:

- **Túl valósághű, fotószerű lett.** Erősítsd a stílusblokkot: „flat cel-shaded illustration, thick ink outlines, not photorealistic”.
- **Túl rajzfilmes, gyerekes lett.** Írd hozzá: „mature, realistic proportions, detailed painted textures”.
- **Fakók a színek.** Írd hozzá: „highly saturated, high contrast, vivid sunset palette”.
- **Az arc nem hasonlít rád.** Kérj kisebb változtatást: előbb csak a stílust váltsd, és a hátteret egy második körben cseréld le.
- **Furcsa kéz, ujjak, autókerék, fényszóró.** Generálj újra, vagy egyszerűsítsd a jelenetet: a kéz legyen zsebben vagy karba téve, az autó kerüljön a háttérbe (lásd a 4.2. lépés hibás példáit).
- **Rosszak a méretarányok** (túl kicsi autó, túl nagy fej). Írd bele: „realistic size proportions”, és add meg, mi mihez képest mekkora, például „the car roof reaches her chest”.
- **Kitalált logók és feliratok jelennek meg.** Írd a prompt végére még egyszer: „no text, no logos, no watermark”.

**Mindig nézd át nagyítva a képet, mielőtt felhasználod.** Kicsiben szinte minden AI-kép jól néz ki. A hibák nagyítva derülnek ki: nézd meg sorban a kezeket és az ujjakat, az arcot és a szemeket, a kerekeket és a lámpákat, a feliratokat, és azt, hogy a tárgyak mérete arányos-e egymáshoz.

**Tipp a teszt alapján:** ChatGPT-ben egy beszélgetésen belül a stílus „megmarad”. Amikor három stílusblokkos kép után egy rövid, stílusblokk nélküli promptot írtunk, az is festett, naplementés képet adott. Ez kényelmes, ha sorozatot készítesz. Ha viszont más stílust szeretnél, vagy tisztán akarod látni, mit tud egy prompt, nyiss új beszélgetést.

**Tipp:** ha egy kép majdnem jó, ne kezdd elölről. A legtöbb generátorban ugyanabban a beszélgetésben kérhetsz módosítást: „Ugyanez, de a háttérben legyen naplemente, és a ruha legyen fehér.”

Ha több képet szeretnél ugyanazzal a szereplővel, például egy egész sorozatot, az [egységes képi stílus egy sorozathoz](/promptok/egyseges-kepi-stilus-sorozathoz/) prompt és a [karakterlap több nézetből](/promptok/karakterlap-tobb-nezetbol/) prompt segít, hogy a szereplő minden képen ugyanúgy nézzen ki.

## 8. Mire használhatod a képet?

- **Saját profilképnek, baráti csoportba, szülinapi meghívóra:** nyugodtan, ha a fenti szabályokat betartottad (saját fotó vagy engedély, nincs logó, nincs játékszereplő).
- **Közösségi médiában:** ha a kép valósághű embert ábrázol, a platformok egyre inkább elvárják az AI-címkét. Kapcsold be a platform saját jelölését. Erről az [AI-képek a marketingben](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) útmutató ír részletesen.
- **Üzleti célra, reklámban, termékeken:** itt légy óvatos. Bár a stílus nem védett, egy olyan kép, amely félreérthetően a játékra utal, a kiadó védjegyjogait sértheti. Kereskedelmi felhasználás előtt kérj jogi véleményt, és nézd meg a képgenerátor felhasználási feltételeit is.

## Mire figyelj?

- A stílust írd le, ne a játék nevét, szereplőit vagy logóját kérd. Így jobb eredményt kapsz, és nem sértesz jogot.
- Minden képet nézz át nagyítva, mielőtt felhasználod: kezek, kerekek, lámpák, arányok, feliratok.
- Más ember fotóját csak az engedélyével használd, gyerekfotót és hírességet pedig egyáltalán ne.
- Ékezetes feliratot inkább utólag tegyél a képre, a generátorok ebben még gyakran hibáznak.
- A szöveg nem jogi tanácsadás. Üzleti felhasználás előtt kérj szakmai véleményt.
