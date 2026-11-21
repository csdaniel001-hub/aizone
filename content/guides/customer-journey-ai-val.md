---
title: "Customer journey AI-jal: vásárlói út térkép valós adatokból"
seo_title: "Customer journey AI-jal: vásárlói út térkép"
summary: "Vásárlói út térkép interjúkból, értékelésekből és analitikából: kapcsolódási pontok, elakadások, mérőszámok és javítási terv AI-jal, lépésről lépésre."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 14
order: 43
toc: true
related: [vasarloi-persona-adatokbol, celcsoport-kutatas-interjukkal, kerdoiv-szoveges-valaszok, elegedettsegi-kerdoiv]
---
A vásárlói út térképe (customer journey map) azt mutatja meg, hogyan jut el valaki attól a ponttól, amikor először szembesül a problémájával, odáig, hogy vásárol, használja a terméket, és jó esetben másoknak is ajánlja. A legtöbb ilyen térkép egy csapatmegbeszélésen születik, öntapadós cetlikkel, és a csapat feltételezéseit rögzíti, nem a vevők valóságát. Szépen mutat, de keveset mond.

Az AI két dologban segít. Nagy mennyiségű valós vevői szövegből (interjúkból, értékelésekből, ügyfélszolgálati jegyekből) kirajzolja, valójában milyen lépéseken és érzéseken megy át a vevő, a kész térképből pedig konkrét, mérhető javítási tervet készít. Ez az útmutató lépésről lépésre végigvezet egy ilyen térkép elkészítésén.

## 1. Válassz egy vevőcsoportot és egy utat

Egy térkép egy vevőcsoport egyetlen útjáról szóljon. A „minden vásárló minden útja” helyett például: „kisvállalkozás tulajdonosa, aki először vásárol könyvelőprogramot”, vagy „visszatérő vásárló, aki újra rendel a webshopban”.

Ha még nincs adatokon alapuló képed a vevőcsoportjaidról, előbb azt készítsd el. Ebben a [vásárlói persona valós adatokból](/promptok/vasarloi-persona-adatokbol/) prompt segít. A lényeg, hogy valós adatokból dolgozz, ne kitalált figurából.

## 2. Gyűjts alapanyagot

Minél több forrásból dolgozol, annál pontosabb lesz a kép. A szokásos források:

- **Interjúk:** ezek a legértékesebbek. Öt-nyolc ügyfélinterjú már sokat elárul. A kérdéseket a [célcsoport-kutatás: interjúterv és kérdéssor](/promptok/celcsoport-kutatas-interjukkal/) prompttal készítheted elő.
- **Értékelések:** a saját és a versenytársak termékeiről.
- **Ügyfélszolgálati jegyek és csevegések:** a vásárlás előtti kérdések és a vásárlás utáni gondok.
- **Értékesítési jegyzetek:** kifogások, döntési szempontok.
- **Kérdőívek szöveges válaszai.**
- **Webanalitika:** hol morzsolódnak le a látogatók, milyen kifejezésekre keresnek.

Mielőtt bármelyik szöveges anyagot AI-ba töltöd, töröld belőle a személyes adatokat (nevet, e-mail-címet, telefonszámot, lakcímet).

## 3. Rajzold ki a szakaszokat a vevők szavaiból

```prompt
Itt van [SZÁM] interjúátirat, értékelés és ügyfélszolgálati beszélgetés a(z) [VEVŐCSOPORT] csoporttól, akik a(z) [TERMÉK VAGY SZOLGÁLTATÁS] iránt érdeklődtek vagy megvásárolták.

[ANYAG]

Rajzold ki a vásárlói útjukat ezekben a szakaszokban: a probléma felismerése, tájékozódás, összehasonlítás, döntés és vásárlás, első használat, rendszeres használat, ajánlás vagy lemorzsolódás.

Minden szakasznál írd le:
1. Mit csinál a vevő (konkrét lépések).
2. Hol találkozik velünk vagy a versenytársakkal (kereső, értékelés, ismerős ajánlása, weboldal, ügyfélszolgálat, maga a termék).
3. Mit gondol és mit érez, a saját szavaival idézve, és jelöld, melyik fajta anyagból származik az idézet.
4. Hol akad el, mi bosszantja.

Csak abból dolgozz, ami az anyagban van. Ha egy szakaszról nincs adat, írd be: „nincs adat”. Ne töltsd ki feltételezéssel.
```

A „nincs adat” cellák ugyanolyan értékesek, mint a kitöltöttek: megmutatják, hol hiányos a tudásod, és mire célozd a következő interjúkat.

## 4. Kösd össze a szöveget a számokkal

A szöveges anyagból kiderül, miért akad el valaki, az analitikából pedig az, hogy hányan. Minden szakaszhoz hozz egy-két fontos számot:

- **Tájékozódás:** milyen keresésekkel érkeznek, és melyik oldalra.
- **Összehasonlítás:** mennyi időt töltenek az árakat és a termékeket bemutató oldalakon.
- **Vásárlás:** hányan hagyják el a kosarat és a pénztárt, és melyik lépésnél.
- **Első használat:** az új vevők hány százaléka jut el az első valódi eredményig.
- **Ajánlás:** elégedettségi pontszám, az értékelések száma és átlaga.

```prompt
Itt a vásárlói út térképe, amelyet az előző lépésben készítettünk, és itt vannak hozzá a számok az analitikából és a CRM-ből: [SZÁMOK SZAKASZONKÉNT].

1. Melyik szakaszban veszítjük el számszerűen a legtöbb vevőt?
2. A szöveges anyag alapján mi lehet ott a lemorzsolódás oka?
3. Hol mond ellent egymásnak a szöveg és a szám (például sok a panasz, mégis kevesen morzsolódnak le)? Mi lehet a magyarázat?
```

## 5. Az elakadási pontok rangsorolása

Minden térképen tucatnyi elakadási pont kerül elő, és nem lehet mindet egyszerre megoldani. Rangsorold őket hatás és ráfordítás szerint:

```prompt
Sorold fel a térképről az összes elakadási pontot. Mindegyiknél becsüld meg:
- a hatást: hány vevőt érint, és mennyire akasztja meg őket (a számok és az idézetek alapján),
- a ráfordítást: kicsi (szövegcsere, beállítás), közepes (egy oldal átalakítása, új e-mail), nagy (termékfejlesztés),
- a bizonyosságot: mennyire biztos, hogy valódi problémáról van szó (hány forrás erősíti meg).

Rendezd őket egy hatás–ráfordítás táblázatba, és emeld ki azokat, amelyekkel a leggyorsabban lehet eredményt elérni: nagy hatás, kis ráfordítás, magas bizonyosság.
```

## 6. Javítási terv mérőszámokkal

Minden kiválasztott javításhoz kell egy feltevés és egy mérőszám, különben nem tudod meg, működött-e:

- **Feltevés:** „Ha a pénztár első lépésében már feltüntetjük a szállítási díjat, kevesebben lépnek ki a második lépésnél, mert a váratlan költség a leggyakoribb panasz.”
- **Mérőszám:** a pénztár második lépésénél kilépők aránya.
- **Kiindulási érték:** a jelenlegi arány.
- **Határidő:** mikor nézed meg újra.

Az AI-val minden kiválasztott javításhoz megíratható ez a négy elem, és ahol lehet, tervezz A/B tesztet. Az [A/B teszt terve és kiértékelése](/promptok/ab-teszt-terve-es-kiertekelese/) prompt segít eldönteni, elég-e a forgalmad egy értelmezhető teszthez.

## 7. A térkép formája

A térkép akkor hasznos, ha a csapat tényleg ránéz. Néhány gyakorlati tanács:

- **Táblázat a munkához, ábra a bemutatáshoz.** A munkaváltozat legyen táblázat (a szakaszok oszlopokban, a szempontok sorokban), mert azt könnyű frissíteni. A bemutatáshoz ebből készíts egyszerű ábrát.
- **Idézetek a térképen.** Egy-egy valódi vevői mondat jobban meggyőz, mint bármilyen összefoglaló.
- **Dátum és forrás.** Írd rá, mikor és milyen adatokból készült. Egy fél éves térkép már elavult lehet.
- **Legyen felelőse.** Valaki feleljen azért, hogy negyedévente frissüljön az új adatokkal.

## 8. Gyakori hibák

- **Kitalált érzelmek.** Az AI hajlamos minden szakaszra ráírni, hogy a vevő „frusztrált” vagy „lelkes”, akkor is, ha az anyagban nincs erre bizonyíték. Kérj idézetet minden érzelem mellé.
- **Az ideális út a valódi helyett.** A térkép azt mutassa, ahogyan a vevő ténylegesen halad, ne azt, ahogyan szeretnéd. Ha a vevők fele a versenytárs oldaláról tér vissza összehasonlítani, annak is rajta kell lennie.
- **Csak a vásárlásig tart.** A legtöbb érték a vásárlás utáni szakaszokban rejlik: az első használatban, a megtartásban és az ajánlásban.
- **Térkép teendők nélkül.** Ha a térképből nem lesz rangsorolt javítási lista mérőszámokkal, csak egy szép poszter marad a falon.

## Mire figyelj?

- Egy térkép, egy vevőcsoport, egy út.
- Valós vevői szövegekből dolgozz, és tiltsd meg, hogy az AI kitöltse a hézagokat.
- Minden érzelem és elakadási pont mellett legyen idézet vagy szám.
- Rangsorolj hatás, ráfordítás és bizonyosság szerint, és a leggyorsabban megvalósítható javításokkal kezdd.
- Minden javításhoz feltevés, mérőszám és kiindulási érték kell.
- Mielőtt az anyagot AI-ba töltöd, vedd ki belőle a személyes adatokat.
