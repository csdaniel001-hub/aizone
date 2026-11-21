---
title: "Marketingcsapat AI-ügynökökből: szerepek, átadás, ellenőrzés"
seo_title: "AI-ügynökök a marketingben: így építs csapatot"
summary: "Kutató, szövegíró, lektor, elemző: így építs AI-ügynökökből marketingcsapatot közös márkakönyvvel, feladatlappal és egy végigvitt kampánypéldával."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 14
order: 51
related: [ugyfelszolgalati-hangnem-utmutato, vevoi-velemenyek-elemzese, karacsonyi-kampany-kisvallalkozasnak, ab-teszt-terve-es-kiertekelese]
---
Egy egész marketingcsapatot fel lehet építeni AI-ügynökökből, de nem úgy, ahogy a hirdetések ígérik. Nem dőlsz hátra, miközben a gépek kampányt visznek helyetted. Inkább olyan, mintha kapnál hat-hét nagyon gyors, fáradhatatlan gyakornokot: mindegyik ért valamihez, egyik sem dönt, és mindegyik munkáját át kell nézni. A marketingvezető te maradsz.

Ha ezt elfogadod, a nyereség óriási. Egy kis cégnél vagy egyszemélyes vállalkozásnál a kutatás, a szövegírás, a hirdetésváltozatok és a heti riport napokat visz el. Jól felállított ügynökcsapattal ebből órák lesznek, és a te időd arra jut, amire egy gép nem képes: dönteni, ízlést vinni a munkába és felelősséget vállalni.

![Ábra: a marketingvezető feladatlapot ad a kutatónak, onnan a munka a stratégán, a szövegírón és a lektoron át visszakerül hozzá jóváhagyásra, majd a hirdetéskezelőhöz és az elemzőhöz; minden ügynök ugyanabból a márkakönyvből dolgozik](/assets/utmutatok/ai-marketingcsapat.svg "Minden ügynök ugyanabból a márkakönyvből dolgozik, és minden anyag nálad fut össze jóváhagyásra.")

## Mit értünk itt ügynökön?

Az „ügynök” szót sokféle dologra használják, ezért érdemes három szintet megkülönböztetni:

1. **Szerepre szabott asszisztens.** Egy csevegő állandó utasításokkal és háttéranyaggal, amely mindig ugyanazt a szerepet tölti be. Ilyen a ChatGPT-ben egy projekt vagy egy egyedi GPT, a Claude-ban egy projekt vagy egy skill, a Geminiben egy Gem. Ez a legegyszerűbb, és a haszon nagy része már itt megvan.
2. **Eszközt használó ügynök.** Böngészik, fájlokat olvas, dokumentumot készít, és összeköthető más alkalmazásokkal. Ilyen a ChatGPT ügynök módja, a Claude a csatlakoztatott alkalmazásokkal, vagy a Gemini kísérleti ügynöke.
3. **Ütemezett folyamat.** Egy feladat, amely magától lefut megadott időben, például hétfő reggel. Mindhárom nagy csevegőben van ilyen a fizetős csomagokban: a ChatGPT-ben és a Claude-ban ütemezett feladatnak, a Geminiben ütemezett műveletnek hívják.

A nevek és a pontos funkciók gyorsan változnak, és csomagonként eltérnek. Indulj az első szinttel: ha az működik, jöhet a többi.

## 1. lépés: A közös alap, a márkakönyv

Mielőtt egyetlen ügynököt is beállítanál, írj meg egy dokumentumot, amelyből mindegyik dolgozni fog. Ez a márkakönyv. Enélkül minden ügynök a saját fejétől ír, és a csapatod hét különböző hangon fog beszélni.

Mi legyen benne?

- **Kik vagytok:** egy bekezdés a cégről, és arról, mitől vagytok mások.
- **Kinek szóltok:** a fő vevőcsoportok, a saját szavaikkal leírva. Ehhez a legjobb alapanyag a valódi vásárlói értékelés és az ügyfélszolgálati levél.
- **Hangnem:** tegeztek vagy magáztok, mennyire vagytok lazák, milyen szavakat soha nem használtok.
- **Termékek és árak:** a pontos, aktuális lista.
- **Bizonyítható állítások:** amit igazolni tudtok (díj, vásárlói szám, garancia, szállítási idő). Az ügynökök csak ezeket állíthatják.
- **Tilos:** amit soha nem írtok le, például versenytárs lejáratása, egészségre vonatkozó ígéret, „a legjobb Magyarországon”.

A „bizonyítható állítások” lista a legfontosabb. Az AI szívesen ír olyat, hogy „több ezer elégedett vásárló”, akkor is, ha ilyet sosem mondtál neki. Ha a lista ott van, a lektor ügynök ehhez tudja mérni a szövegeket.

Ha nincs időd megírni, kérdeztesd ki magad:

```prompt
Segíts megírni a cégem márkakönyvét, amelyet AI-ügynökök fognak
használni. Kérdezz ki egyenként: egyszerre csak egy kérdést tegyél
fel, és várd meg a válaszomat.

A végén ebben a szerkezetben foglald össze:
1. Kik vagyunk (egy bekezdés)
2. Kinek szólunk (vevőcsoportok, az ő szavaikkal)
3. Hangnem (tegezés vagy magázás, stílus, tiltott szavak)
4. Termékek és árak
5. Bizonyítható állítások (csak amit én mondtam)
6. Amit soha nem írunk le

Semmit ne egészíts ki magadtól. Ha egy részhez nincs adatod,
írd oda: [HIÁNYZIK].
```

A hangnemhez külön segítség az [ügyfélszolgálati hangnem útmutató](/promptok/ugyfelszolgalati-hangnem-utmutato/) prompt, a vevőcsoportokhoz pedig a [vásárlói vélemények elemzése](/promptok/vevoi-velemenyek-elemzese/).

## 2. lépés: A csapat felállása

Nem kell mind a hét szerep. Egy kis cégnél a szövegíró és a lektor már önmagában rengeteget ér, a többi jöhet később.

| Szerep | Mit csinál | Mit ad át | Mit nem tehet |
|---|---|---|---|
| Kutató | Összegzi a vásárlói véleményeket, a versenytársak nyilvános oldalait, a keresési szándékot | Rövid jelentés forrásokkal | Nem talál ki adatot, minden állításhoz forrást ad |
| Stratéga | Üzenetirányokat javasol a kutatás alapján | 2-3 irány, mindegyik mellett érvekkel | Nem dönt helyetted |
| Szövegíró | Megírja az anyagokat a jóváhagyott irány alapján | Kész szövegek csatornánként | Nem ígér, nem állít olyat, ami nincs a márkakönyvben |
| Közösségi média | Posztokat, tartalomnaptárt készít | Ütemterv és posztszövegek | Nem posztol magától |
| Hirdetéskezelő | Hirdetésváltozatokat és tesztterveket ír | Változatok és tesztterv | Nem fér hozzá a hirdetési fiókhoz, nem költ |
| Elemző | A feltöltött számokból heti összefoglalót ír | Riport és javaslatok | Nem következtet olyanra, amit a számok nem mutatnak |
| Lektor | Ellenőrzi az összes anyagot a márkakönyv alapján | Hibalista, a hiba helyével | Nem írja át a szöveget, csak jelez |

### Miért nem elég egyetlen beszélgetés?

Mert egy beszélgetésben minden összekeveredik. Ha ugyanabban a csevegésben kutatsz, stratégiát gyártasz, szöveget íratsz és ellenőriztetsz, a modell egy idő után elfelejti a korábbi utasításokat, és a saját munkáját fogja jónak találni. A külön szerep külön utasítást és tiszta lapot jelent.

Ez a lektornál a legfontosabb. A lektor ne lássa, hogyan született a szöveg, csak a kész anyagot és a márkakönyvet. Így nem a szövegíró gondolatmenetét követi, hanem úgy olvas, mint a vevőd.

## 3. lépés: Egy szerep megírása

Minden szerep utasítása ugyanabból áll: ki ő, mit kap, mit ad ki és milyen formában, mikor kérdezzen vissza, és mit nem tehet soha. A márkakönyvet csatold a projekthez vagy a skillhez, hogy mindig kéznél legyen.

Így néz ki a szövegíróé:

```prompt
Te a cégünk szövegírója vagy. A márkakönyvünk mellékelve van:
minden szövegnél ebből dolgozz.

Mit kapsz: egy feladatlapot (cél, célcsoport, csatorna, határidő,
kötelező elemek, tiltások) és a jóváhagyott üzenetirányt.

Mit adsz ki:
- a kért szövegeket csatornánként, külön címmel,
- minden szöveg végén egy „Átadás” részt: mit feltételeztél,
  melyik állítás miből származik, mit kell ellenőrizni.

Szabályok:
- Csak a márkakönyv „bizonyítható állítások” listájában szereplő
  állításokat használhatod. Ha egy állítás jól jönne, de nincs
  a listán, írd az Átadásba javaslatként, a szövegbe ne.
- Árat, akciót, határidőt csak a feladatlapból vehetsz át.
- A hangnem a márkakönyv szerint: ne válts tegezésről magázásra.
- Ha a feladatlap hiányos, ne találgass: kérdezz vissza, mielőtt
  írni kezdesz.
```

És a lektoré, amely a csapat legfontosabb tagja:

```prompt
Te a cégünk lektora vagy. A márkakönyvünk mellékelve van.
Nem írod át a szövegeket, csak hibát keresel.

Minden kapott anyagnál nézd meg:
1. Van-e benne olyan állítás, ami nincs a márkakönyv bizonyítható
   állításai között? Idézd a mondatot.
2. Egyezik-e minden ár, akció és határidő a feladatlappal?
3. Egységes-e a hangnem (tegezés vagy magázás, stílus) az összes
   anyagban?
4. Van-e benne olyan ígéret, amelynek a teljesítése nem rajtunk
   múlik (például a futárszolgálat határideje)?
5. Van-e gépies, fordításszerű magyar fordulat?

Hibalistát adj: anyag, idézett mondat, mi vele a gond, súlyosság
(kritikus, fontos, apróság). Ha nincs hiba, azt írd, hogy nincs,
és ne keress erőltetve.
```

Az „és ne keress erőltetve” sor nem díszítés. Enélkül a lektor minden anyagban talál valamit, mert azt hiszi, ez a dolga. Arról, hogyan kérj valóban őszinte bírálatot, az [őszinte visszajelzés az AI-tól](/utmutatok/oszinte-visszajelzes-ai-tol/) útmutató szól.

## 4. lépés: Az átadás, ahol a csapatok elvéreznek

Az ügynökcsapatok ott romlanak el, ahol az emberi csapatok is: az átadásnál. A kutató mást ért „célcsoporton”, mint a szövegíró, a szövegíró nem tudja, hogy az akció csak december 15-ig tart, és már kész is a baj. Ezért minden munka egy feladatlappal indul, és minden ügynök ugyanazt a formát kapja.

```prompt
FELADATLAP
Cél: [MIT AKARUNK ELÉRNI, SZÁMMAL]
Célcsoport: [KINEK SZÓL, A MÁRKAKÖNYV MELYIK CSOPORTJA]
Csatornák: [HOL JELENIK MEG]
Határidő: [MIKORRA KELL]
Kötelező elemek: [ÁR, AKCIÓ, HATÁRIDŐ, LINK]
Tiltások: [MIT NE ÍRJON]
Mérőszám: [MIBŐL LÁTJUK, HOGY BEVÁLT]
Mellékletek: [MILYEN ANYAGOT KAP MELLÉ]
```

A feladatlapot te töltöd ki, minden kampány elején egyszer. Öt perc, és utána minden ügynök ugyanabból dolgozik.

## 5. lépés: Egy kampány végigfuttatva

Nézzük meg egy kitalált példán, hogyan dolgozik együtt a csapat. A Szemes Műhely egy budapesti kávépörkölő webshop. Karácsonyra ajándékcsomagot árulnak, és a cél december 15-ig 300 csomag eladása.

**A feladatlap.** Te töltöd ki: a cél 300 csomag, a célcsoport a márkakönyv „ajándékot keresők” csoportja, a csatornák a termékoldal, a Facebook- és Instagram-hirdetés, két hírlevél és hat poszt. Kötelező elem az ár, az ingyenes szállítás 15 000 forint felett és a rendelési határidő.

**Kutató.** Megkapja az elmúlt év vásárlói értékeléseit és az ügyfélszolgálati leveleket, név nélkül. Azt adja vissza, hogy az ajándékot vásárlók három dolgot emlegetnek: a csomagolást, hogy „olyannak is jó, aki nem kávészakértő”, és a félelmet, hogy nem ér oda időben.

**Stratéga.** Három irányt javasol: „ajándék kávéimádónak és kezdőnek is”, „helyi, kézműves, budapesti” és „biztosan odaér karácsonyra”. Mindegyik mellé leírja, melyik vevői mondatra épül. Te az elsőt választod, a harmadikból egy elemet átveszel.

**Szövegíró.** Megírja a termékoldalt, három hirdetésváltozatot, két hírlevelet és hat posztot. Az Átadásban jelzi, hogy a „100% arabica” jól jönne a termékoldalon, de nincs a bizonyítható állítások között.

**Lektor.** Ezt a listát adja vissza:

> **Kritikus.** 2. hirdetés: „Garantáltan megérkezik karácsonyig.” A szállítás a futárszolgálaton múlik, ezt nem tudjuk garantálni. Javaslat: a rendelési határidőt kell megadni, nem garanciát.
> **Fontos.** 1. hírlevél: magázik („Lepje meg szeretteit”), a márkakönyv szerint tegezünk.
> **Fontos.** 4. poszt: „Budapest legjobb kávéja.” Nincs a bizonyítható állítások között.
> **Apróság.** Termékoldal: „ez azt jelenti, hogy…” fordításszerű, átfogalmazható.

Egyik hiba sem látszott volna egy gyors átolvasáskor, és az első kettőből valódi ügyfélpanasz lett volna.

**Te.** Átnézed a javított anyagokat, és jóváhagyod őket. Itt dől el, mi megy ki: ezt a lépést soha ne add ki a kezedből.

**Hirdetéskezelő.** A jóváhagyott változatokból teszttervet ír: melyik két változatot futtasd egymás ellen, mekkora kerettel, és mennyi idő után dönts. A tesztek tervezéséhez az [A/B teszt terve és kiértékelése](/promptok/ab-teszt-terve-es-kiertekelese/) prompt ad kész szerkezetet.

**Elemző.** Egy hét múlva megkapja a hirdetési és a webshop-exportot, és megírja, melyik változat működik, hol esnek ki a vásárlók, és mit érdemes módosítani. Ha a számok kevesek a következtetéshez, ezt is meg kell mondania.

A karácsonyi kampány egészének megtervezéséhez a [karácsonyi kampány kisvállalkozásnak](/promptok/karacsonyi-kampany-kisvallalkozasnak/) prompt is jól jön, a profi kampányfolyamatról pedig a [marketingkampány AI-jal profiknak](/utmutatok/marketingkampany-ai-val-profiknak/) útmutató szól részletesen.

## 6. lépés: Mit automatizálj, és mit ne?

Ha a csapat bevált, csábító mindent ütemezni. Egy egyszerű szabály segít: **az ügynök javasol, az ember élesít.**

| Nyugodtan ütemezheted | Mindig ember csinálja |
|---|---|
| Heti riport vázlata a feltöltött számokból | Bármi publikálása |
| A versenytársak nyilvános oldalainak heti áttekintése | Válasz az ügyfeleknek |
| Tartalomnaptár-vázlat a következő hónapra | Hirdetési keret költése és módosítása |
| Ötletgyűjtés a heti iparági hírekből | Ár, akció, határidő megadása |
| Emlékeztető a lejáró kampányokról | Válsághelyzet, panasz, jogi kérdés |

Az ütemezett feladatok úgy futnak le, hogy nem ülsz mellettük. Ezért olyat ne bízz rájuk, aminek a hibáját már nem tudod visszacsinálni.

## 7. lépés: Megéri? Mérd meg

Négy hét után nézd meg:

- **Mennyi időbe telik egy anyag** a feladatlaptól a jóváhagyásig, és ez mennyi volt korábban?
- **Hány anyag megy át változtatás nélkül** a lektoron és rajtad?
- **Melyik hibát találja meg a lektor újra és újra?** Ha mindig ugyanazt, akkor nem a szöveget kell javítani, hanem a szövegíró utasítását vagy a márkakönyvet.
- **Jobbak lettek-e az eredmények**, vagy csak több anyag készül?

Az utolsó kérdés a legfontosabb. Az ügynökcsapat könnyen gyárt sok közepes anyagot. Ha a több anyag nem hoz több eladást, kevesebbet csinálj, de jobban.

A szerepek utasításait tartsd rendben egy helyen, verzióval, hogy lásd, mi változott. Ebben a [saját promptkönyvtár építése](/utmutatok/sajat-promptkonyvtar-epitese/) útmutató segít.

## Mire figyelj?

- **Vásárlói adat ne kerüljön a csevegőbe név szerint.** Értékelést, levelet, CRM-exportot csak név, e-mail-cím és telefonszám nélkül másolj be, és nézd meg a céges fiók adatkezelési beállításait. Részletek: [Mit ne írj be egy AI-csevegőbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)
- **A reklámállításokért te felelsz, nem az AI.** Ha egy hirdetés valótlant vagy félrevezetőt állít, azért a cég felel. Ezért kell a bizonyítható állítások listája és a lektor.
- **Az AI-tartalom jelölése.** Az EU AI-rendeletének átláthatósági szabályai 2026. augusztus 2. óta alkalmazandók: ha valósághűnek tűnő képet vagy videót készítesz AI-jal, vagy egy AI-csevegő beszél az ügyfeleiddel, azt jelezni kell. A hirdetési platformoknak is vannak saját jelölési szabályaik. A képekről az [AI-képek a marketingben](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) útmutató szól. Ez nem jogi tanácsadás, konkrét esetben kérdezz meg szakembert.
- **Hirdetési fiókhoz és jelszóhoz ne adj hozzáférést.** Az ügynök ne tudjon pénzt költeni. A beállítást te végezd el a kész terv alapján.
- **A márkakönyv élő dokumentum.** Ha változik egy ár vagy egy szabály, egy helyen írd át, és minden ügynök azt fogja használni.
- **Kicsiben kezdd.** Szövegíró és lektor, egy kampányon. Ha működik, jöhet a kutató, aztán a többi.
