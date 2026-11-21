---
title: "Customer journey AI-jal: vásárlói út térkép valós adatból"
seo_title: "Customer journey AI-jal: vásárlói út térkép"
summary: "Vásárlói út térkép interjúkból, értékelésekből és analitikából: érintési pontok, súrlódások, mérőszámok és javítási terv AI-jal, lépésről lépésre."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 14
order: 43
toc: true
related: [vasarloi-persona-adatokbol, celcsoport-kutatas-interjukkal, kerdoiv-szoveges-valaszok, elegedettsegi-kerdoiv]
---
A vásárlói út (customer journey) térkép azt mutatja meg, hogyan jut el valaki attól, hogy először találkozik a problémájával, odáig, hogy vásárol, használ, és jó esetben ajánl. A legtöbb ilyen térkép egy workshopon születik, öntapadós cetlikkel, és a csapat feltételezéseit rögzíti, nem a vevők valóságát. Szép lesz, de keveset mond.

Az AI ebben két dologban segít: nagy mennyiségű valós vevői szövegből (interjúk, értékelések, ügyfélszolgálati jegyek) kirajzolja, valójában milyen lépéseken és érzéseken megy át a vevő, és a térképből konkrét, mérhető javítási tervet csinál. Ez az útmutató lépésről lépésre végigvezet egy ilyen térkép elkészítésén.

## 1. Válassz egy vevőcsoportot és egy célt

Egy térkép egy vevőcsoport egy útjáról szóljon. „Minden vásárló minden útja” helyett például: „Kisvállalkozás tulajdonosa, aki először vásárol könyvelőszoftvert”, vagy „Visszatérő vásárló, aki a webshopban újrarendel”.

Ha még nincs adatalapú képed a vevőcsoportjaidról, előbb azt készítsd el. Ebben a [vásárlói persona adatokból](/promptok/vasarloi-persona-adatokbol/) prompt segít, és fontos, hogy valós adatból dolgozz, ne kitalált figurából.

## 2. Gyűjts nyersanyagot

Minél több forrás, annál pontosabb a kép. A tipikus források:

- **Interjúk:** a legértékesebb. Öt-nyolc ügyfélinterjú már sokat elárul. A kérdéseket a [célcsoport-kutatás interjúkkal](/promptok/celcsoport-kutatas-interjukkal/) prompttal készítheted elő.
- **Értékelések:** a saját és a versenytársak termékeiről.
- **Ügyfélszolgálati jegyek és csevegések:** vásárlás előtti kérdések és vásárlás utáni gondok.
- **Értékesítési jegyzetek:** kifogások, döntési szempontok.
- **Kérdőívek szöveges válaszai.**
- **Analitika:** a webes látogatottság tölcsére, a lemorzsolódási pontok, a keresett kifejezések.

Minden szöveges anyagból töröld a személyes adatokat (név, e-mail-cím, telefonszám, cím), mielőtt AI-ba töltöd.

## 3. Rajzold ki a szakaszokat a vevők szavaiból

```prompt
Itt van [SZÁM] interjúátirat, értékelés és ügyfélszolgálati beszélgetés a(z) [VEVŐCSOPORT] vevőcsoporttól, akik a(z) [TERMÉK VAGY SZOLGÁLTATÁS] kapcsán vásároltak vagy érdeklődtek.

[ANYAG]

Rajzold ki a vásárlói útjukat a következő szakaszokban: probléma felismerése, tájékozódás, összehasonlítás, döntés és vásárlás, első használat, rendszeres használat, ajánlás vagy lemorzsolódás.

Minden szakasznál írd le:
1. Mit csinál a vevő (konkrét lépések).
2. Milyen érintési ponton találkozik velünk vagy a versenytársakkal (kereső, értékelés, ismerős, weboldal, ügyfélszolgálat, termék).
3. Mit gondol és mit érez, a saját szavaival idézve, forrásmegjelöléssel (melyik típusú anyagból).
4. Hol akad el, mi frusztrálja.

Csak abból dolgozz, ami az anyagban van. Ha egy szakaszról nincs adat, írd ki: „nincs adat”. Ne töltsd ki feltételezéssel.
```

A „nincs adat” cellák ugyanolyan értékesek, mint a kitöltöttek: megmutatják, hol vakfoltos a tudásod, és hova kell a következő interjúkat célozni.

## 4. Kösd össze a szöveget a számokkal

A szöveges anyag megmutatja, miért akad el valaki, az analitika pedig azt, hányan. Hozz egy-két kulcsszámot minden szakaszhoz:

- **Tájékozódás:** milyen keresésekkel jönnek, melyik oldalra érkeznek.
- **Összehasonlítás:** mennyi időt töltenek az áraknál, a termékoldalakon.
- **Vásárlás:** a kosárból és a pénztárból hányan lépnek ki, és melyik lépésnél.
- **Első használat:** az új vevők hány százaléka jut el az első valódi eredményig.
- **Ajánlás:** elégedettségi pontszám, értékelések száma és átlaga.

```prompt
Itt a vásárlói út térkép, amit az előző lépésben készítettünk, és itt vannak a kapcsolódó számok az analitikából és a CRM-ből: [SZÁMOK SZAKASZONKÉNT].

1. Melyik szakaszban a legnagyobb a veszteség számszerűen?
2. A szöveges anyag alapján mi lehet ott a lemorzsolódás oka?
3. Hol mond ellent a szöveg és a szám egymásnak (például sok panasz, de kicsi lemorzsolódás)? Mi magyarázhatja?
```

## 5. Súrlódási pontok rangsorolása

Minden térképen tucatnyi súrlódás jön elő. Nem lehet mindet egyszerre megoldani. Rangsorold őket hatás és ráfordítás szerint:

```prompt
Sorold fel a térképből az összes azonosított súrlódási pontot. Mindegyikhez becsüld meg:
- hatás: hány vevőt érint, és mennyire akasztja meg őket (a számok és idézetek alapján),
- ráfordítás: kicsi (szövegcsere, beállítás), közepes (oldal átalakítása, új e-mail), nagy (termékfejlesztés),
- bizonyosság: mennyire biztos, hogy ez valódi probléma (hány forrás erősíti meg).

Rendezd egy hatás–ráfordítás mátrixba, és emeld ki a gyors győzelmeket: nagy hatás, kis ráfordítás, magas bizonyosság.
```

## 6. Javítási terv mérőszámokkal

Minden kiválasztott javításhoz kell egy hipotézis és egy mérőszám, különben nem tudod, működött-e:

- **Hipotézis:** „Ha a pénztár első lépésében feltüntetjük a szállítási díjat, kevesebben lépnek ki a második lépésnél, mert a meglepetésszerű költség a leggyakoribb panasz.”
- **Mérőszám:** a pénztár második lépésének kilépési aránya.
- **Kiindulópont:** a jelenlegi érték.
- **Időtáv:** mikor nézed meg újra.

Az AI-val minden gyors győzelemhez megírathatod ezt a négy elemet, és ahol lehet, tervezz A/B tesztet. Az [A/B teszt terve és kiértékelése](/promptok/ab-teszt-terve-es-kiertekelese/) prompt segít eldönteni, elég-e a forgalmad egy értelmezhető teszthez.

## 7. A térkép formája

A térkép akkor hasznos, ha a csapat ránéz. Néhány gyakorlati tanács:

- **Táblázat a munkához, ábra a bemutatáshoz.** A munkaváltozat legyen egy táblázat (szakaszok oszlopokban, szempontok sorokban), amit könnyű frissíteni. A bemutatáshoz ebből készíts egyszerű ábrát.
- **Idézetek a térképen.** Egy-egy valódi vevői mondat többet győz meg, mint bármilyen összefoglaló.
- **Dátum és forrás.** Írd rá, mikor és milyen adatból készült. Egy fél éves térkép már elavult lehet.
- **Gazdája legyen.** Valaki felelős azért, hogy negyedévente frissüljön az új adatokkal.

## 8. Gyakori hibák

- **Kitalált érzelmek.** Az AI hajlamos minden szakaszhoz „frusztrált” vagy „lelkes” címkét ragasztani, akkor is, ha az anyagban nincs rá bizonyíték. Kérj idézetet minden érzelem mellé.
- **Ideális út a valódi helyett.** A térkép azt mutassa, ahogy a vevő ténylegesen halad, nem ahogy szeretnéd. Ha a vevők fele a versenytárs oldaláról jön vissza összehasonlítani, az is legyen rajta.
- **Csak a vásárlásig.** A legtöbb érték a vásárlás utáni szakaszokban van: első használat, megtartás, ajánlás.
- **Térkép teendők nélkül.** Ha a térképből nem lesz rangsorolt javítási lista mérőszámokkal, csak egy szép poszter marad.

## Mire figyelj?

- Egy térkép, egy vevőcsoport, egy út.
- Valós vevői szövegből dolgozz, és tiltsd meg, hogy az AI kitöltse a hézagokat.
- Minden érzelem és súrlódás mellett legyen idézet vagy szám.
- Rangsorolj hatás, ráfordítás és bizonyosság szerint, és kezdd a gyors győzelmekkel.
- Minden javításhoz hipotézis, mérőszám és kiindulópont kell.
- Személyes adatot vegyél ki az anyagból, mielőtt AI-ba töltöd.
