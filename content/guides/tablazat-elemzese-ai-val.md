---
title: "Táblázat elemzése AI-jal: kérdezz az adataidtól Excel-tudás nélkül"
seo_title: "Táblázat és adatok elemzése AI-jal, lépésről lépésre"
summary: "Eladások, költségek, kérdőívek: hogyan tölts fel egy táblázatot az AI-nak, milyen kérdést tegyél fel, és hogyan ellenőrizd, hogy jól számolt-e."
date: "2026-11-19"
updated: "2026-11-19"
minutes: 5
order: 22
related: [tablazat-elso-elemzese, adattisztitasi-terv, kimutatas-pivot-terv]
---
A legtöbb irodában van egy táblázat, amelyből többet lehetne kiolvasni, csak senkinek nincs ideje kimutatást építeni. Az AI-csevegők ma már fel tudnak dolgozni egy feltöltött Excel- vagy CSV-fájlt, ki tudnak számolni összegeket, átlagokat, és diagramot is készítenek.

A buktató ugyanaz, mint mindenhol: a válasz meggyőző akkor is, ha rossz. Az alábbi öt lépés segít, hogy használható és ellenőrizhető eredményt kapj.

## 1. Készítsd elő a táblázatot

Az AI azzal dolgozik, amit kap. Egy munkalap, egy fejlécsor, minden oszlopnak egyértelmű neve legyen (például „Eladás dátuma”, nem „Oszlop1”). Töröld az összevont cellákat, a díszítő sorokat és a részösszegeket. Ha az adatok rendetlenek, az [adattisztítási terv](/promptok/adattisztitasi-terv/) prompt megmondja, mit kell rendbe tenni.

**Előtte töröld vagy cseréld le a személyes adatokat:** nevek, e-mail-címek, telefonszámok helyett elég egy sorszám vagy egy kód.

## 2. Először kérj áttekintést

Ne rögtön a nagy kérdéssel kezdd. Kérd: „Nézd át a táblázatot. Mondd el, milyen oszlopok vannak, hány sor, milyen időszakot fed le, és látsz-e hiányzó vagy furcsa értékeket.” Így kiderül, jól értette-e az adatokat. A [táblázat első elemzése](/promptok/tablazat-elso-elemzese/) prompt ezt a lépést vezeti végig.

## 3. Egy kérdés, egy válasz

A „mit látsz az adatokban?” kérdésre általános közhelyeket kapsz. Kérdezz konkrétan:

- „Melyik három termék hozta a legtöbb bevételt az utolsó negyedévben?”
- „Hogyan változott a havi költség az elmúlt egy évben? Készíts vonaldiagramot.”
- „Melyik ügyfélcsoport vásárol a legritkábban?”

## 4. Kérd el, hogyan számolt

Ez a legfontosabb lépés. Írd hozzá: „Mutasd meg, melyik oszlopokat használtad, és hogyan számoltál. Ha szűrtél, írd le a feltételt.” Így látod, ha például kihagyta a visszárut, vagy rossz időszakot nézett. Egy-két számot ellenőrizz kézzel a saját táblázatodban is.

## 5. Vidd vissza az Excelbe

Ha egy elemzést rendszeresen meg kell csinálni, kérd meg, hogy írja le lépésről lépésre, hogyan építsd fel kimutatásként vagy képlettel. Így legközelebb AI nélkül is megy. A [kimutatás (pivot) terv](/promptok/kimutatas-pivot-terv/) prompt és az [Excel-képlet kérése AI-tól](/utmutatok/excel-keplet-kerese-ai-tol/) útmutató ebben segít.

## Mire figyelj?

- **Nagy fájlnál részletet kaphat.** Ha a táblázat nagyon nagy, a modell néha csak egy részét dolgozza fel. Kérdezd meg, hány sort vett figyelembe.
- **Céges adat csak engedélyezett eszközbe.** Ha a munkahelyeden Copilot vagy más céges AI van, azt használd. Részletek: [Mit ne írj be egy AI-csevegőbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)
- **A korreláció nem ok.** Ha az AI azt írja, hogy két szám együtt mozog, az nem jelenti, hogy az egyik okozza a másikat. Döntés előtt gondold végig, mi állhat még mögötte.
