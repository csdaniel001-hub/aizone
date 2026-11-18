---
title: "Gyerek mesekönyv írása Claude-dal: az ötlettől a nyomtatott könyvig"
seo_title: "Mesekönyv írása Claude-dal: lépésről lépésre"
summary: "Szereplő, oldalterv, felolvasható szöveg, illusztráció és nyomtatás: így írsz Claude-dal saját képeskönyvet a gyerekednek vagy eladásra, valódi példával."
date: "2026-11-18"
updated: "2026-11-18"
minutes: 14
order: 17
toc: true
related: [esti-mese-a-gyerekednek, karakterlap-tobb-nezetbol, karakter-illusztracio, gyerekdal-mondoka-nevre, szinezo-gyerekeknek, lektori-velemeny-az-elso-fejezetrol]
---
Egy esti mesét Claude egy perc alatt megír. Egy mesekönyv más műfaj: oldalakra bontott történet, amelyben minden lapozás új képet hoz, a szöveget hangosan olvassák fel, és a gyerek huszadszorra is ugyanúgy várja a kedvenc mondatát. Ez az útmutató végigvisz a teljes úton, az első ötlettől a kinyomtatott példányig. A végén lesz egy kész kézirat oldaltervvel, illusztrációs leírásokkal és egy nyomtatható fájllal.

Az útmutatóban végig egy valódi példán dolgozunk. A **Bogyó, aki nem akart elaludni** egy 3–5 éveseknek szóló képeskönyv egy kis medvéről, aki nem akarja végigaludni a telet. A példaszövegeket Claude (Opus 5.5) írta az itt közölt kérésekre. Ha ugyanezt kéred, más szöveget kapsz, mert minden válasz egyedi.

Ha csak egy esti mesére van szükséged ma estére, nem kell végigcsinálnod ezt az utat: az [esti mese](/promptok/esti-mese-a-gyerekednek/) prompt egy lépésben megírja.

## 1. Döntsd el, kinek és miért írod

Mielőtt Claude-hoz fordulsz, három kérdésre válaszolj, mert ezek döntenek el mindent a szöveg hosszától a szavakig.

**Hány éves az olvasó?** A mesekönyvet szinte mindig egy felnőtt olvassa fel, de a gyereknek kell értenie. Az alábbi számok irányszámok, nem szabályok:

| Életkor | Szöveg egy dupla oldalon | Mondatok | Amit szeret |
|---|---|---|---|
| 1–3 év | 1–2 rövid mondat | 3–6 szó | ismétlés, hangutánzás, ismerős tárgyak |
| 3–5 év | 2–5 mondat | rövid, egyszerű | visszatérő mondat, egy kis bonyodalom, megnyugtató vég |
| 5–7 év | fél oldal | hosszabb is lehet | humor, fordulat, több szereplő |
| 7–9 év | egy oldal vagy több | változatos | fejezetek, kaland, saját olvasás |

**Kinek készül?** Egyetlen példány a saját gyerekednek egészen más, mint egy könyv, amelyet eladnál. Az első esetben a gyerek neve, a kutyátok és a nagymama kertje lehet a történetben. A másodikban olyan téma kell, amely ezer ismeretlen családnak is jelent valamit.

**Mit kapjon tőle a gyerek?** Egy érzést vagy egy helyzetet, nem tanulságot. A „tanulja meg, hogy osztozni kell” prédikáció lesz. Az „élje át, milyen, amikor valaki odaadja a kedvenc játékát” történet lesz.

A példánkban: 3–5 éveseknek, eladásra is alkalmas formában, és a téma az, amit minden szülő ismer: a gyerek nem akar lefeküdni, mert fél, hogy lemarad valamiről.

## 2. Hozz létre egy Claude-projektet a könyvnek

Egy mesekönyv napokig, hetekig készül, sok beszélgetésben. Ha minden alkalommal újra el kell magyaráznod, ki Bogyó és milyen a stílus, a szöveg lassan elcsúszik. Erre valók a projektek. Az Anthropic súgója szerint minden felhasználó használhatja őket, az ingyenes fiókkal is, ott legfeljebb öt projekt hozható létre. A projekt utasításaiban egyszer leírod, hogyan dolgozzon Claude, és ezt a projekt minden beszélgetésében követi.

A Claude bal oldali menüjében nyisd meg a Projects részt, hozz létre egy új projektet a könyv címével, és a projekt utasításaiba másold be ezt, a saját adataidra írva:

> Gyerek képeskönyvet írunk közösen, magyarul. Te gyerekkönyv-szerkesztőként dolgozol mellettem.
> - Olvasók: 3–5 évesek, a szöveget felnőtt olvassa fel.
> - Hangnem: meleg, nyugodt, enyhén humoros. Nincs ijesztő szereplő, veszély vagy veszteség.
> - Nyelv: rövid mondatok, hétköznapi szavak, élő magyar beszéd. Ne fordítsd angolos szerkezetekből, ne használj idegen szót, ahol van magyar.
> - A tanulságot soha ne mondd ki, a történet mutassa meg.
> - Ha valamit nem tudsz a szereplőkről vagy a világról, kérdezz, ne találd ki.
> - A kész szereplőket és az oldaltervet a projekt fájljai tartalmazzák; mindig azokhoz igazodj.

Amit később elfogadsz (a karakterlapot, az oldaltervet), azt mentsd el szöveges fájlba, és töltsd fel a projekt fájljai közé. Így minden új beszélgetés onnan folytatja, ahol abbahagytad.

## 3. Ötlet és karakterlap

Ne azzal kezdd, hogy „írj egy mesét egy medvéről”. Előbb kérj több irányt, és válassz közülük:

> Adj öt különböző ötletet egy 3–5 éveseknek szóló képeskönyvhöz erre a helyzetre: a gyerek nem akar lefeküdni, mert fél, hogy lemarad valamiről. Mindegyiknél add meg: főszereplő, a bonyodalom egy mondatban, a megoldás egy mondatban, és egy visszatérő mondat, amit a gyerek is mondhat. Kerüld a gyakori meséket (teknős és nyúl, csúnya kiskacsa és hasonlók), és ne legyen benne tanulság kimondva.

Az öt ötletből a téli álmot nem akaró medve lett a nyerő, mert a helyzet tökéletesen leképezi a lefekvést, mégis biztonságos távolságból: nem a gyerek nem akar aludni, hanem Bogyó. Ezután jön a karakterlap. Ez a könyv bibliája: minden későbbi szövegnek és képnek ehhez kell igazodnia.

> Készíts karakterlapot a kiválasztott ötlethez. Minden szereplőnél: név, kinézet három jól rajzolható jeggyel (szín, ruhadarab, egy apró különlegesség), jellem két mondatban, hogyan beszél, és mit akar a történetben. A végén írd le a helyszínt úgy, hogy egy illusztrátor el tudja képzelni.

Claude válaszából egy részlet:

> **Bogyó.** Kis barna medvebocs, kerek pocakkal. A bal füle mindig kicsit lekonyul, a nyakában piros, kötött sál, amelyet a nagymamája készített. Kíváncsi, mindent látni akar, és attól fél, hogy amíg alszik, valami csodálatos történik nélküle. Gyorsan beszél, és ha kérlel, mindig ugyanazt mondja: „Még egy kicsit, még egy percet!”
>
> **Cinke Csilla.** Sárga hasú, fekete sapkás kis cinege, aki télen is az erdőben marad. Fürge, sokat nevet, mindig ugrál egyik ágról a másikra. Bogyó legjobb barátja.
>
> **Anya medve.** Nagy, lassú mozgású, halkan és ráérősen beszél. Soha nem siettet, inkább vár.
>
> **Helyszín.** Tölgyerdő egy domboldalon, ősz végén. A medvék odúja a domb aljában van, a bejáratnál száraz levélkupac. A domb tetejéről az egész erdő látszik.

A karakterlapon a „három jól rajzolható jegy” nem dísz. A piros sál és a lekonyuló fül miatt lesz Bogyó minden képen felismerhető, akárki vagy akármi rajzolja.

## 4. Oldalterv: a történet lapozásra bontva

A képeskönyv nem folyó szöveg, hanem dupla oldalak sora. Minden lapozásnál a gyerek új képet lát, ezért a lapozás maga is a történet része: ott érdemes megállni, ahol a gyerek tudni akarja, mi jön. A hagyományos képeskönyv 12–14 dupla oldal szöveggel, plusz a borító és a címoldal.

> A karakterlap alapján készíts oldaltervet 12 dupla oldalra. Minden oldalnál egy sorban: mi történik, mit látunk a képen, és hol van feszültség a lapozás előtt. A visszatérő mondat legalább négyszer szerepeljen, és a végén fordítsd meg: más mondja, más okból. Szöveget még ne írj.

Claude oldaltervéből:

> 1. Ősz vége, hullanak a levelek. Anya hívja Bogyót aludni. Bogyó a domb tetején: „Még egy kicsit, még egy percet!”
> 2. Bogyó elszalad megnézni az utolsó levelet a fán. *Lapozás előtt: leesik-e?*
> 3. Találkozik Cinke Csillával. Csilla elmeséli, mi lesz télen: hó, jégcsapok, csúszkálás.
> 4. Bogyó szomorú: ő mindebből semmit nem fog látni.
> 5. Leesik az első hó. Bogyó kinyújtja a nyelvét, egy hópehely ráesik.
> 6. Bogyó fázik és ásít. „Még egy kicsit…”, de a szeme lecsukódik. *Lapozás előtt: elalszik a havon?*
> 7. Csilla ötlete: minden reggel elénekel egy dalt az odú előtt, és Bogyó álmában hallani fogja.
> (…)
> 12. Tavasz. Bogyó meséli el Csillának az álmát. A végén Csilla kéri: „Még egy kicsit, még egy percet!” Most Bogyó nevet.

Ezen a ponton te döntesz. Olvasd végig, és kérdezd meg magadtól: van-e olyan oldal, ahol semmi sem történik? Kell-e mind a 12? Itt egy oldal törlése két perc, a kész szövegnél egy óra. Ha egy oldal gyenge, kérj rá két másik változatot, és válassz. Az elfogadott oldaltervet mentsd a projekt fájljai közé.

## 5. A szöveg megírása oldalanként

Most jöhet a szöveg, de ne egyben. Kérd három-négy oldalanként, és mindegyik után olvasd el hangosan.

> Írd meg az 1–4. oldal szövegét az oldalterv alapján. Oldalanként legfeljebb öt rövid mondat. A párbeszédet magyar idézőjellel írd. Úgy írj, hogy jól hangozzon felolvasva: legyen ritmusa, de ne rímeljen. Minden oldal alá írj egy sort az illusztrátornak arról, mi legyen a képen.

Claude szövegéből az 1. és a 6. oldal:

> **1. oldal**
> Az erdőben sárga és piros levelek hullottak.
> Anya medve kiszólt az odúból: „Bogyó, gyere be! Ideje aludni egészen tavaszig.”
> Bogyó a domb tetején ült, és nézte, hogyan táncolnak a levelek.
> „Még egy kicsit, még egy percet!”
>
> *Kép: Bogyó hátulról a domb tetején, piros sálja lobog, előtte az őszi erdő. Lent kicsiben az odú, a bejáratban Anya medve.*
>
> **6. oldal**
> A hópelyhek puhán hullottak Bogyó orrára, fülére, piros sáljára.
> Bogyó ásított egy nagyot.
> „Még egy kicsit… még egy… percet…”
> A szeme lassan lecsukódott.
>
> *Kép: Bogyó ül a hóban, félig lehunyt szemmel, a feje oldalra billen. A lekonyuló fülén egy hópehely. Fölötte egy ágon Cinke Csilla aggódva nézi.*

Figyeld meg, mit csinál a visszatérő mondat a 6. oldalon: ugyanaz a mondat, de a három pont miatt a felolvasó magától lelassít, és elhalkul. A gyerek ezt érzi, és ásít.

## 6. Felolvasási próba és szerkesztés

A mesekönyv szövegét fülre írják. Ami papíron jó, felolvasva lehet döcögős, és fordítva. Ez a lépés választja el a jó könyvet az AI-szagú szövegtől.

**Olvasd fel hangosan, az elejétől a végéig.** Ahol megbotlik a nyelved, ott a mondat rossz. Ahol unatkozol, ott túl hosszú. Ha van gyerek a közelben, olvasd fel neki is, és figyeld, hol néz el, és hol szól közbe.

**Kérj szerkesztői véleményt.** Claude jó szerkesztő, ha kifejezetten azt kéred tőle, hogy keresse a hibát:

> Olvasd el a teljes szöveget úgy, mint egy szigorú gyerekkönyv-szerkesztő. Ne dicsérj, csak a problémákat sorold fel, oldalszámmal: túl nehéz szó egy 3–5 évesnek, túl hosszú mondat, magyartalan vagy fordításízű fordulat, ismétlés, ami nem szándékos, és bármi, ami ijesztő lehet. Ne írd át, csak jelezd.

Claude visszajelzéséből:

> 3. oldal: a „jégcsap” szót egy 3 éves nem biztos, hogy ismeri. Ha a képen látszik, maradhat, mert a kép megmagyarázza.
> 7. oldal: „Csilla ötlete az volt, hogy…” Ez elbeszélő, nem mesélő mondat. Jobb, ha Csilla maga mondja ki.
> 9. oldal: Bogyó kérdése, „És ha elfelejted?”, jó, de Anya válasza túl hosszú, felolvasva elvész.

A „ne írd át, csak jelezd” fontos. Ha Claude rögtön átírja, a saját hangod helyett az övé marad a szövegben. A javítást kérd külön, egyesével, vagy írd át te.

**Szűrd ki a fordításízt.** Az AI-szövegben könnyen marad angolos szerkezet („ez egy olyan nap volt, ami…”). A [Magyarosító](/magyarosito/) eszköz ezeket kiemeli.

**Rímes könyv?** Lehet, de magyarul a rím és a ritmus az AI-nak még mindig nehéz. Gyakran rímel, de a hangsúlyok rossz helyre esnek, és a vers döcög. Ha rímeset szeretnél, kérj először rímtelen, jó szöveget, és azt alakíttasd versbe szakaszonként, mindegyiket hangosan ellenőrizve. A rövid mondókákhoz, például a visszatérő mondathoz, a [gyerekdal és mondóka](/promptok/gyerekdal-mondoka-nevre/) prompt jó kiindulás.

## 7. Illusztráció

A képeskönyvben a kép legalább annyit mesél, mint a szöveg. Három utad van.

**Rajzold a gyerekkel.** A saját példányhoz ez a legszebb megoldás. A szöveg kész, a gyerek megrajzolja Bogyót, ti beszkennelitek vagy lefotózzátok. Senkinek sincs ilyen könyve.

**Kérj fel illusztrátort.** Ha eladnád a könyvet, ez a legbiztosabb. Az oldalterv és az illusztrációs leírások pontos megbízást adnak, és sokat spórolsz vele az egyeztetésen.

**Készíttesd képgenerátorral.** Claude ebben úgy segít, hogy a karakterlapból és az oldaltervből képgeneráló promptokat ír minden oldalhoz:

> A karakterlap és az oldalterv alapján írj képgeneráló promptot mind a 12 oldalhoz, angolul. Minden prompt azonos stílusleírással kezdődjön: puha akvarell gyerekkönyv-illusztráció, meleg őszi színek, sok üres hely a szövegnek a kép felső harmadában. Bogyó leírása minden promptban szóról szóra ugyanaz legyen.

A legnehezebb rész, hogy Bogyó minden oldalon ugyanúgy nézzen ki. Ehhez előbb egy karakterlapot kell készíteni a figuráról több nézetből, és azt használni referenciaként. Ennek a menetét az [egységes képsorozat](/utmutatok/egyseges-kepsorozat-ai-val/) útmutató írja le részletesen, a karakterlaphoz a [karakterlap több nézetből](/promptok/karakterlap-tobb-nezetbol/) prompt ad kész kérést. Hagyj helyet a szövegnek: ha a képen nincs üres terület, a betűk a fontos részletekre kerülnek.

Ha a gyerekkel közösen színeznétek, a [színező gyerekeknek](/promptok/szinezo-gyerekeknek/) prompttal az oldalakból kifestőt is készíthetsz.

## 8. Tördelés és nyomtatás

**Egy példány otthonra.** A legegyszerűbb egy fotókönyv-szolgáltatás vagy egy online tervező, például a Canva, ahol képet és szöveget oldalanként rendezel el, aztán nyomtatott könyvként rendeled meg. Négyzetes vagy fekvő formátum illik leginkább a képeskönyvhöz. Egy darab ára jellemzően néhány ezer forint, de nézd meg az aktuális árlistát.

**Betű és elrendezés.** Felolvasott könyvnél is nagy, jól olvasható betű kell, legalább 16–18 pontos, egyszerű betűtípussal. A sorokat ne tördeld a kép legsötétebb részére.

**Ha eladnád.** Itthon a könyv azonosítóját, az ISBN-t az Országos Széchényi Könyvtár Magyar ISBN Irodája adja ki. Az igénylés ingyenes, de minden formátumhoz (keménytáblás, puhafedeles, PDF, e-könyv) külön szám kell. Ha az Amazon önkiadó rendszerében, a KDP-ben adnád ki, ott feltöltéskor meg kell adnod, hogy a szöveg, a képek vagy a fordítás AI által generált-e. Az Amazon megkülönbözteti az AI által generált tartalmat, amelyet jelezni kell, és az AI által segített munkát, például ötletelést vagy nyelvi ellenőrzést egy ember írta szövegen, amelyet nem. Egy olyan könyv, amelyben Claude írta a szöveget, és te szerkesztetted, az előbbi kategóriába esik.

## 9. Szerzői jog és tisztesség

Ez a rész nem jogi tanácsadás, eladás előtt kérdezz szakértőt.

- **A szerzői jog emberi alkotást véd.** Minél nagyobb részét írta vagy rajzolta AI, annál bizonytalanabb, mennyire tudod megvédeni a könyvet a másolástól. Minél többet teszel hozzá a sajátodból (ötlet, szerkezet, átírás, saját rajz), annál inkább a tiéd.
- **Ne utánozz élő szerzőt vagy ismert szereplőt.** Az „írj úgy, mint [ismert író]” vagy egy ismert mesefigura újrahasznosítása bajba sodorhat, és a könyved sem lesz tőle eredeti.
- **Légy őszinte az olvasóval.** Ha AI segített, írd bele az impresszumba, például: „A szöveg Claude segítségével készült, szerkesztette: [NÉV].” A szülők egyre jobban figyelnek erre, és az átláthatóság bizalmat ad.
- **A saját gyereked adatai.** A projekt utasításaiba és a szövegbe elég a keresztnév. A teljes nevet, az óvodát és a lakcímet ne írd be. Erről bővebben a [mit ne írj be az AI-ba](/utmutatok/mit-ne-irj-be-az-ai-ba/) útmutató szól.

## Gyakori hibák

- **Egyetlen kéréssel az egész könyv.** Az eredmény egy átlagos, hosszú mese lesz, nem képeskönyv. A lépések (karakterlap, oldalterv, szöveg) teszik könyvvé.
- **Kimondott tanulság.** Ha az utolsó oldalon az áll, hogy „Bogyó megtanulta, hogy…”, húzd ki. A gyerek érti a történetből.
- **Túl sok szöveg egy oldalon.** Ha egy 3 éves fészkelődik, mielőtt lapozhatnál, rövidíts.
- **Nincs felolvasási próba.** A szemmel olvasott szöveg mást mutat, mint a felolvasott.
- **Mindenki más az illusztrációkon.** Karakterlap és referencia nélkül a képgenerátor minden oldalon új medvét rajzol.
- **Elfogadod az első változatot.** Az első szöveg kiindulópont. A jó könyvek szerkesztéssel lesznek jók, ez AI-val sincs másképp.

## Gyorslista

1. Életkor, cél, téma eldöntve.
2. Claude-projekt létrehozva az utasításokkal.
3. Öt ötletből egy kiválasztva, karakterlap elmentve a projektbe.
4. Oldalterv 12–14 dupla oldalra, átnézve és elmentve.
5. Szöveg oldalanként megírva, hangosan felolvasva.
6. Szerkesztői vélemény bekérve, javítások egyesével.
7. Illusztráció: saját rajz, illusztrátor vagy képgenerátor karakterlappal.
8. Tördelés nagy betűvel, nyomtatás, eladásnál ISBN és AI-jelölés.
