---
title: "Dashboard építése AI-jal: a kérdéstől a kész kimutatásig"
seo_title: "Dashboard készítése AI-jal, lépésről lépésre"
summary: "Excel, Power BI vagy Looker Studio: így segít az AI megtervezni, kiszámolni és ellenőrizni egy dashboardot, amelyet tényleg megnéznek, és nem csak szép."
date: "2026-11-20"
updated: "2026-11-20"
minutes: 7
order: 28
related: [dashboard-megtervezese, dax-mertek-power-bi, kpi-rendszer-tervezese]
---
A legtöbb céges dashboard sorsa ugyanaz: valaki napokig építi, az első héten mindenki megnézi, aztán senki. Ritkán az eszköz a hibás. Általában azért marad magára, mert nem derült ki előre, milyen döntéshez kell, és ezért mindent megmutat, amit az adatból ki lehet hozni.

Az AI ebben két helyen segít igazán: a tervezésnél, amikor még olcsó változtatni, és a számításoknál, ahol egy képlet vagy DAX-mérték megírása órákig tarthat. Az építés kattintásait továbbra is neked kell elvégezned, de sokkal rövidebb úton.

## 1. Kezdd a döntéssel, ne az adattal

Mielőtt megnyitod az Excelt vagy a Power BI-t, válaszolj három kérdésre:

- **Ki nézi?** Az ügyvezető öt percet szán rá hétfőn, az elemző egész nap benne él. A kettőnek más dashboard kell.
- **Milyen döntést hoz vele?** Például: melyik kategóriára költsön több hirdetést, vagy kell-e új ember az ügyfélszolgálatra.
- **Mihez hasonlítja a számot?** Az előző időszakhoz, a tervhez vagy egy célértékhez? Összehasonlítás nélkül egy szám semmit nem mond.

Ha ezekre nincs válaszod, kérdezd meg attól, akinek a dashboard készül. Ez a beszélgetés többet ér, mint bármelyik prompt.

## 2. Terveztesd meg az AI-jal

A [dashboard megtervezése](/promptok/dashboard-megtervezese/) prompt a fenti válaszokból és az elérhető adatok leírásából tervet készít:

- legfeljebb hat fő mutató, pontos képlettel;
- elrendezés szöveges vázlatként;
- a szűrők;
- és egy lista arról, mit hagyj ki.

**Példa.** Egy webshop ügyvezetője azt kérte, hogy a 14 diagramos oldalból kiderüljön, nyereséges-e egy kategória. A terv négy fő számra és három elemre szűkítette a dashboardot. A legfontosabb új mutató a hirdetési megtérülés lett kategóriánként, egy vízszintes oszlopdiagramon, amelyen a határérték vonalként látszik.

Az adatokat elég leírni, nem kell feltölteni őket: táblanevek, oszlopnevek, milyen gyakran frissülnek. Valódi ügyfélnevet vagy e-mail-címet ne másolj be.

## 3. Építsd fel a vázat, adat nélkül is

Rakd össze a dashboard üres szerkezetét a terv szerint. Ha elakadsz egy kattintásnál, kérdezd meg konkrétan: „Looker Studióban hogyan teszek egy vízszintes oszlopdiagramra határérték-vonalat?” A rövid, egyetlen lépésre vonatkozó kérdésekre jobb választ kapsz, mint a „csinálj nekem dashboardot” típusúakra.

## 4. A számításokat kérd magyarázattal

**Excelben** kérd a képletet magyar függvénynevekkel és pontosvesszővel. Az [Excel-képlet kérése AI-tól](/utmutatok/excel-keplet-kerese-ai-tol/) útmutató részletesen leírja, hogyan.

**Power BI-ban** a [DAX-mérték szavakból](/promptok/dax-mertek-power-bi/) prompt segít. Leírod, mit szeretnél számolni, és megkapod a mértéket, a magyarázatát és egy tesztelési módot. A DAX-nál a legtöbb hiba abból jön, hogy a mérték mást számol egy sorban, mint az összesítő sorban, ezért mindig kérd ki ezt a viselkedést is.

## 5. Ellenőrizz, mielőtt bárkinek megmutatod

Ez a lépés választja el a használható dashboardot a kínosan félrevezetőtől:

1. **Egyezzen a fő szám a forrásrendszerrel.** Ha a dashboard 12,4 millió forint bevételt mutat, a számlázó vagy a webshop saját riportja is ennyit mutasson ugyanarra az időszakra.
2. **Számolj utána két-három értéket kézzel.** Egy kategória, egy hónap, egy szűrő.
3. **Próbáld ki a szűrőket.** Szeletelő vagy dátumszűrő mellett is ésszerű marad a szám?
4. **Mutasd meg egy kollégának szó nélkül.** Ha öt másodperc alatt nem tudja megmondani, mit lát, egyszerűsíts.

## Mire figyelj?

- Az AI magabiztosan ír hibás képletet is. Minden számot ellenőrizz a forrásban, mielőtt döntés születik belőle.
- Bizalmas üzleti adatot csak olyan AI-eszközbe írj, amelyet a munkahelyed engedélyez. Tervezéshez elég az adatok szerkezetét leírni.
- A kevesebb több: ha egy diagramról nem tudod megmondani, melyik döntéshez kell, vedd le.
