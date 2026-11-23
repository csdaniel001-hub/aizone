---
title: "Mit ne írj be egy AI-chatbe? Adatvédelem a gyakorlatban"
seo_title: "Mit ne írj be az AI-ba? Adatvédelmi útmutató"
summary: "Jelszó, ügyféladat, lelet, szerződés: mi az, amit jobb kihagyni az AI-nak írt kérésből, és hogyan kérhetsz segítséget érzékeny adatok nélkül?"
date: "2026-11-15"
updated: "2026-11-23"
minutes: 5
order: 6
related: [hivatalos-level-kozertheten, sajat-szoveg-javitasa, havi-koltsegvetes-atnezese]
---
Az AI-chatbe beírt szöveg nem marad a gépeden: a szolgáltató szerverére kerül, ott feldolgozzák, és a beállításoktól függően tárolhatják vagy a modellek fejlesztéséhez is felhasználhatják. Ez nem ok a pánikra, de arra igen, hogy tudatosan dönts arról, mit írsz be.

Jó ökölszabály: **csak azt írd be, amit egy külső tanácsadónak is elküldenél e-mailben.**

## Amit soha ne írj be

- **Jelszavak, PIN-kódok, bankkártyaadatok, belépési kódok.** Semmilyen feladathoz nincs rájuk szükség.
- **Személyi azonosítók:** személyi igazolvány száma, adóazonosító jel, TAJ-szám, útlevélszám.
- **Mások személyes adatai** az ő tudtuk nélkül: ügyfelek neve és elérhetősége, munkatársak értékelése, betegek adatai.
- **Üzleti titok:** nem publikus pénzügyi adatok, forráskód, szerződések, amelyekre titoktartás vonatkozik.

## Amit csak megfontolva

- **Egészségügyi adatok.** Egy lelet értelmezéséhez nincs szükség a nevedre és a születési dátumodra. Takard ki, mielőtt feltöltöd.
- **Pénzügyi helyzet.** A költségvetésedhez elég az összegek nagyságrendje, a számlaszám és a bank neve nem kell.
- **Céges dokumentumok.** Nézd meg, mit enged a munkahelyed. Sok cégnek van szabályzata arról, melyik eszköz használható és mire.
- **Gyerekekről szóló adatok és fotók.** A keresztnév és az életkor elég egy meséhez, a teljes név,, iskola, lakhely ne kerüljön be.

## Hogyan kérj segítséget érzékeny adatok nélkül?

A legtöbb feladathoz nem a konkrét adat kell, hanem a helyzet szerkezete. Három egyszerű technika:

**Helyettesítés.** A neveket cseréld szerepre: „Kovács Anna” helyett „az ügyfél marketingvezetője”. A végén visszaírod a valódi nevet.

**Kitakarás.** Dokumentumból töröld vagy cseréld ki az azonosítókat, mielőtt beilleszted: `[NÉV]`, `[ÜGYFÉLSZÁM]`, `[CÍM]`.

**Általánosítás.** Pontos összeg helyett nagyságrend, konkrét cégnév helyett „egy 40 fős logisztikai cég”. A válasz minősége ettől alig romlik.

### Egy példa: panaszlevél kitakarva

Ezt szeretnéd megválaszolni:

> „Tisztelt Uraim! Nagy Gábor vagyok, ügyfélszámom 4471-2209. A március 3-án a Rákóczi út 12. alá kiszállított hűtő sérülten érkezett, a futár, Tóth Ádám nem várta meg, hogy megnézzem. Kérem a cseréjét. Tel.: +36 30 123 4567”

Így másold be:

> „[ÜGYFÉL] vagyok, ügyfélszámom [ÜGYFÉLSZÁM]. A [DÁTUM]-án a [CÍM] alá kiszállított hűtő sérülten érkezett, a futár nem várta meg, hogy megnézzem. Kérem a cseréjét.”

És kérd így:

> „Írj udvarias válaszlevelet erre a panaszra egy háztartásigép-webshop nevében. Kérjünk elnézést, kérjünk fotót a sérülésről, és ajánljuk fel a cserét a fotó beérkezése után 5 munkanapon belül. A szögletes zárójeles helyeket hagyd meg, azokat én töltöm ki.”

A válasz ugyanolyan jó lesz, mintha a valódi adatokat írtad volna be, és a futár neve, a telefonszám meg a lakcím nem került a chatbe.

## Nézd meg a beállításokat

A nagy szolgáltatóknál többnyire te döntheted el néhány dologról:

- felhasználhatják-e a beszélgetéseidet a modellek fejlesztéséhez;
- megőrzik-e az előzményeket;
- emlékezzen-e a chat rád a beszélgetések között.

Ezek a lehetőségek szolgáltatónként és előfizetésenként eltérnek, és időről időre változnak, ezért érdemes a saját fiókod adatvédelmi beállításaiban megnézni, mi az alapértelmezés. Az üzleti előfizetések jellemzően szigorúbb adatkezelést ígérnek, mint az ingyenes változatok, ezt a szerződésben vagy a szolgáltató leírásában ellenőrizd.

## Ha céges adatokkal dolgozol

A személyes adatok kezelésére az európai adatvédelmi szabályok vonatkoznak, és ezek alól az AI használata nem kivétel. Ha ügyfelek vagy munkatársak adatait dolgoznád fel AI-eszközzel, előbb kérdezd meg a cég adatvédelmi felelősét vagy jogászát. Ez az útmutató gyakorlati tanácsokat ad, nem jogi állásfoglalást.

## Ha már beírtad

Előfordul. Ilyenkor:

1. Töröld a beszélgetést, ha a szolgáltató engedi.
2. Jelszó vagy kód esetén azonnal változtasd meg.
3. Céges vagy ügyféladat esetén szólj annak, aki a cégnél ezért felel. Jobb, ha tőled tudja meg.

A könyvtár promptjainál a buktatók között jelezzük, ha egy feladatnál különösen könnyű érzékeny adatot beírni.
