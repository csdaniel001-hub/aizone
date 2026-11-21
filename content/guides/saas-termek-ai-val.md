---
title: "SaaS-termék AI-jal: visszajelzések, bevezetés, lemorzsolódás"
seo_title: "SaaS AI-jal: visszajelzés, onboarding, churn"
summary: "Ügyfél-visszajelzések rendszerezése, fejlesztési sorrend, új felhasználók bevezetése, lemorzsolódás-elemzés és árazás AI-jal, SaaS-termékcsapatoknak."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 41
toc: true
related: [kerdoiv-szoveges-valaszok, ab-teszt-terve-es-kiertekelese, ertekajanlat-megfogalmazasa, elegedettsegi-kerdoiv]
---
Egy előfizetéses szoftver (SaaS) körül folyamatosan gyűlik az adat és a szöveg: ügyfélszolgálati jegyek, értékelések, lemondási okok, kérdőívválaszok, használati statisztikák. A legtöbb csapatnak nincs ideje mindezt rendszeresen végigolvasni, ezért a döntések gyakran a leghangosabb ügyfél vagy a legutóbbi panasz alapján születnek. Az AI éppen ebben erős: nagy mennyiségű, rendezetlen szövegben összefüggéseket talál, a számokhoz pedig jó kérdéseket tesz fel.

Ez az útmutató termékmenedzsereknek, alapítóknak és a növekedésért felelős csapatoknak szól, akik egy már működő SaaS-terméket fejlesztenek.

## 1. Visszajelzések rendszerezése: ne a leghangosabb ügyfél döntsön

Az ügyfélszolgálati jegyekben, az értékelésekben és az értékesítési jegyzetekben benne van, mit szeretnének az ügyfelek. A gond az, hogy ömlesztve, és mindig a legutóbbi vagy a legnagyobb ügyfél kérése tűnik a legfontosabbnak.

Exportálj egy negyedévnyi szöveges visszajelzést (személyes adatok nélkül), és így add oda:

```prompt
Itt van [SZÁM] felhasználói visszajelzés az elmúlt negyedévből: ügyfélszolgálati jegyek, alkalmazásbolti értékelések, lemondási okok. Mindegyik mellett ott az ügyfél csomagja és havi díja (név nélkül).

[ANYAG]

1. Csoportosítsd őket témák szerint. Egy visszajelzés több témába is tartozhat.
2. Minden témánál add meg, hány visszajelzés tartozik hozzá, ezek az ügyfelek összesen mekkora havi bevételt jelentenek, és idézz két-három jellemző rövid részletet.
3. Válaszd szét a problémát és a kért megoldást. Az ügyfél gyakran megoldást kér („legyen exportálás gomb”), miközben a probléma más („havonta jelentést kell küldenem a főnökömnek”).
4. Jelöld, melyik téma kapcsolódik lemondáshoz.

Ne becsülj, hanem számolj. Ha egy visszajelzés nem sorolható be egyértelműen, tedd az „egyéb” csoportba.
```

A 3. pont a legfontosabb. Ha a kért funkciót építed meg ahelyett, hogy a problémát oldanád meg, gyakran senki sem használja. A kérdőívek szöveges válaszaihoz a [kérdőív szöveges válaszainak elemzése](/promptok/kerdoiv-szoveges-valaszok/) prompt is jó kiindulás.

## 2. Fejlesztési sorrend: pontozás, nem megérzés

Ha megvannak a témák, el kell dönteni, mi legyen előbb. Elterjedt módszer erre a RICE-pontozás, amely négy szempontot néz: elérés (hány ügyfelet érint), hatás (mennyit változtat a helyzetükön), bizonyosság (mennyire biztos a becslésed) és ráfordítás (mennyi munka). A pontszám: elérés × hatás × bizonyosság ÷ ráfordítás.

```prompt
Itt vannak a következő negyedévre javasolt funkciók, mindegyiknél egy rövid leírással és a fejlesztők ráfordítás-becslésével emberhétben: [LISTA].

Az előző elemzés témái és számai alapján:
1. Becsüld meg mindegyiknél az elérést (negyedévente hány aktív ügyfelet érint), a hatást (3 = óriási, 2 = nagy, 1 = közepes, 0,5 = kicsi, 0,25 = minimális) és a bizonyosságot (100%, 80% vagy 50%). Minden becslésnél írd le, mire alapozod.
2. Számold ki a RICE-pontszámot, és rendezd sorba a funkciókat.
3. Jelöld, melyik pontszám áll gyenge lábakon (alacsony bizonyosság), és mit kellene kideríteni, mielőtt elköteleződünk mellette.
```

A pontozás nem hozza meg helyetted a döntést. Arra jó, hogy a vita a feltételezésekről szóljon („tényleg ennyi ügyfelet érint?”), és ne arról, kinek hangosabb a hangja.

## 3. Specifikáció és kisebb kiadások

Ha eldőlt, mi készül, az AI segít megírni a felhasználói történeteket, az elfogadási feltételeket és a határeseteket. Egy jó termékspecifikáció arra is kitér, mit nem tud a funkció, és hogyan méritek a sikerét. A nagy funkciókat érdemes olyan kisebb részekre bontani, amelyek külön is értéket adnak, és külön is kiadhatók. Így hamarabb kiderül, ha valami nem úgy működik, ahogy terveztétek.

## 4. Új felhasználók bevezetése: az első tíz perc

Sok új felhasználó már az első napokban eldönti, marad-e. A bevezetés (onboarding) célja, hogy minél hamarabb eljusson az első valódi eredményig, amiért a terméket választotta.

```prompt
A termékünk: [MIT CSINÁL, KINEK]. Szerintünk az első „aha-élmény” az, amikor a felhasználó [PÉLDÁUL ELKÜLDI AZ ELSŐ SZÁMLÁT].

A bevezetés jelenlegi lépései: [LÉPÉSEK].
Az új regisztrálók ennyi százaléka jut el az egyes lépésekig: [SZÁMOK].

1. Hol morzsolódnak le a legtöbben, és mi lehet ennek az oka?
2. Melyik lépés hagyható el vagy tolható későbbre, mert nem kell az első eredményhez?
3. Javasolj három kísérletet a lemorzsolódás csökkentésére, mindegyikhez feltevéssel és mérőszámmal.
4. Írd meg az első három bevezető e-mailt (az 1., 3. és 7. napra) azoknak, akik még nem jutottak el az első eredményig. Mindegyik egyetlen következő lépésre vezessen.
```

## 5. Lemorzsolódás: miért mennek el?

A lemorzsolódás (churn) a SaaS-termékek egyik legfontosabb mérőszáma. Két forrásból érdemes elemezni: a lemondáskor megadott okokból és a használati adatokból.

**Lemondási okok:** az ügyfelek által megadott ok gyakran csak udvariassági válasz („túl drága”). Kérd meg az AI-t, hogy nézze át a szöveges okokat, és keresse meg, mi lehet mögöttük: túl drága, mert nem használta ki, túl drága, mert a versenytárs olcsóbb, vagy túl drága, mert már nincs szüksége rá.

**Használati adatok:** exportáld a lemondott és a megmaradt ügyfelek első 30 napos használati adatait (belépések száma, használt funkciók, csapattagok száma), és így kérdezz:

```prompt
Feltöltöttem két táblázatot: a lemondott és a megmaradt ügyfelek első 30 napos használati adatait, azonosítók nélkül.

Számolj kóddal:
1. Mely használati jellemzőkben különbözik leginkább a két csoport?
2. Van-e olyan küszöbérték (például legalább három csapattag vagy legalább egy bekötött integráció), amely fölött jóval kevesebben mondanak le?
3. Mekkora mintán alapulnak ezek a különbségek? Jelöld, ha kevés az adat.

Ne állítsd, hogy egy jellemző okozza a megmaradást. Csak azt írd le, hogy együtt jár vele, és javasolj kísérletet, amellyel az ok-okozati kapcsolat ellenőrizhető.
```

Az utolsó bekezdés kulcsfontosságú. Ha a megmaradó ügyfelek több csapattagot hívnak meg, abból még nem következik, hogy a meghívásra ösztönzés megtartja az ügyfeleket. Lehet, hogy egyszerűen a nagyobb cégek maradnak, és ők hívnak meg több embert. Ezt csak kísérlettel lehet szétválasztani.

## 6. Árazás és csomagok

Az árazás a SaaS-termékek egyik leghatásosabb, mégis legritkábban használt eszköze. Az AI nem fogja megmondani a helyes árat, de segít rendszerezetten végiggondolni:

- **Mihez kösd az árat?** Ahhoz, ami az ügyfél által kapott értékkel együtt nő (felhasználók száma, kezelt tételek, tárhely). Az ilyen ár könnyebben elfogadható.
- **Mi kerüljön a drágább csomagba?** Az, amire a nagyobb ügyfeleknek szükségük van, a kisebbeknek nem.
- **Hogyan mutasd be?** Az árazási oldal ne funkciólistát mutasson, hanem azt, kinek melyik csomag való. Ebben az [értékajánlat megfogalmazása](/promptok/ertekajanlat-megfogalmazasa/) prompt segít.

A meglévő ügyfeleknek árat emelni kényes. Ha emelsz, az AI segít megírni a bejelentést: legyen benne időben jelzett határidő, az ügyfél szemszögéből megfogalmazott indoklás, és ha lehet, átmeneti kedvezmény a régi ügyfeleknek.

## 7. Ügyfélszolgálat és súgó

Az ügyfélszolgálati jegyek jelentős része ismétlődő kérdés, amelyre a súgóban nincs válasz, vagy nehéz megtalálni. Havonta egyszer nézd át az AI-val a jegyeket: melyik kérdés jött elő legalább ötször, és van-e róla súgócikk. Ahol nincs, ott a jegyekre adott jó válaszokból az AI megírja a súgócikk vázlatát, egy kolléga pedig ellenőrzi.

Ha AI-alapú ügyfélszolgálati csevegőt vezetsz be, az csak abból tud jól válaszolni, ami a súgóban le van írva. Rossz súgóból rossz csevegő lesz.

## 8. Adatkezelés SaaS-csapatoknak

- **Ügyféladat nem való ingyenes, személyes AI-fiókba.** Céges használathoz céges csomag kell, amelynél a szolgáltató vállalja, hogy nem tanítja a modelljeit az adataitokon.
- **Az ügyfeleitekkel kötött adatfeldolgozási szerződés** előírhatja, milyen alvállalkozó, és így milyen AI-szolgáltató férhet hozzá az adatokhoz. Nézd meg, mielőtt ügyféladatot AI-eszközzel dolgoztok fel.
- **Azonosítók nélkül exportálj.** Az elemzések többségéhez nincs szükség névre, e-mail-címre vagy cégnévre.

Ez nem jogi tanácsadás. Adatkezelési kérdésben kérd ki szakember véleményét.

## Mire figyelj?

- Mielőtt fejlesztésbe kezdesz, válaszd szét a kért megoldást és a mögötte lévő problémát.
- A pontozás vitathatóvá teszi a feltételezéseket, de a döntést nem hozza meg helyetted.
- A bevezetésből tolj későbbre mindent, ami nem kell az első valódi eredményhez.
- Lemorzsolódásnál ne keverd össze az együttjárást az ok-okozattal, és kísérlettel ellenőrizz.
- Ügyféladatot csak céges csomagban és azonosítók nélkül dolgozz fel.
