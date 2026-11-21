---
title: "AI a kisvállalkozásban: öt feladat, amit már holnap rábízhatsz"
seo_title: "AI kisvállalkozásnak: ajánlat, ügyfélválasz, értékelés"
summary: "Egy burkoló egyéni vállalkozó hetén végigvezetve: válasz az érdeklődőnek, félreérthetetlen árajánlat és egy negatív értékelés, mind előtte-utána példával."
date: "2026-11-19"
updated: "2026-11-21"
minutes: 9
order: 23
related: [valasz-online-erdeklodesre, ajanlat-utankovetese, negativ-ertekeles-megvalaszolasa, ugyfelszolgalati-hangnem-utmutato]
---
Egy kisvállalkozásban a tulajdonos egyszerre szakember, értékesítő, ügyfélszolgálatos és marketinges. Az AI egyiket sem veszi át, de a szövegekkel járó munkából hetente órákat levehet. A kérdés csak az, hogy jól kérd: a kisvállalkozásnál ugyanis egy rosszul megírt üzenet nem csak csúnya, hanem ügyfelet vagy pénzt is visz.

Az alábbiakban egy kitalált, de nagyon is valós helyzeten megyünk végig. Gábor burkoló, egyéni vállalkozó, egy alkalmazottal dolgozik. Ügyfelei többnyire Facebookon és telefonon keresik.

## 1. Válasz az érdeklődőnek

Hétfő este érkezik egy üzenet:

> Szia! Fürdőszobát kéne felújítani, kb. 6 nm. Mennyibe kerülne és mikor tudnál jönni?

### Ha csak annyit kérsz, hogy „írj választ”

> Tisztelt Érdeklődő! Köszönjük megkeresését. Fürdőszoba-burkolás esetén a munkadíj jellemzően 8000-15 000 Ft/nm között alakul. Örömmel állunk rendelkezésére, akár már a jövő héten is. Üdvözlettel: …

Három baj van vele. Az ügyfél tegezett, a válasz magáz, és hivatali levélnek hangzik. Az ár a modell találgatása, nem Gábor ára, és az ügyfél ezt fogja számon kérni. A „jövő héten” pedig egy ígéret, amiről Gábor nem is tud: januárig be van táblázva.

### A jobb kérés

Add meg azt, amit csak te tudsz: a saját áraidat, a szabad időpontodat, és hogy mi a következő lépés.

```prompt
Válaszolj ügyfélnek Facebook-üzenetben. Az ügyfél tegezett,
te is tegezd. Legyen rövid, közvetlen, legfeljebb 5 mondat.

Az üzenete: „Fürdőszobát kéne felújítani, kb. 6 nm. Mennyibe
kerülne és mikor tudnál jönni?”

Amit tudok:
- Pontos árat csak felmérés után tudok mondani. A felmérés ingyenes.
- A munkadíjam burkolásra általában 11-14 ezer Ft/nm, ez a bontást
  és az anyagot nem tartalmazza.
- Felmérni jövő héten kedd vagy csütörtök délután tudok menni,
  kezdeni január közepétől tudok.
- Kérj tőle 2-3 fotót a jelenlegi fürdőszobáról.

Ne ígérj semmit, ami itt nincs leírva, és ne adj kedvezményt.
```

### Ilyesmit kapsz

> Szia! Köszi, hogy írtál. Pontos árat a felmérés után tudok mondani, ami ingyenes. Tájékoztatásul: a burkolás munkadíja nálam általában 11-14 ezer Ft/nm, ebben nincs benne a bontás és az anyag. Jövő héten kedden vagy csütörtökön délután ki tudok menni megnézni, a munkát január közepétől tudom kezdeni. Ha addig küldesz 2-3 fotót a mostani fürdőről, már előre tudok mondani pár dolgot.

Ugyanannyi idő megírni, de minden mondata igaz, és van benne következő lépés. Ha sok ilyen üzenetet kapsz, a [válasz online érdeklődésre](/promptok/valasz-online-erdeklodesre/) prompt kidolgozva adja ugyanezt.

## 2. Árajánlat, amit nem lehet félreérteni

A felmérés után Gábor jegyzetei így néznek ki:

> 6,2 nm fal, 4,1 nm padló. Régi csempe le, sitt el. Vízszigetelés kell a zuhany körül. Anyagot ügyfél veszi, segítek választani. Kb. 7 munkanap. 30% előleg.

Ebből kell egy ajánlat, amit az ügyfél megért, és ami később nem okoz vitát. A kisvállalkozói viták nagy része nem a munkáról, hanem arról szól, ami nem volt leírva: ki veszi az anyagot, benne van-e a sittszállítás, mennyi az előleg, és mi történik, ha bontás közben kiderül valami.

```prompt
Írj ebből árajánlatot egy magánszemély ügyfélnek, közérthetően.

Jegyzeteim: [JEGYZETEK]
Áraim: [TÉTELEK ÉS ÁRAK]

A szerkezet:
1. Mit tartalmaz a munka, tételesen, árral.
2. Mit NEM tartalmaz (külön kiemelve).
3. Mennyi a végösszeg, és ez nettó, bruttó vagy ÁFA nélküli.
4. Kezdés, várható időtartam, fizetési ütemezés.
5. Mi történik, ha bontáskor rejtett hiba derül ki.
6. Meddig érvényes az ajánlat.

Számot, határidőt, kedvezményt ne találj ki. Ha valamelyik
adat hiányzik, jelöld így: [HIÁNYZIK], és sorold fel a végén.
```

A `[HIÁNYZIK]` jelölés a legfontosabb sor. Enélkül a modell szívesen kitölti a réseket valamivel, ami hihetőnek hangzik.

### A nettó, bruttó, ÁFA kérdése

Ezt a modell gyakran összekeveri, ezért mindig írd le te. Ha alanyi adómentes vagy, nem számolsz fel ÁFÁ-t, és ezt érdemes az ajánlatban is jelezni, különben az ügyfél bruttónak vagy nettónak hiheti az összeget. Hogy nálad melyik eset áll fenn, és pontosan mit kell feltüntetni, azt a könyvelőd tudja megmondani.

### Utolsó lépés: olvastasd el az ügyfél szemével

```prompt
Olvasd el ezt az ajánlatot úgy, mintha te lennél az ügyfél, aki
még sosem újított fel fürdőszobát. Mit fogsz félreérteni, mire
fogsz rákérdezni, és mi fog meglepni a számla kifizetésekor?
```

Erre jellemzően olyan kérdések jönnek elő, mint „a fugázó és a ragasztó anyagnak számít?”, „mi az a vízszigetelés, és miért kell?”, vagy „ha csúszik a kezdés, megmarad az ár?”. Ha ezekre most beírod a választ, később nem telefonon kell elmagyaráznod. Ha az ügyfél egy hét után sem válaszol, az [ajánlat utánkövetése](/promptok/ajanlat-utankovetese/) prompt tolakodás nélküli emlékeztetőt ír.

## 3. Egy negatív értékelés

Egy korábbi ügyfél kétcsillagos értékelést írt: „Szép lett a munka, de két napot csúsztak, és senki nem szólt előre.”

### Az első reflex

> Kedves Ügyfelünk! Sajnáljuk, hogy így érezte. A csúszás oka egy beszállítói késés volt, amiről nem tehettünk. Minden munkánkat a legnagyobb gondossággal végezzük, amit sok elégedett ügyfelünk is igazol.

Ez védekezik, mentegetőzik, és a lényegre, hogy nem szóltak, nem is reagál. Az értékelést a következő ügyfelek fogják olvasni, nem csak az, aki írta.

### Amit érdemes kérni

```prompt
Válaszolj erre a Google-értékelésre: [ÉRTÉKELÉS]
Mi történt valójában: a csempe két napot késett a nagykerből,
és tényleg nem szóltunk időben, ez a mi hibánk.
A válasz legyen rövid, ismerje el a hibát mentegetőzés nélkül,
mondja meg, mit csinálunk másképp, és ne vitatkozzon.
```

> Köszönöm, hogy megírtad. Igazad van: a csempe késett, de ezt nekünk kellett volna előre jeleznünk, és nem tettük meg. Azóta minden munkánál a kezdés előtti napon visszaigazoljuk az időpontot. Örülök, hogy a végeredmény tetszik.

Négy mondat, és a következő olvasó azt látja, hogy itt valaki vállalja a hibáját. A [negatív értékelés megválaszolása](/promptok/negativ-ertekeles-megvalaszolasa/) prompt nehezebb esetekre is felkészít, az elégedett ügyfelektől pedig a [véleménykérés elégedett ügyféltől](/promptok/velemenykeres-elegedett-ugyfeltol/) segít értékelést kérni.

## 4. Hogy minden üzenet ugyanúgy szóljon

Ha többen válaszoltok az ügyfeleknek, vagy te magad egyszer tegezel, egyszer magázol, érdemes egyszer leírni a saját hangnemedet: hogyan köszönsz, tegezel-e, mit soha nem írsz le (például árat felmérés nélkül). Ezt a leírást minden kérés elejére bemásolhatod. Az [ügyfélszolgálati hangnem útmutató](/promptok/ugyfelszolgalati-hangnem-utmutato/) prompt segít összeállítani.

## 5. Ami még belefér egy héten

- **Google-cégprofil:** a [Google-cégprofil leírás és bejegyzések](/promptok/google-cegprofil-leiras-es-bejegyzesek/) prompt friss bejegyzéseket ír, amelyek a helyi keresésben is segítenek.
- **Áremelés bejelentése:** az [áremelés bejelentése ügyfeleknek](/promptok/aremeles-bejelentese-ugyfeleknek/) segít úgy közölni, hogy ne veszíts el vele ügyfelet.
- **Fizetési emlékeztető:** a [fizetési emlékeztető ügyfélnek](/promptok/fizetesi-emlekezteto-ugyfelnek/) udvarias, de egyértelmű.
- **Egész éves terv:** az [éves marketingterv kisvállalkozásnak](/promptok/eves-marketingterv-kisvallalkozasnak/) a szezonodhoz igazítja a teendőket.

## Mire figyelj?

- **Ügyféladat ne kerüljön a csevegőbe.** Nevet, telefonszámot, lakcímet, számlaszámot hagyj ki, elég helyette annyi, hogy „az ügyfél”. Részletek: [Mit ne írj be egy AI-csevegőbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)
- **Árat, határidőt, ígéretet te írj.** Az AI szívesen ígér olyat, amit nem tudsz teljesíteni, vagy kitalál egy kedvezményt. Kérd meg, hogy a hiányzó adatot jelölje, ne töltse ki.
- **Jogi és adózási kérdésben a könyvelőd dönt.** Az AI-tól kérhetsz általános magyarázatot, de az ajánlat formai és adózási részét vele egyeztesd. Ez az útmutató nem jogi vagy pénzügyi tanácsadás.
- **Egy feladattal kezdd.** Válaszd ki azt, ami most a legtöbb idődet viszi el, használd két hétig, és ha bevált, jöhet a következő.
