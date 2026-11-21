---
title: "Haladó kódolás AI-jal: specifikáció, tesztek, kódátnézés, refaktorálás"
seo_title: "Haladó kódolás AI-jal: profi munkafolyamat"
summary: "Kódolóügynökkel dolgozol, de sok a visszadobott módosítás? Így írj feladatleírást, teszteket és szabályfájlt, és így nézd át, amit az AI írt."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 14
order: 36
toc: true
related: [funkcio-specifikacio-kodolas-elott, szabalyfajl-a-kodolo-ai-nak, kodatnezes-pull-request-elott, refaktoralasi-terv]
---
Egy egyszerű függvényt ma bármelyik AI megír. A gond akkor kezdődik, amikor egy régóta fejlesztett kódbázisban kell dolgozni, ahol van kialakult szerkezet, vannak szokások, régi döntések és rejtett mellékhatások. Ilyenkor a kódolóügynök (Claude Code, Codex, Cursor vagy egy hasonló eszköz) hajlamos magabiztosan átírni valamit, amit nem értett meg, és a módosítás, amely elsőre jónak tűnt, elbukik a kódátnézésen.

Ez az útmutató annak szól, aki már használ AI-t kódoláshoz, és azt szeretné, hogy az eredmény elsőre elfogadható legyen. A módszer nem függ az eszköztől: ugyanúgy működik terminálban futó ügynökkel, fejlesztőkörnyezetbe épített asszisztenssel vagy egy egyszerű csevegőablakkal.

## 1. Az alapelv: kis lépések, ellenőrizhető eredmény

A legtöbb rossz AI-módosítás abból születik, hogy túl nagy feladatot kapott az ügynök. A „csináld meg a felhasználókezelést” helyett bontsd a munkát olyan lépésekre, amelyek mindegyike:

- **egyetlen dolgot változtat meg** (egy végpontot, egy komponenst, egy adatbázis-migrációt),
- **ellenőrizhető** (van hozzá teszt, vagy legalább egy parancs, amely megmutatja, hogy működik),
- **visszavonható** (külön commitba kerül, amelyet egy mozdulattal vissza tudsz állítani).

Ökölszabály: ha a változtatásokat nem tudod tíz perc alatt végigolvasni, túl nagy volt a lépés.

## 2. Specifikáció, mielőtt egy sor kód születne

Az ügynök nem lát bele a fejedbe. Amit nem írsz le, azt kitalálja, és ritkán úgy, ahogy te gondoltad. Egy jó feladatleírás öt részből áll:

1. **Cél:** mit kell tudnia a rendszernek a végén, a felhasználó szemszögéből.
2. **Hatókör:** mely fájlokhoz és modulokhoz nyúlhat, és melyekhez nem.
3. **Elfogadási feltételek:** pontokba szedve, ellenőrizhetően.
4. **Korlátok:** például nem kerülhet be új külső csomag, nem változhat a nyilvános API, és egy régi kliensnek is működnie kell.
5. **Nyitott kérdések:** amit te sem tudsz még, és amire az ügynöknek rá kell kérdeznie ahelyett, hogy kitalálná.

Ha még nincs ilyen leírásod, ne kódolással kezdj, hanem írasd meg az ügynökkel a specifikációt:

```prompt
Mielőtt bármit kódolnál, készíts specifikációt ehhez a feladathoz: [FELADAT RÖVIDEN].

Nézd át a kódbázisban az érintett részeket ([MAPPÁK VAGY FÁJLOK]), és írd le:
1. Hogyan működik most az érintett rész, a fontos fájlok és függvények nevével.
2. Pontosan mit kell megváltoztatni, fájlonként.
3. Az elfogadási feltételeket, ellenőrizhető pontokban.
4. A kockázatokat: mi romolhat el, milyen mellékhatás lehet.
5. Azokat a kérdéseket, amelyekben az én döntésem kell. Ezekre ne feltételezéssel válaszolj.

Kódot még ne írj. Várd meg, amíg jóváhagyom a specifikációt.
```

Ez a lépés térül meg a legjobban: a specifikációt öt perc átolvasni, és itt derül ki, ha az ügynök félreértette a feladatot. Egy rossz irányba indult, ötszáz soros módosítást utólag kidobni sokkal drágább. Ha gyakran írsz ilyet, a [funkció specifikációja kódolás előtt](/promptok/funkcio-specifikacio-kodolas-elott/) prompt kidolgozott sablont ad hozzá.

## 3. Szabályfájl: amit minden munkamenetben tudnia kell

A komoly kódolóügynökök mind beolvasnak egy projektszintű utasításfájlt (például `CLAUDE.md`, `AGENTS.md` vagy a fejlesztőkörnyezet saját szabályfájlja). Ide azt írd, amit egy új kollégának az első napon elmondanál:

- **Parancsok:** hogyan kell fordítani, tesztelni és a kódellenőrzőt (lintert) futtatni. Pontos parancsokkal, nem körülírva.
- **Szokások:** elnevezések, mappaszerkezet, hibakezelés, naplózás.
- **Tiltások:** mihez ne nyúljon (generált fájlok, migrációk, éles beállítások), és mit ne használjon (egy elavult könyvtárat, egy kerülendő megoldást).
- **Mikor kész egy feladat:** például minden teszt sikeres, a kódellenőrző nem jelez hibát, és a változás le van írva a commit üzenetében.

Két hiba gyakori. Az egyik a túl hosszú szabályfájl: ha minden apróság benne van, a fontos szabály elvész. A másik az elavult szabályfájl: ha a kód már mást mutat, az ügynök akkor is a fájlnak hisz. Kezeld úgy, mint a kódot: ha kódátnézéskor ugyanazt kétszer kell kijavítanod, abból hiányzó szabály lesz. A [szabályfájl a kódoló AI-nak](/promptok/szabalyfajl-a-kodolo-ai-nak/) prompt segít megírni az első változatot a meglévő kódbázis alapján.

## 4. Tesztek előre, nem utólag

A legmegbízhatóbb, ha az ügynök előbb a tesztet írja meg, és csak utána a kódot. Ennek két oka van. A teszt rögzíti az elvárt működést, így az ügynök nem tudja menet közben átértelmezni a feladatot. A tesztet pedig te is könnyebben ellenőrzöd, mint magát a megvalósítást.

```prompt
Az elfogadott specifikáció alapján először csak a teszteket írd meg, a megvalósítást még ne.

- Fedd le a fő esetet, a határeseteket (üres bemenet, maximális méret, hibás formátum) és a hibás ágakat is.
- Kövesd a projektben már használt tesztkönyvtárat és -szerkezetet ([EGY MEGLÉVŐ TESZTFÁJL ÚTVONALA]).
- Futtasd le őket, és mutasd meg, hogy most még elbuknak, és miért.

A megvalósításba csak akkor kezdj bele, ha átnéztem a teszteket.
```

Figyelj egy gyakori csapdára: ha az ügynök elakad, hajlamos a kód helyett a tesztet „megjavítani”, vagy egy elbukó esetet kihagyni, kikommentezni. Írd bele a szabályfájlba kifejezetten, hogy a meglévő teszteken csak a te engedélyeddel változtathat. Kódátnézéskor pedig mindig nézd meg, változott-e tesztfájl, és miért.

## 5. Hibakeresés: feltevések, nem találgatás

Ha egy hibát csak bemásolsz azzal, hogy „javítsd meg”, az ügynök többnyire az első valószínű okot javítja, gyakran a tünetet, nem a hibát. Kérj inkább módszeres munkát:

```prompt
Ezt a hibát kell kivizsgálni: [HIBAÜZENET VAGY TÜNET].
Így lehet előidézni: [LÉPÉSEK]. Mióta jelentkezik: [HA TUDOD].

Még ne javíts semmit. Ehelyett:
1. Írj legalább három lehetséges okot, valószínűség szerint sorba rendezve.
2. Mindegyikhez írd le, milyen ellenőrzéssel (naplózás, teszt, parancs) zárható ki vagy erősíthető meg.
3. Futtasd le az ellenőrzéseket, és írd le, mit találtál.
4. Csak akkor javíts, ha az ok bizonyítottan megvan, és írj hozzá egy tesztet, amely a javítás előtt elbukott volna.
```

Az utolsó pont a legfontosabb. Az ilyen regressziós teszt jelzi, ha a hiba később visszatér, és azt is igazolja, hogy tényleg a valódi okot javítottátok. Erről bővebben a [módszeres hibakeresés feltevésekkel](/promptok/hibakereses-modszeresen-feltevesekkel/) prompt szól.

## 6. Refaktorálás védőhálóval

Refaktoráláskor a cél az, hogy a program működése ne változzon. Az AI itt különösen kockázatos, mert szívesen „kijavít” közben apróságokat is, amelyek csendben megváltoztatják a működést.

A biztonságos sorrend:

1. **Viselkedésrögzítő tesztek:** mielőtt bármihez nyúlnál, írass teszteket, amelyek a mostani működést rögzítik, a furcsaságaival együtt.
2. **Terv:** kérj lépésenkénti tervet, ahol a tesztek minden lépés után sikeresek maradnak. Erre jó a [refaktorálási terv](/promptok/refaktoralasi-terv/) prompt.
3. **Lépésenkénti végrehajtás:** egy lépés, tesztfuttatás, commit. Ha valami elromlik, csak egy lépést kell visszavonni.
4. **Nincs „mellékes” javítás:** ha az ügynök közben hibát talál, írja fel egy listára, de ne a refaktorálás commitjában javítsa.

## 7. Kódátnézés: ne higgy a magabiztos összefoglalónak

A munka végén az ügynök általában meggyőző összefoglalót ír arról, mit csinált. Ez nem bizonyíték. A változtatásokat mindig te olvasd végig, és ezekre figyelj külön:

- **Csendben törölt vagy kikommentezett kód,** különösen tesztek és hibakezelés.
- **Új külső csomag,** amelyet senki nem kért.
- **Elnyelt kivételek:** egy `try` blokk, amely minden hibát elkap, és semmit nem jelez.
- **Kitalált függvények:** olyan függvény vagy paraméter, amely a használt könyvtár adott verziójában nem is létezik.
- **Titkok:** került-e kulcs, jelszó vagy token a kódba vagy a naplóba.
- **Hatókörön kívüli változás:** olyan fájl, amelyhez a feladat szerint nem kellett volna nyúlni.

Egy új munkamenetben az AI-t is megkérheted, hogy nézze át a változtatásokat, mintha egy kolléga írta volna őket. Az új munkamenet azért fontos, mert ugyanabban a beszélgetésben az AI hajlamos a saját korábbi döntéseit igazolni. A [kódátnézés pull request előtt](/promptok/kodatnezes-pull-request-elott/) prompt kész ellenőrzőlistát ad ehhez.

## 8. Hosszú munkamenetek

Egy hosszú munkamenetben megtelik az ügynök emlékezete (a kontextusablak): régi próbálkozások, elvetett ötletek, hosszú naplók gyűlnek benne. Ilyenkor romlik a minőség, és visszatérnek a már kijavított hibák. Néhány bevált szokás:

- **Egy feladat, egy munkamenet.** Ha új feladatba kezdesz, nyiss új munkamenetet.
- **Írasd le, hol tartotok.** Egy hosszabb munka lezárása előtt kérd meg, hogy írja le egy fájlba, mi van kész, mi a következő lépés, és milyen döntéseket hoztatok. A következő munkamenet ezzel indul.
- **Ne másolj be teljes naplót.** A hibaüzenetből csak a lényeges részt add oda, ne több ezer sort.

## 9. Biztonság: amit soha ne bízz rá vakon

- **Éles környezet:** az ügynök ne kapjon hozzáférést éles adatbázishoz vagy éles kulcsokhoz. Fejlesztői vagy tesztkörnyezetben dolgozzon.
- **Visszafordíthatatlan parancsok:** törlés, `force push`, adatbázis-migráció csak a te jóváhagyásoddal fusson. A legtöbb eszközben ez beállítható.
- **Ismeretlen csomagok:** ha az ügynök egy számodra ismeretlen csomagot telepítene, nézd meg, létezik-e, és megbízható-e. Az AI néha hihetően hangzó, de nem létező csomagnevet talál ki, és támadók regisztrálhatnak ilyen néven kártékony csomagot.
- **Rejtett utasítások:** ha az ügynök külső tartalmat olvas (weboldalt, hibajegyet, letöltött fájlt), abban lehet utasításnak álcázott szöveg. Ne engedd, hogy ellenőrzés nélkül végrehajtson bármit, amit ilyen forrásból olvasott.

## Mire figyelj?

- Bonts kis, ellenőrizhető lépésekre. Ha a változtatásokat nem tudod tíz perc alatt végigolvasni, túl nagy volt a lépés.
- A specifikáció és a tesztek kerüljenek előre, és a specifikációt hagyd jóvá, mielőtt kód születik.
- Hibánál feltevéseket és bizonyítékot kérj, és minden javításhoz regressziós tesztet.
- Kódátnézéskor először a tesztfájlok változását, az új csomagokat és az elnyelt hibákat nézd meg.
- A szabályfájlt folyamatosan frissítsd: amit kétszer kell kijavítanod, abból szabály legyen.
- Éles hozzáférést, titkokat és visszafordíthatatlan parancsokat csak a te jóváhagyásoddal kezeljen.
