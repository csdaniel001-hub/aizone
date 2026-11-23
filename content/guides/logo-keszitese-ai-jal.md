---
title: "Logó AI-jal: az ötlettől a nyomdakész fájlig"
seo_title: "Logó készítése AI-jal: vektor, színek, védjegy"
summary: "Amit a logógenerálás után senki nem mond el: vektorizálás, átlátszó háttér, színek nyomtatáshoz, változatok, betűtípus és a levédhetőség kérdése."
date: "2026-11-23"
updated: "2026-11-23"
minutes: 12
order: 4.3
toc: true
related: [logootletek-vazlat, mini-arculati-kezikonyv, ikonkeszlet-egyseges-stilusban]
---
Egy képgenerátor fél perc alatt rajzol tíz logót. Ettől még egyik sem kész logó. Amit kapsz, az egy pixeles kép fehér (vagy annak látszó) háttéren, ismeretlen színkódokkal, egyetlen méretben és változatban, és senki nem nézte meg, hasonlít-e egy már levédett jelre. Ez az útmutató arról szól, mi kell ahhoz, hogy a generált ötletből olyan logó legyen, amit weboldalra, névjegyre, pólóra és cégtáblára is ki mersz tenni.

> Ez az útmutató a jogi kérdéseket csak áttekinti, nem jogi tanácsadás. Ha a logót védjegyként lajstromoztatnád, vagy vita várható körülötte, kérd szakember (szabadalmi ügyvivő, ügyvéd) segítségét.

## Mire jó az AI a logónál, és mire nem?

**Amire jó:** irányok keresésére. Pár perc alatt látsz hat-nyolc eltérő megközelítést (piktogram, negatív tér, embléma, monogram), és rájössz, mi tetszik, mi nem. Ezzel a tervezőnek is sokkal pontosabb megbízást adhatsz, vagy kiválaszthatod azt az egy irányt, amelyet magad viszel tovább.

**Amire nem jó önmagában:**

- **Nem vektoros a kimenet.** A generált kép pixelekből áll, nagyítva elmosódik, a cégtáblán vagy egy molinón használhatatlan.
- **A betűket gyakran elrontja.** A cégnév vagy egy betű elcsúszik, a magyar ékezetek hiányoznak vagy rosszak.
- **Nincs mögötte rendszer.** Nincs fekete-fehér változat, nincs kicsinyített ikon, nincsenek pontos színkódok.
- **Nem tudni, mire hasonlít.** A modell sok létező logón tanult, és könnyen ad olyat, ami egy meglévő jelre emlékeztet.

A jó munkamenet ezért így néz ki: **AI-jal ötletelsz, kiválasztasz, vektorosan újrarajzolod (vagy újrarajzoltatod), felépíted a változatokat, megnézed, ütközik-e más jelével.**

## 1. Rövid megbízás, mielőtt bármit generálsz

Írd le magadnak öt sorban, akkor is, ha senkinek nem adod oda:

- **Mi a cég, és kinek szól?** Egy kerékpárszerviz törzsvendégeinek mást kell sugallnia, mint egy ügyvédi irodának.
- **Hol fog leggyakrabban megjelenni?** Instagram-profilkép, webshop fejléce, termékcímke, autómatrica, hímzett póló? Ez dönti el, mennyire lehet részletes.
- **Milyen típusú logó kell?** Csak név (betűlogó), monogram, jel és név együtt, önálló jel, embléma.
- **Két-három jelző**, amit érezni kell rajta (megbízható, játékos, prémium).
- **Mit nem szeretnél?** Például: ne legyen benne fogaskerék, mert minden versenytársnál az van.

Ebből a [logóprompt-építővel](/logo-prompt/) vagy a [logóötletek vázlata](/promptok/logootletek-vazlat/) prompttal pár kattintással képpromptot kapsz. A promptnál a legfontosabb: **egy szín, sima fehér háttér, egyszerű forma, felirat nélkül** az első körben. A nevet később, rendes betűtípussal teszed mellé.

## 2. Kiválasztás: három gyors próba

Mielőtt beleszeretnél egy jelbe, tedd próbára:

1. **Kicsinyítés.** Kicsinyítsd le körülbelül 16-32 pixelesre, mint egy böngészőfül ikonját (favicon). Ha így egy folt lesz belőle, túl részletes.
2. **Egyszín.** Képzeld el (vagy színezd át) teljesen feketére, majd fehérre egy sötét alapon. Ha a jel a színátmenettől vagy az árnyéktól működik, egy pecséten vagy gravírozáson elveszik.
3. **Kör alakú kivágás.** A közösségi oldalak a profilképet körbe vágják. Elfér benne a jel úgy, hogy semmi lényeges nem esik le?

Ami ezen a három próbán átmegy, azzal érdemes továbbmenni. Ha több jelölt is van, kérd a chatbotot, hogy az adott irányból mutasson finomított változatokat, de egyszerre csak egy dolgot változtass (vastagabb vonal, kevesebb elem, kerekebb sarkok).

## 3. Vektorizálás: a legfontosabb lépés

A vektoros logó matematikai formákból áll, nem pixelekből, ezért bármekkorára nagyítható veszteség nélkül, és a nyomda, a matricavágó vagy a hímző is ezzel tud dolgozni. Három út van:

| Út | Mikor jó | Mire figyelj |
|---|---|---|
| **Újrarajzolás kézzel** (Illustrator, Affinity Designer, az ingyenes Inkscape vagy Figma) | ez adja a legtisztább eredményt | időt vagy egy tervező díját kéri, de egy egyszerű jelnél ez pár óra |
| **Automatikus vektorizálás** (Illustratorban a Képkövetés, Inkscape-ben a Bitkép vektorizálása funkció, vagy egy online vektorizáló) | egyszerű, egyszínű, éles szélű jelnél | a görbék gyakran hullámosak, a sarkok lekerekednek, túl sok a pont; mindig nézd meg nagyítva, és javítsd utána |
| **SVG-kód írása chatbottal** | nagyon egyszerű, geometrikus jelnél (kör, négyzet, egyenes vonalak) | ívelt, organikus formánál ritkán pontos; a kódot nyisd meg és ellenőrizd egy vektoros programban |

Bármelyik utat választod, a végén ellenőrizd: a vonalvastagság mindenhol egyforma-e, a körök tényleg kerekek-e, a párhuzamos vonalak tényleg párhuzamosak-e. Az AI-képeken ezek apró hibái kicsiben nem tűnnek fel, nagyban viszont olcsó hatást keltenek.

## 4. A név: valódi betűtípussal

A nevet ne a képgenerátorral írasd, hanem egy valódi betűtípussal tedd a jel mellé. Két okból: a generált betűk ritkán egységesek és hibátlanok, és egy valódi betűtípussal később is pontosan ugyanígy tudod szedni a nevet (névjegyen, weboldalon, számlán).

- **Ellenőrizd a licencet.** A Google Fonts betűtípusai többnyire üzleti célra is szabadon használhatók, de minden betűtípusnál nézd meg, mit enged a licence, főleg ha logóba kerül.
- **Ellenőrizd az ékezeteket.** Sok dekoratív betűtípusban nincs ő és ű, vagy rossz rajzolatú. Írd le vele a nevedet és egy hosszú ékezetes szót, mielőtt döntesz.
- **A betűket alakítsd görbévé** a végleges logófájlban, hogy olyan gépen is ugyanígy jelenjen meg, ahol nincs telepítve a betűtípus.

## 5. Színek: képernyőre és nyomtatásra mást kell megadni

Ez az a rész, ahol a legtöbb saját készítésű logó elcsúszik. A képernyő fénnyel keveri a színeket (RGB), a nyomda festékkel (CMYK), és a kettő nem fedi egymást teljesen.

| Színrendszer | Hol használod | Mit adj meg |
|---|---|---|
| **HEX / RGB** | weboldal, közösségi média, prezentáció | pl. `#0C2432` |
| **CMYK** | szórólap, névjegy, prospektus (négyszínnyomás) | négy százalékérték, pl. C 90, M 60, Y 40, K 50 |
| **Pantone (direktszín)** | ha pontosan ugyanaz a szín kell minden anyagon, cégtábla, csomagolás | a Pantone-szín kódja |

A gyakorlatban:

- **Az élénk, „világító” képernyőszínek nyomtatva fakóbbak lesznek.** Különösen a neonzöld, az élénk narancs, a türkiz és az elektromos kék. Ha a logód ilyen színre épül, előre kérj próbanyomatot.
- **A CMYK-értékeket ne találgasd.** A vektoros programok át tudják számolni, de a nyomda is megmondja, náluk melyik érték adja a kívánt színt. Kérd el, és írd fel.
- **Legyen egyszínű változat.** Hímzésnél, gravírozásnál, pecsétnél, fax- vagy fénymásolt anyagon csak egy szín működik.
- **Nézd meg a kontrasztot.** A logó fehér és sötét alapon is legyen jól olvasható. A [színpaletták](/szinpalettak/) oldalon kontrasztértékkel együtt találsz kipróbált színpárokat.

## 6. Változatok és arányok

Egy logó valójában egy kis család. A legtöbb vállalkozásnak ennyi kell:

- **Fő változat:** jel és név egymás mellett (fekvő).
- **Álló változat:** a jel felül, a név alatta, négyzetes vagy álló helyekre.
- **Csak a jel:** profilképnek, faviconnak, alkalmazásikonnak.
- **Színváltozatok:** színes, egyszínű sötét, fehér (sötét alapra).

Két szabályt is írj le hozzá:

- **Védőzóna.** Mekkora üres helyet kell hagyni a logó körül, hogy ne nyomja össze más elem. Egyszerű mérce: legalább a jel egy jellegzetes részének (például egy betű magasságának) megfelelő hely minden oldalon.
- **Legkisebb méret.** Mekkora méret alatt nem használható a fő változat, és helyette a jelet kell tenni. Ezt a kicsinyítési próbán látod.

Mindezt egy egyoldalas arculati lapra írd fel. Ebben segít a [mini arculati kézikönyv](/promptok/mini-arculati-kezikonyv/) prompt.

## 7. Átlátszó háttér és fájlformátumok

A generált logó szinte mindig háttérrel érkezik. Ha egy színes fejlécre vagy fotóra teszed, egy fehér téglalap marad körülötte.

**Csapda:** ha a képgenerátortól átlátszó hátteret kérsz, gyakran csak egy rajzolt szürke-fehér sakktábla-mintát kapsz, ami valójában a kép része. Nyisd meg sötét háttér előtt, és azonnal látszik.

Háttereltávolító funkció van a Canvában, a Photoshopban és több chatbotban is, és egy gyors közösségi posztra ez elég. Tiszta széleket viszont a vektoros fájlból exportált PNG ad.

A kész logóból ezt a csomagot érdemes elkészíteni, minden változatból:

| Formátum | Mire | Megjegyzés |
|---|---|---|
| **SVG** | weboldal, további szerkesztés | vektoros, bármekkorára nagyítható |
| **PDF (vektoros) vagy EPS** | nyomda, matricavágás, cégtábla | kérdezd meg, melyiket kéri a nyomda |
| **PNG átlátszó háttérrel** | Word, PowerPoint, Canva, közösségi média | több méretben, pl. 512 és 2000 px széles |
| **Favicon** | böngészőfül, telefon kezdőképernyő | csak a jel, négyzetesen, kis méretben is olvashatóan |

A JPG logóhoz nem jó: nem tud átlátszó hátteret, és a tömörítés elkoszolja az éles széleket.

## 8. Levédhetőség: szerzői jog és védjegy

Két külön dologról van szó, és gyakran összemossák őket.

### Szerzői jog

A magyar szerzői jogi törvény az egyéni, eredeti jellegű emberi alkotást védi. Az SZTNH szerzői jogi főosztályának szakértője [egy előadásában](https://itki.uni-nke.hu/document/itki-uni-nke-hu/csosz_gergely_a_prompt_szerepe_az_alkotasban.pdf) úgy foglalta össze: az AI nem szerző, a pusztán generált képen nem keletkezik szerzői jog, az emberi utómunka viszont már védett lehet, ezt esetenként kell megítélni. Ebből két gyakorlati következtetés adódik:

- egy változtatás nélkül használt AI-logóra mások is hivatkozhatnak, és nehéz lesz fellépni, ha valaki hasonlót használ;
- minél több a saját alkotói munkád benne (újrarajzolás, átalakítás, saját betűválasztás és elrendezés), annál erősebb a helyzeted.

A képgenerátor felhasználási feltételei külön kérdés: azt szabályozzák, hogy a szolgáltató felé használhatod-e üzleti célra a kimenetet. Erről részletesen az [AI-képek a marketingben](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) útmutató szól.

### Védjegy

A logó üzleti védelmét a védjegy adja, és ez nem azon múlik, hogy kézzel vagy AI-jal készült. A lajstromozott védjegy megtiltja, hogy mások a te áruiddal vagy szolgáltatásaiddal összetéveszthető jelet használjanak.

- **Előbb keress.** Magyar védjegyekre az SZTNH nyilvántartásában, uniós védjegyekre az EUIPO adatbázisában, a kettőre együtt a TMview oldalon. Ne csak a nevet nézd, hanem a hasonló ábrás jeleket is a saját területeden.
- **Áru- és szolgáltatási osztályok.** A védjegy csak azokra a területekre szól, amelyeket bejelentesz (például ruházat, vendéglátás, oktatás). Az osztályok számától függ a díj is.
- **Hivatalos díjak.** Az SZTNH-nál [egy osztályra 81 000 Ft](https://sztnh.gov.hu/sites/default/files/dijtablazat_vedjegy.pdf) a nemzeti védjegybejelentés díja, kettőre 108 000 Ft, háromra 148 500 Ft (2025. április 13. óta érvényes díjtáblázat). Az uniós védjegy az EUIPO-nál online bejelentve egy osztályra 850 euró. A védelem mindkét esetben tíz évig tart, és megújítható. Ehhez jöhet egy szakember díja, ha nem magad nyújtod be.
- **Vigyázz a megtévesztő levelekre.** Bejelentés után gyakran érkeznek hivatalosnak látszó díjbekérők magáncégektől. A díjat csak a hivatalnak kell fizetni.

## Ellenőrzőlista, mielőtt kiteszed

- Megvan a vektoros változat (SVG és PDF), nem csak egy PNG?
- A név valódi, licencelt betűtípussal van szedve, hibátlan ékezetekkel?
- Működik kicsiben, egy színnel és kör alakú kivágásban?
- Megvannak a színkódok képernyőre (HEX) és nyomtatásra (CMYK, szükség esetén Pantone)?
- Van fekvő, álló, csak jeles és fehér változat?
- Le van írva a védőzóna és a legkisebb méret?
- Rákerestél a hasonló védjegyekre a saját területeden?

Ha ezek mind megvannak, a logód már nem egy generált kép, hanem egy használható arculati elem.

## Források

- [SZTNH: védjegydíjak táblázata](https://sztnh.gov.hu/sites/default/files/dijtablazat_vedjegy.pdf)
- [SZTNH, Csősz Gergely: A prompt szerepe az alkotásban (előadás)](https://itki.uni-nke.hu/document/itki-uni-nke-hu/csosz_gergely_a_prompt_szerepe_az_alkotasban.pdf)
- [EUIPO](https://www.euipo.europa.eu/)
- [TMview védjegykereső](https://www.tmdn.org/tmview/)
