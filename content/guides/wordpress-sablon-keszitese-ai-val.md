---
title: "WordPress-sablon készítése AI-jal: saját blokktéma kódolás nélkül vagy kóddal"
seo_title: "WordPress-sablon készítése AI-jal, lépésről lépésre"
summary: "Saját WordPress-téma AI segítségével: arculatból theme.json, blokkminták, sablonok, és hogyan próbáld ki biztonságosan, mielőtt az élő oldalra kerül."
date: "2026-11-20"
updated: "2026-11-20"
minutes: 16
order: 33
toc: true
related: [wordpress-blokktema-tervezese, wordpress-blokkminta-szavakbol, honlap-felepitese-es-menuje, honlap-atnezese-indulas-elott]
---
A WordPress-sablon (a WordPress nyelvén **téma**) határozza meg, hogyan néz ki a honlapod: színek, betűk, fejléc, lábléc, az oldalak elrendezése. A legtöbben megvásárolnak egy kész témát, aztán hetekig küzdenek, hogy a saját arculatukra formálják. Közben a téma tele van olyan beállítással és bővítménnyel, amire nincs szükségük, és lassítja az oldalt.

Van egy harmadik út is: saját, egyszerű témát építeni, pontosan arra, amire neked kell. Ma ez sokkal könnyebb, mint pár éve, mert a WordPress **blokktémáinál** a megjelenés nagy része egyetlen beállítófájlban (theme.json) és egyszerű HTML-sablonokban van, nem bonyolult PHP-kódban. Ezeket az AI jól meg tudja tervezni és meg tudja írni.

Ez az útmutató végigvezet a teljes folyamaton, a tervtől az élesítésig. Két utat mutat be, és minden lépésnél jelzi, melyikre vonatkozik:

- **A út, kód nélkül:** az Oldalszerkesztőben kattintgatva állítod be a megjelenést, a **Create Block Theme** bővítmény pedig ebből kész, letölthető témát készít. Az AI itt tervez és elmagyarázza, mit hova állíts be.
- **B út, kóddal:** az AI megírja a téma fájljait, te bemásolod és kipróbálod őket. Programozónak nem kell lenned, de a fájlokkal dolgoznod kell: egy szövegszerkesztővel és a tárhely fájlkezelőjével vagy egy FTP-programmal.

Ha bizonytalan vagy, kezdd az A úttal. Később bármikor átválthatsz, mert a Create Block Theme által mentett téma ugyanolyan fájlokból áll, mint amit kézzel írnál.

**Amire szükséged lesz:** egy WordPress-oldal, amin kísérletezhetsz (lásd az 1. lépést), az arculatod (logó, színek, ha vannak betűtípusok), egy vázlat arról, milyen oldalak lesznek a honlapon, és egy AI-csevegő (ChatGPT, Claude, Gemini vagy Copilot).

## 1. Készíts tesztoldalt, mielőtt bármihez nyúlsz

Az első és legfontosabb szabály: **sose az élő honlapon kísérletezz.** Egy rosszul beállított téma percek alatt szétszedheti az oldal kinézetét, a látogatók pedig ezt látják.

Három egyszerű lehetőség közül választhatsz:

1. **Tárhelyszolgáltatói tesztoldal (staging).** Sok magyar és külföldi tárhelyszolgáltató ad egy kattintással másolatot az élő oldalról egy külön címen. Nézd meg a tárhely vezérlőpultjában, van-e „staging” vagy „tesztkörnyezet” menüpont. Ez a legjobb, mert a valódi tartalmaddal dolgozhatsz.
2. **Helyi WordPress a saját gépeden.** Ingyenes programokkal (például Local) néhány perc alatt fut egy WordPress a számítógépeden. Senki nem látja, és nem kell hozzá internet.
3. **WordPress Playground.** A böngészőben futó, ideiglenes WordPress, telepítés nélkül. Gyors kipróbálásra jó, de ha bezárod a lapot, elveszhet, amit csináltál, ezért exportálj rendszeresen.

**Ha már van élő oldalad:** mielőtt témát cserélsz, mindenképp készíts teljes mentést (fájlok és adatbázis). A legtöbb tárhelyszolgáltatónál ez a vezérlőpultból megy, vagy egy mentőbővítménnyel.

## 2. A terv: arculat, oldalak és hangulat

Most még ne nyisd meg a WordPresst. A jó téma a tervnél dől el, és ebben az AI a legerősebb.

### 2.1. Az oldalszerkezet

Ha még nincs meg, milyen oldalak lesznek a honlapon és mi kerüljön a menübe, futtasd le a [honlap felépítése és menüje](/promptok/honlap-felepitese-es-menuje/) promptot. A téma szempontjából azt kell tudnod, milyen **típusú** oldalaid lesznek: kezdőlap, sima tartalmi oldal (Rólunk, Szolgáltatások), blog, blogbejegyzés, kapcsolat. Mindegyikhez sablon tartozik, erről a 4. lépésben lesz szó.

### 2.2. A tematerv az AI-jal

Futtasd le a [WordPress blokktéma tervezése](/promptok/wordpress-blokktema-tervezese/) promptot. Ezeket kell megadnod:

- **a vállalkozás és a honlap célja:** például „kisvárosi könyvelőiroda, a cél, hogy a vállalkozók ajánlatot kérjenek”;
- **az arculat:** színek hexakóddal, ha tudod, betűtípusok, és két-három szó a hangulatról („megbízható, de nem merev”);
- **az oldalak listája;**
- **a módszer:** A út (Oldalszerkesztő) vagy B út (kód).

Ezt kapod vissza:

- **színpaletta** 5-7 színnel, mindegyiknek szerepe van: háttér, szöveg, kiemelés, másodlagos szöveg;
- **betűk és betűméret-skála:** legfeljebb két betűcsalád;
- **tartalomszélesség:** milyen széles legyen a szöveges tartalom, és milyen széles a „széles” elrendezés;
- **a theme.json fájl** (a B úthoz) vagy lépésről lépésre a beállítások (az A úthoz);
- **a szükséges sablonok listája.**

**Példa.** Egy könyvelőiroda sötétkék-sárga logójából öt színből álló paletta lett: mélykék a fejlécnek és a gomboknak, napsárga a kiemelésnek, törtfehér a háttérnek, majdnem fekete a szövegnek, szürke a másodlagos szövegnek. A prompt figyelmeztetett, hogy **a sárga a világos háttéren szövegszínnek túl halvány**, ezért csak ikonokhoz és háttérkiemeléshez használják, mélykék szöveggel.

### 2.3. Mit nézz meg a terven, mielőtt továbblépsz

- **Kontraszt.** A szöveg és a háttér között legyen elég különbség. Ha bizonytalan vagy, kérd meg az AI-t: „Ellenőrizd a szöveg- és háttérszínpárok kontrasztját, és jelöld, melyik nem elég olvasható.”
- **Kevés szín.** Öt-hét szín bőven elég. Ha több van, a honlap tarka lesz.
- **Két betűcsalád.** Egy a címeknek, egy a szövegnek, vagy egyetlen család több vastagságban.

## 3. A út: téma kattintgatva, az Oldalszerkesztőben

Ha a B utat választottad, ugorj az 5. lépésre.

### 3.1. Telepítsd a Create Block Theme bővítményt

A WordPress vezérlőpultjában válaszd a **Bővítmények, Új bővítmény hozzáadása** menüt, keress rá a „Create Block Theme” névre, telepítsd és kapcsold be. Ez a WordPress csapatának saját, ingyenes bővítménye.

Fontos tudni róla: **fejlesztőeszköz**, nem az élő oldalra való. A tesztoldalon használd, a kész témát pedig exportáld, és úgy tedd fel az élő oldalra (lásd a 7. lépést).

### 3.2. Hozz létre egy új témát

Két kiindulópont közül választhatsz:

- **Üres téma (blank theme).** Teljesen tiszta lap. Akkor jó, ha mindent magad akarsz felépíteni.
- **Új téma a jelenlegiből.** Ha egy alapértelmezett WordPress-téma (például a Twenty Twenty-Five) van bekapcsolva, és tetszik a szerkezete, ebből lemásolhatod a sajátodat, és csak a színeket, betűket cseréled. **Kezdőknek ezt javaslom**, mert van mit átalakítani.

A bővítmény a **Megjelenés, Create Block Theme** menüben, illetve az Oldalszerkesztőben is elérhető. Add meg a téma nevét (például „Könyvelőiroda”), a szerzőt és egy rövid leírást. Ezek kerülnek a téma adatlapjára.

### 3.3. Állítsd be a stílusokat a terv szerint

Nyisd meg a **Megjelenés, Szerkesztő** menüt, ez az Oldalszerkesztő. Itt a **Stílusok** panelen állíthatod be az egész honlap megjelenését:

1. **Színek, Paletta.** Vidd fel a tervben kapott színeket, a nevekkel együtt. A neveket a szerkesztő is mutatja, ezért adj beszédes nevet („Mélykék”, nem „Szín 1”).
2. **Színek, elemek.** Állítsd be a háttér, a szöveg, a linkek, a gombok és a címsorok színét a palettából.
3. **Tipográfia.** Válaszd ki a betűtípusokat a szövegnek és a címsoroknak, és állítsd be a méreteket. Ha saját betűt szeretnél, a WordPress betűkezelőjében feltöltheted, vagy a Google Fonts gyűjteményből telepítheted, így a betű a saját tárhelyedről töltődik be.
4. **Elrendezés.** Add meg a tartalomszélességet és a széles elrendezés szélességét a terv szerint.

Ha elakadsz, kérdezd meg az AI-t konkrétan, egy lépésre: „Az Oldalszerkesztőben hol állítom be, hogy a gombok mélykék háttérrel és fehér szöveggel jelenjenek meg?” Az ilyen rövid kérdésekre sokkal pontosabb választ kapsz, mint a „csinálj nekem témát” típusúakra.

### 3.4. Mentsd a változásokat a témába

Ez az a lépés, amit sokan kihagynak. Az Oldalszerkesztőben végzett módosítások alapból az adatbázisba kerülnek, **nem a téma fájljaiba**. Ha így exportálnád a témát, a beállításaid nem lennének benne.

A Create Block Theme bővítményben ezért időnként **mentsd a változásokat a témába**. Ez a menüpont a bővítmény paneljén található az Oldalszerkesztőben. Ekkor a beállításaid átkerülnek a téma theme.json fájljába és a sablonfájlokba.

Szokj rá, hogy minden nagyobb módosítás után ments: színek után, a fejléc után, a lábléc után.

## 4. A út: sablonok, fejléc és lábléc

### 4.1. Mi az a sablon és a sablonrész?

A blokktémában minden oldaltípusnak saját **sablonja** van. A legfontosabbak:

- **Index:** az alap. Ha egy oldaltípusnak nincs saját sablonja, ez jelenik meg.
- **Oldalak (Page):** a statikus oldalak, például Rólunk vagy Szolgáltatások.
- **Egyedi bejegyzés (Single):** egy blogbejegyzés.
- **Archívum vagy Blog kezdőlap:** a bejegyzések listája.
- **404:** amikor egy oldal nem található.

A **sablonrészek** azok a darabok, amelyek több sablonban is ugyanúgy szerepelnek: a **fejléc** (header) és a **lábléc** (footer). Ha a fejlécet egyszer átírod, minden oldalon megváltozik.

### 4.2. A fejléc

Az Oldalszerkesztőben nyisd meg a **Minták** vagy **Sablonrészek** menüt (a WordPress-verziótól függően), és válaszd a fejlécet. Egy jó fejlécben ennyi van:

- a logó (Webhely logó blokk) vagy a honlap neve;
- a navigáció (Navigáció blokk), benne a 2.1. lépésben eltervezett menüpontokkal;
- egy kiemelt gomb a legfontosabb teendőhöz, például „Ajánlatot kérek”.

Kérd meg az AI-t, hogy javasoljon elrendezést: „Kisvállalkozói honlap fejléce: logó balra, menü középen, egy narancs »Ajánlatot kérek« gomb jobbra. Hogyan rakjam össze blokkokból az Oldalszerkesztőben, és mi történjen mobilon?” A Navigáció blokk mobilon magától menügombra vált, ezt külön nem kell beállítanod.

### 4.3. A lábléc

A láblécbe ezek kerülnek: elérhetőség, nyitvatartás, a fontosabb oldalak linkjei, és a kötelező jogi oldalak (adatkezelési tájékoztató, impresszum). Oszlopok blokkal két-három oszlopba rendezheted.

### 4.4. A sablonok átnézése

Nyisd meg sorban a sablonokat (Index, Oldalak, Egyedi bejegyzés), és nézd meg, hogy a fejléc és a lábléc mindenhol ott van-e, és hogy a tartalom szélessége a terv szerinti-e. Utána **mentsd a változásokat a témába** (3.4. lépés).

## 5. B út: a téma fájljai kóddal

Ha az A utat választottad, ezt a lépést átugorhatod, vagy olvasd el, hogy értsd, mit készít helyetted a Create Block Theme.

### 5.1. A téma mappaszerkezete

Egy egyszerű blokktéma ennyi fájlból áll:

```
konyveloiroda/
  style.css          a téma adatlapja (név, szerző, verzió)
  theme.json         színek, betűk, méretek, alapstílusok
  templates/
    index.html       az alapsablon
    page.html        statikus oldalak
    single.html      blogbejegyzés
  parts/
    header.html      fejléc
    footer.html      lábléc
  patterns/          újrahasználható szekciók (5.5. lépés)
```

A `templates/index.html` az egyetlen kötelező sablon: ennek a jelenléte miatt kezeli a WordPress blokktémaként a témát. A többit fokozatosan bővítheted.

### 5.2. A style.css

Ebben a fájlban a blokktémánál alig van CSS. A lényege a fejléc, amelyből a WordPress tudja, mi a téma neve. Kérd az AI-tól így: „Írd meg egy WordPress blokktéma style.css fájljának fejlécét: a téma neve Könyvelőiroda, szerző [a neved], verzió 1.0, licenc GPL-2.0-or-later, szövegdomain konyveloiroda.”

### 5.3. A theme.json

A 2.2. lépésben a tematerv prompt már megadta a kész theme.json-t. Mentsd el a téma mappájába `theme.json` néven. Ha később módosítani akarsz rajta (például új színt adnál hozzá), add vissza az AI-nak a teljes fájlt, és kérd meg, hogy csak a szükséges részt módosítsa, a többit hagyja változatlanul.

### 5.4. A sablonok és a sablonrészek

A sablonok HTML-fájlok, amelyekben **blokkjelölés** van: különleges megjegyzések, amelyekből a WordPress tudja, melyik blokk hol kezdődik és hol végződik. Például egy címsor:

```html
<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">Szolgáltatásaink</h2>
<!-- /wp:heading -->
```

Ilyenkor kérd így: „Írd meg a téma parts/header.html sablonrészét blokkjelöléssel: Webhely logó balra, Navigáció blokk középen, egy Gomb blokk jobbra »Ajánlatot kérek« felirattal, a gomb a primary színt használja. Ügyelj rá, hogy minden nyitó blokkmegjegyzésnek legyen záró párja.” Ugyanígy kérd a lábléc, majd az index, page és single sablont. A sablonokba a fejlécet és a láblécet a Sablonrész blokk húzza be.

**Tipp:** ha nem akarsz blokkjelölést olvasni, rakd össze a sablont az Oldalszerkesztőben kattintgatva, majd a blokkok kódnézetéből másold ki a jelölést. Így a két út keverhető.

### 5.5. Blokkminták: újrahasználható szekciók

A blokkminta (pattern) egy kész szekció: árazótábla, ügyfélvélemények, csapatbemutató, „kérj ajánlatot” sáv. Egyszer elkészíted, utána bármelyik oldalon egy kattintással beszúrható.

A [WordPress blokkminta szavakból](/promptok/wordpress-blokkminta-szavakbol/) prompt leírásból készít mintát, csak a WordPress beépített blokkjaival, a téma színeivel. Két módon használhatod:

- **beillesztés a szerkesztőbe:** a blokkjelölést bemásolod egy oldal kódszerkesztőjébe (ez az A úton is működik);
- **fájlként a témába:** PHP-fájlként a `patterns` mappába kerül, egy rövid fejléccel (cím, azonosító, kategória). Ekkor a szerkesztő Minták menüjében jelenik meg, és minden oldalon elérhető.

A minták a téma színeit a nevük alapján használják (például „primary”), nem a konkrét színkód alapján. Ezért ha később módosítod a palettát, az összes minta magától követi.

### 5.6. Feltöltés a tesztoldalra

Csomagold a téma mappáját ZIP-fájlba, majd a vezérlőpultban: **Megjelenés, Témák, Új téma hozzáadása, Téma feltöltése**. Válaszd ki a ZIP-et, telepítsd, és kapcsold be.

Ha a WordPress hibát jelez, vagy valami nem úgy néz ki, ahogy kellene, **másold vissza a hibaüzenetet az AI-nak**, a kérdéses fájllal együtt. A leggyakoribb hibák: hiányzó záró blokkmegjegyzés, elírt színazonosító (slug), vagy a theme.json szerkezeti hibája.

## 6. Tartalom és ellenőrzés

### 6.1. Töltsd fel valódi tartalommal

Egy téma üresen mindig jól néz ki. A valódi szövegek, a hosszú címek és a különböző méretű képek viszont megmutatják a gyenge pontjait. Tegyél fel legalább egy valódi oldalt minden típusból: kezdőlap, egy szolgáltatásoldal, egy blogbejegyzés. A szövegekhez a [kezdőlap szövege vállalkozásnak](/promptok/kezdolap-szovege-vallalkozasnak/) és a [szolgáltatásoldal megírása](/promptok/szolgaltatasoldal-megirasa/) prompt is segít.

### 6.2. Nézd meg mobilon

A honlapok forgalmának jelentős része mobilról érkezik. Nyisd meg minden fontos oldalt telefonon, vagy a böngésző fejlesztői eszközeiben mobilnézetben. Ezekre figyelj:

- A menü menügombra vált-e, és működik-e?
- Nem lóg-e ki semmi oldalra?
- Olvasható-e a szöveg nagyítás nélkül?
- A gombok elég nagyok-e ujjal is?

### 6.3. Futtasd le az indulás előtti átnézést

A [honlap átnézése indulás előtt](/promptok/honlap-atnezese-indulas-elott/) prompt végigvezet a szokásos hibákon: hiányzó oldalcím és leírás, törött linkek, képek alternatív szöveg nélkül, hiányzó jogi oldalak, lassú betöltés.

## 7. Élesítés: a kész téma az élő oldalra

1. **Exportáld a témát.** Az A úton a Create Block Theme bővítménnyel exportáld a témát ZIP-fájlként (előtte még egyszer mentsd a változásokat a témába). A B úton a téma mappája már megvan, csak csomagold be.
2. **Készíts mentést az élő oldalról.** Ezt ne hagyd ki.
3. **Töltsd fel a témát az élő oldalra**, ugyanúgy, mint az 5.6. lépésben, de még ne kapcsold be.
4. **Nézd meg élesítés előtt.** A Témák menüben a téma **Élő előnézet** gombjával megnézheted, hogyan nézne ki az oldal az új témával, bekapcsolás nélkül.
5. **Kapcsold be**, és nézz végig minden fontos oldalt asztali gépen és mobilon is.
6. **A Create Block Theme bővítményt ne telepítsd az élő oldalra.** Ott nincs rá szükség.

Ha valami elromlik, a régi téma a Témák menüben továbbra is ott van, egy kattintással visszakapcsolható.

## Mire figyelj?

- **Ne tölts le „ingyenes” változatot fizetős témákból** nem hivatalos oldalakról. Ezek gyakran kártékony kódot tartalmaznak, ami a honlapodat és a látogatóidat is veszélyezteti.
- **Megvásárolt témát gyerektémában módosíts.** Ha közvetlenül a megvett témát írod át, a következő frissítés felülírja a módosításaidat. A Create Block Theme gyerektémát is tud készíteni.
- **Az AI által írt kódot mindig tesztoldalon próbáld ki.** Ha valami nem működik, a hibaüzenetet és a kérdéses fájlt másold vissza neki: így gyorsabban megtalálja a hibát.
- **Ellenőrizd a betűtípusok licencét**, és lehetőleg a saját tárhelyedről töltsd be őket. Ez az oldal sebességének és az adatvédelemnek is jót tesz.
- **Saját mintákat és módosításokat saját témában tárolj**, ne egy idegen témában. Különben egy frissítés után elveszhetnek.
- **Kis lépésekben haladj, és gyakran ments.** Egy hosszú délutánnyi munka elvesztésénél kevés frusztrálóbb dolog van.
