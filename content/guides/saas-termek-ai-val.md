---
title: "SaaS-termék AI-jal: felhasználói visszajelzés, onboarding, lemorzsolódás"
seo_title: "SaaS AI-jal: visszajelzés, onboarding, churn"
summary: "Ügyfélvisszajelzések rendszerezése, funkcióprioritás, onboarding, lemorzsolódás-elemzés és árazási kísérletek AI-jal, SaaS-termékcsapatoknak."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 41
toc: true
related: [kerdoiv-szoveges-valaszok, uj-funkcio-kis-lepesben, ertekajanlat-megfogalmazasa, elegedettsegi-kerdoiv]
---
Egy SaaS-termék körül folyamatosan termelődik az adat és a szöveg: támogatási jegyek, értékelések, lemondási okok, kérdőívválaszok, használati statisztikák. A legtöbb csapatnak nincs ideje mindezt rendszeresen végigolvasni, ezért a döntések gyakran a leghangosabb ügyfél vagy a legutóbbi panasz alapján születnek. Az AI ebben a legerősebb: nagy mennyiségű, rendezetlen szövegből mintázatot csinál, és a számokból kérdéseket.

Ez az útmutató termékmenedzsereknek, alapítóknak és növekedési csapatoknak szól, akik egy már működő SaaS-terméket fejlesztenek.

## 1. Visszajelzések rendszerezése: a leghangosabb hang csapdája

A támogatási jegyekben, értékelésekben és értékesítési jegyzetekben benne van, mit akarnak az ügyfelek. A gond az, hogy ömlesztve van, és a legutóbbi vagy a legnagyobb ügyfél kérése tűnik a legfontosabbnak.

Exportálj egy negyedévnyi szöveges visszajelzést (személyes adatok nélkül), és add oda így:

```prompt
Itt van [SZÁM] felhasználói visszajelzés az elmúlt negyedévből: támogatási jegyek, alkalmazásbolti értékelések, lemondási okok. Mindegyik mellett ott az ügyfél csomagja és a havi díja (név nélkül).

[ANYAG]

1. Csoportosítsd témák szerint. Egy visszajelzés több témába is tartozhat.
2. Minden témánál add meg: hány visszajelzés, ezek mekkora havi bevételt képviselő ügyfelektől jöttek, és két-három jellemző rövid idézet.
3. Válaszd szét a problémát és a kért megoldást. Az ügyfél gyakran megoldást kér („legyen exportgomb”), de a probléma mögötte más lehet („a főnökömnek havi jelentést kell küldenem”).
4. Jelöld, melyik téma kapcsolódik lemondáshoz.

Ne becsülj, számolj. Ha egy visszajelzés nem sorolható be egyértelműen, tedd egy „egyéb” csoportba.
```

A 3. pont a lényeg. Ha a kért funkciót építed meg, és nem a problémát oldod meg, gyakran senki nem használja. A szöveges kérdőívválaszok feldolgozásához a [kérdőív szöveges válaszai](/promptok/kerdoiv-szoveges-valaszok/) prompt is jó kiindulás.

## 2. Funkcióprioritás: pontozás, nem megérzés

Ha megvannak a témák, prioritást kell felállítani. Egy elterjedt módszer a RICE-pontozás: elérés (hány ügyfelet érint), hatás (mennyire változtat a helyzetükön), bizonyosság (mennyire biztos a becslésed), ráfordítás (mennyi munka). A pontszám: elérés × hatás × bizonyosság ÷ ráfordítás.

```prompt
Itt a következő negyedév jelölt funkciói, mindegyiknél egy rövid leírás és a fejlesztők ráfordítás-becslése emberhétben: [LISTA].

Az előző elemzés témái és számai alapján:
1. Becsüld meg mindegyikre az elérést (hány aktív ügyfelet érint negyedévente), a hatást (3 = jelentős, 2 = közepes, 1 = kicsi, 0,5 = minimális) és a bizonyosságot (100%, 80%, 50%). Minden becslésnél írd le, mire alapozod.
2. Számold ki a RICE-pontszámot, és rendezd sorba.
3. Jelöld, melyik pontszám áll gyenge lábakon (alacsony bizonyosság), és mit kellene kideríteni, mielőtt elköteleződünk.
```

A pontozás nem dönt helyetted. Arra jó, hogy a vita a feltételezésekről szóljon („tényleg ennyi ügyfelet érint?”), ne arról, kinek hangosabb a hangja.

## 3. Specifikáció és kis lépések

Ha eldőlt, mit építtek, az AI segít a felhasználói történeteket, az elfogadási feltételeket és a határeseteket megírni. Egy jó termékspecifikáció arra is kitér, mit nem csinál a funkció, és hogyan méritek a sikerét. A nagy funkciókat érdemes olyan kis lépésekre bontani, amelyek külön is értéket adnak, és külön is kiadhatók. Ebben az [új funkció kis lépésben](/promptok/uj-funkcio-kis-lepesben/) prompt segít.

## 4. Onboarding: az első tíz perc

A SaaS-termékek ügyfeleinek jelentős része az első napokban dönti el, marad-e. Az onboarding célja, hogy az új felhasználó minél hamarabb eljusson az első valódi eredményig, amiért a terméket választotta.

```prompt
A termékünk: [MIT CSINÁL, KINEK]. Az első „aha-élmény” szerintünk az, amikor a felhasználó [PÉLDÁUL ELKÜLDI AZ ELSŐ SZÁMLÁT].

Itt vannak a jelenlegi onboarding lépései: [LÉPÉSEK].
Itt az aktiválási adat: az új regisztrálók hány százaléka jut el az egyes lépésekig: [SZÁMOK].

1. Hol a legnagyobb a lemorzsolódás, és mi lehet az oka?
2. Melyik lépés hagyható el, vagy tolható későbbre, mert nem kell az első eredményhez?
3. Javasolj három kísérletet a lemorzsolódás csökkentésére, mindegyikhez hipotézissel és mérőszámmal.
4. Írd meg az első három onboarding e-mailt (1., 3. és 7. nap) annak, aki még nem jutott el az első eredményig. Mindegyik egyetlen következő lépésre vezessen.
```

## 5. Lemorzsolódás: miért mennek el?

A lemorzsolódás (churn) a SaaS-termékek legfontosabb mérőszáma. Két forrásból érdemes elemezni: a lemondáskor megadott okokból és a használati adatokból.

**Lemondási okok:** az ügyfelek által megadott ok gyakran udvariassági válasz („túl drága”). Kérd az AI-t, hogy a szabad szöveges okokat nézze át, és keresse meg, mi lehet mögöttük: túl drága, mert nem használta ki, túl drága, mert a versenytárs olcsóbb, vagy túl drága, mert megszűnt az igénye.

**Használati adatok:** exportáld a lemondott és a megmaradt ügyfelek használati adatait (belépések száma, használt funkciók, csapattagok száma) az első 30 napra, és kérd így:

```prompt
Feltöltöttem két táblázatot: a lemondott és a megmaradt ügyfelek első 30 napos használati adatait, azonosító nélkül.

Számolj kóddal:
1. Mely használati jellemzőkben különbözik leginkább a két csoport?
2. Van-e olyan küszöb (például legalább három csapattag vagy legalább egy integráció), amely fölött jóval kisebb a lemondás aránya?
3. Mekkora mintán alapulnak ezek a különbségek? Jelöld, ha kevés az adat.

Ne állítsd, hogy egy jellemző okozza a megmaradást. Csak azt írd le, hogy együtt jár vele, és javasolj kísérletet, amellyel az ok-okozat ellenőrizhető.
```

Az utolsó bekezdés kulcsfontosságú. Ha a megmaradó ügyfelek több csapattagot hívnak meg, az nem feltétlenül jelenti azt, hogy a meghívásra ösztönzés megtartja az ügyfelet. Lehet, hogy egyszerűen a nagyobb cégek maradnak, és ők hívnak meg több embert. Ezt csak kísérlettel lehet szétválasztani.

## 6. Árazás és csomagok

Az árazás a SaaS-termékek egyik legerősebb, mégis legritkábban mozgatott karja. Az AI itt nem fogja megmondani a jó árat, de segít strukturáltan gondolkodni:

- **Értékmérő:** mi az, ami arányosan nő az ügyfél által kapott értékkel (felhasználók száma, kezelt tételek, tárhely)? Az ehhez kötött ár könnyebben elfogadható.
- **Csomaghatárok:** melyik funkció kerüljön a drágább csomagba? Az, amire a nagyobb ügyfeleknek van szükségük, és a kisebbeknek nem.
- **Ár-érték kommunikáció:** az árlap ne funkciólistát mutasson, hanem azt, kinek melyik csomag való. Ebben az [értékajánlat megfogalmazása](/promptok/ertekajanlat-megfogalmazasa/) prompt segít.

Árat változtatni a meglévő ügyfeleknek kényes. Ha emelsz, az AI segíthet megírni a bejelentést: legyen benne előre jelzett határidő, az indoklás az ügyfél szemszögéből, és ha lehet, átmeneti kedvezmény a hűséges ügyfeleknek.

## 7. Támogatás és súgó

A támogatási jegyek jelentős része ismétlődő kérdés, ami a súgóból hiányzik vagy nehezen található. Havonta egyszer nézd meg az AI-val a jegyeket: melyik kérdés jön elő legalább ötször, és van-e rá súgócikk. Ahol nincs, ott a jegyekben adott jó válaszokból az AI megírja a súgócikk vázlatát, amit egy kolléga ellenőriz.

Ha AI-alapú ügyfélszolgálati chatet vezetsz be, az csak abból tud jól válaszolni, ami a súgóban le van írva. A rossz súgóból rossz chatbot lesz.

## 8. Adatkezelés SaaS-csapatoknak

- **Ügyféladat nem promptba való** ingyenes, személyes AI-fiókban. Céges használathoz céges csomag kell, amelynél a szolgáltató vállalja, hogy nem tanít az adataitokon.
- **Az ügyfeleitek adatfeldolgozási szerződése** előírhatja, milyen alvállalkozó (és így milyen AI-szolgáltató) férhet hozzá az adatokhoz. Nézd meg, mielőtt ügyféladatot AI-eszközzel dolgoztok fel.
- **Exportálj azonosító nélkül.** Az elemzések többségéhez nincs szükség névre, e-mail-címre vagy cégnévre.

Ez nem jogi tanácsadás. Adatkezelési kérdésben kérd ki szakember véleményét.

## Mire figyelj?

- Válaszd szét a kért megoldást és a mögötte lévő problémát, mielőtt fejlesztésbe kezdesz.
- A pontozás a feltételezéseket teszi vitathatóvá, a döntést nem hozza meg helyetted.
- Az onboardingban mindent tolj későbbre, ami nem kell az első valódi eredményhez.
- Lemorzsolódásnál ne keverd össze az együttjárást az okozással, kísérlettel ellenőrizz.
- Ügyféladatot csak céges csomagban és azonosító nélkül dolgozz fel.
