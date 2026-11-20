---
title: "WordPress-sablon készítése AI-jal: saját blokktéma kódolás nélkül vagy kóddal"
seo_title: "WordPress-sablon készítése AI-jal, lépésről lépésre"
summary: "Saját WordPress-téma AI segítségével: arculatból theme.json, blokkminták, sablonok, és hogyan próbáld ki biztonságosan, mielőtt az élő oldalra kerül."
date: "2026-11-20"
updated: "2026-11-20"
minutes: 8
order: 33
related: [wordpress-blokktema-tervezese, wordpress-blokkminta-szavakbol, honlap-felepitese-es-menuje, honlap-atnezese-indulas-elott]
---
A WordPress-sablon (a WordPress nyelvén téma) határozza meg, hogyan néz ki a honlapod: színek, betűk, fejléc, lábléc, az oldalak elrendezése. Sokan megvásárolnak egy kész témát, aztán hetekig küzdenek, hogy a saját arculatukra formálják. Ma van egy harmadik út is: saját, egyszerű témát építeni, és ebben az AI sokat segít.

Ez az útmutató a mai WordPress **blokktémáiról** szól. Ezeknél a megjelenés nagy része egyetlen beállítófájlban (theme.json) és HTML-sablonokban van, nem bonyolult PHP-kódban. Ezért az AI-jal jól elkészíthetők.

## Két út: kód nélkül vagy kóddal

- **Kód nélkül:** az Oldalszerkesztőben (Megjelenés, Szerkesztő) kattintgatva állítod be a színeket, betűket és elrendezést, a **Create Block Theme** bővítmény pedig ebből kész témát ment és exportál. Az AI itt tervez és magyaráz: megmondja, mit hova állíts be.
- **Kóddal:** az AI megírja a téma fájljait (theme.json, sablonok, blokkminták), te pedig bemásolod és kipróbálod. Ehhez nem kell programozónak lenned, de a fájlkezelőt vagy egy FTP-programot használnod kell.

Mindkettő ugyanott kezdődik: a tervnél.

## 1. Előbb a terv: arculat és oldalak

Mielőtt bármit kattintanál vagy kódolnál, kérd meg az AI-t, hogy a vállalkozásodból és az arculatodból készítsen tematervet. A [WordPress blokktéma tervezése](/promptok/wordpress-blokktema-tervezese/) prompt színpalettát ad szerepekkel (háttér, szöveg, kiemelés), betűskálát, tartalomszélességet és a szükséges sablonok listáját. Ellenőrzi azt is, hogy a szöveg és a háttér között elég-e a kontraszt az olvasáshoz.

**Példa.** Egy könyvelőiroda sötétkék-sárga logójából öt színből álló paletta lett. A prompt figyelmeztetett, hogy a sárga a világos háttéren szövegszínnek túl halvány, ezért csak ikonokhoz és háttérkiemeléshez használták.

Ha az oldalszerkezet még nincs meg, előbb a [honlap felépítése és menüje](/promptok/honlap-felepitese-es-menuje/) promptot futtasd le.

## 2. A theme.json: a téma lelke

A blokktéma minden fontos beállítása a theme.json fájlban van: a színpaletta, a betűk, a méretek, a térközök és az alapstílusok. A szerkesztő is ebből dolgozik, ezért ha itt rendben vannak a dolgok, a honlap egységes lesz.

- **Kód nélkül:** a terv szerint állítsd be a Stílusokat az Oldalszerkesztőben, a Create Block Theme pedig elmenti őket a theme.json-ba.
- **Kóddal:** kérd az AI-tól a kész theme.json-t, és cseréld le vele a téma meglévő fájlját.

Ha a szerkesztő hibát jelez, másold vissza a hibaüzenetet az AI-nak. A theme.json szerkezete WordPress-verziónként kicsit változhat.

## 3. Sablonok és sablonrészek

A blokktéma sablonjai egyszerű HTML-fájlok blokkjelöléssel: index (minden oldal alapja), page (statikus oldalak), single (blogbejegyzés), és a sablonrészek, például a header és a footer. Kód nélkül ezeket az Oldalszerkesztő Sablonok menüjében szerkeszted. Kóddal az AI megírja őket, te a templates és a parts mappába teszed.

## 4. Blokkminták: újrahasználható szekciók

A blokkminta (pattern) egy kész szekció: árazótábla, ügyfélvélemények, csapatbemutató. Egyszer elkészíted, utána bármelyik oldalon egy kattintással beszúrható. A [WordPress blokkminta szavakból](/promptok/wordpress-blokkminta-szavakbol/) prompt leírásból készít mintát, csak a WordPress beépített blokkjaival, a téma színeivel. Így a minta automatikusan követi a témát, ha később módosítasz rajta.

A mintát kétféleképpen használhatod: beillesztheted egyenesen a szerkesztőbe, vagy fájlként a téma patterns mappájába teheted, ilyenkor a Minták között jelenik meg.

## 5. Próbáld ki biztonságosan

Ez a legfontosabb lépés:

1. **Ne az élő oldalon kísérletezz.** Használj tesztoldalt: sok tárhelyszolgáltató ad egy kattintással „staging” másolatot, de egy helyi WordPress a saját gépeden is megteszi.
2. **Készíts mentést**, mielőtt témát cserélsz.
3. **Nézd meg mobilon is** minden fontos oldalt.
4. **Futtasd le a [honlap átnézése indulás előtt](/promptok/honlap-atnezese-indulas-elott/) promptot**, mielőtt élesíted a témát.

## Mire figyelj?

- Ne tölts le „ingyenes” változatot fizetős témákból nem hivatalos oldalakról. Ezek gyakran kártékony kódot tartalmaznak.
- Ha egy meglévő, megvásárolt témát szeretnél módosítani, gyerektémában dolgozz, különben a következő frissítés felülírja a módosításaidat. A Create Block Theme gyerektémát is tud készíteni.
- Az AI által írt kódot mindig tesztoldalon próbáld ki. Ha valami nem működik, a hibaüzenetet másold vissza neki: így gyorsabban megtalálja a hibát.
- A betűtípusok licencét ellenőrizd, és lehetőleg a saját tárhelyedről töltsd be őket.
