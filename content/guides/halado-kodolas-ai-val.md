---
title: "Haladó kódolás AI-jal: specifikáció, tesztek, review, refaktor"
seo_title: "Haladó kódolás AI-jal: profi munkafolyamat"
summary: "Kódolóügynökkel dolgozol, de sok a visszadobott diff? Így írj feladatleírást, teszteket, szabályfájlt és review-t, hogy a kód tényleg mergelhető legyen."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 14
order: 36
toc: true
related: [funkcio-specifikacio-kodolas-elott, szabalyfajl-a-kodolo-ai-nak, kodatnezes-pull-request-elott, refaktoralasi-terv]
---
Egy egyszerű függvényt ma bármelyik AI megír. A gond akkor kezdődik, amikor egy élő kódbázisban kell dolgozni: van architektúra, vannak konvenciók, régi döntések és rejtett mellékhatások. Ilyenkor a kódolóügynök (Claude Code, Codex, Cursor vagy bármelyik társa) hajlamos magabiztosan átírni valamit, amit nem értett meg, és a diff, ami elsőre jónak tűnt, a review-n elvérzik.

Ez az útmutató annak szól, aki már használ AI-t kódoláshoz, és azt szeretné, hogy a kimenet egyből mergelhető legyen. A módszer eszközfüggetlen: ugyanúgy működik terminálos ügynökkel, szerkesztőbe épített asszisztenssel vagy egy csevegőablakkal.

## 1. Az alapelv: kis lépés, ellenőrizhető eredmény

A legtöbb rossz AI-diff abból születik, hogy túl nagy feladatot kapott az ügynök. „Csináld meg a felhasználókezelést” helyett bontsd olyan lépésekre, amelyek mindegyike:

- **egy dolgot változtat** (egy végpont, egy komponens, egy migráció),
- **ellenőrizhető** (van teszt, vagy legalább egy parancs, ami megmutatja, hogy működik),
- **visszafordítható** (külön commit, amit egy mozdulattal vissza tudsz vonni).

Ökölszabály: ha a diffet nem tudod tíz perc alatt végigolvasni, túl nagy volt a lépés.

## 2. Specifikáció, mielőtt egy sor kód születne

Az ügynök nem lát bele a fejedbe. Amit nem írsz le, azt kitalálja, és ritkán úgy, ahogy te gondoltad. Egy jó feladatleírás öt részből áll:

1. **Cél:** mit kell tudnia a rendszernek a végén, felhasználói szemmel.
2. **Hatókör:** mely fájlokhoz, modulokhoz nyúlhat, és melyekhez nem.
3. **Elfogadási feltételek:** pontokba szedve, ellenőrizhetően.
4. **Korlátok:** nincs új függőség, nem változhat a publikus API, kompatibilisnek kell maradnia egy régi klienssel.
5. **Nyitott kérdések:** amit te sem tudsz még, és amire az ügynöknek rá kell kérdeznie, nem kitalálnia.

Ha még nincs ilyen leírásod, ne az ügynökkel kezdj kódolni, hanem írasd meg vele a specifikációt:

```prompt
Mielőtt bármit kódolnál, készíts specifikációt a következő feladathoz: [FELADAT RÖVIDEN].

Nézd át a kódbázisban az érintett részeket ([MAPPÁK VAGY FÁJLOK]), és írd le:
1. Hogyan működik most az érintett rész, a fontos fájlok és függvények nevével.
2. Pontosan mit kell megváltoztatni, fájlonként.
3. Elfogadási feltételek, ellenőrizhető pontokban.
4. Kockázatok: mi törhet el, milyen mellékhatás lehet.
5. Kérdések, amelyekre a döntésem kell. Ezekre ne feltételezéssel válaszolj.

Kódot még ne írj. Várd meg, amíg jóváhagyom a specifikációt.
```

Ez a lépés a legjobb befektetés: a specifikáció átolvasása öt perc, és itt derül ki, ha az ügynök félreértette a feladatot. Utólag egy rossz irányba elindult, ötszáz soros diffet kidobni sokkal drágább. Ha gyakran írsz ilyet, a [funkció specifikációja kódolás előtt](/promptok/funkcio-specifikacio-kodolas-elott/) prompt egy kidolgozott sablont ad.

## 3. Szabályfájl: amit minden munkamenetben tudnia kell

Minden komoly kódolóügynök olvas egy projektszintű utasításfájlt (például `CLAUDE.md`, `AGENTS.md` vagy a szerkesztő saját szabályfájlja). Ide azt írd, amit egy új kollégának az első napon elmondanál:

- **Parancsok:** hogyan kell buildelni, tesztelni, lintelni. Pontos parancsokkal, nem körülírva.
- **Konvenciók:** elnevezés, mappaszerkezet, hibakezelés, naplózás módja.
- **Tiltások:** mihez ne nyúljon (generált fájlok, migrációk, éles konfiguráció), mit ne használjon (egy elavult könyvtár, egy kerülendő minta).
- **Kész definíciója:** mikor tekinthető késznek egy feladat. Például: minden teszt zöld, a linter hibátlan, a változás le van írva a commit üzenetében.

Két hiba gyakori. Az egyik a túl hosszú szabályfájl: ha minden apróság benne van, a fontos szabály elveszik. A másik az elavult szabályfájl: ha a valóság már mást mond, az ügynök a fájlnak hisz. Kezeld úgy, mint a kódot: ha egy review-n ugyanazt kétszer kell kijavítanod, az egy hiányzó szabály. A [szabályfájl a kódoló AI-nak](/promptok/szabalyfajl-a-kodolo-ai-nak/) prompt segít megírni az első változatot a meglévő kódbázisból.

## 4. Tesztek előre, nem utólag

A legmegbízhatóbb módszer az, ha az ügynök előbb a tesztet írja meg, és csak utána a kódot. Ennek két oka van. Egyrészt a teszt rögzíti az elvárt viselkedést, így az ügynök nem tudja menet közben átértelmezni a feladatot. Másrészt te a tesztet könnyebben ellenőrzöd, mint a megvalósítást.

```prompt
Az elfogadott specifikáció alapján írd meg először a teszteket, megvalósítás nélkül.

- Fedd le a fő esetet, a határeseteket (üres bemenet, maximális méret, hibás formátum) és a hibautakat.
- Kövesd a projektben már használt tesztkönyvtárat és -szerkezetet ([PÉLDA TESZTFÁJL ÚTVONALA]).
- Futtasd le őket, és mutasd meg, hogy most elbuknak, és miért.

A megvalósításhoz csak akkor kezdj, ha átnéztem a teszteket.
```

Figyelj egy ismert csapdára: ha az ügynök elakad, hajlamos a tesztet „javítani” a kód helyett, vagy kihagyni, kikommentezni egy bukó esetet. A szabályfájlba írd bele kifejezetten: a meglévő teszteken csak az én engedélyemmel változtathatsz. Review-n pedig mindig nézd meg, változott-e tesztfájl, és miért.

## 5. Hibakeresés: hipotézisek, nem találgatás

Ha egy hibát csak bemásolsz azzal, hogy „javítsd meg”, az ügynök többnyire az első valószínű okot javítja, gyakran a tünetet, nem a hibát. Kérj tőle inkább módszeres munkát:

```prompt
Ezt a hibát kell kivizsgálni: [HIBAÜZENET VAGY TÜNET].
Reprodukálás lépései: [LÉPÉSEK]. Mióta jelentkezik: [HA TUDOD].

Ne javíts még semmit. Ehelyett:
1. Írj legalább három lehetséges okot, valószínűség szerint sorba rendezve.
2. Mindegyikhez írd meg, milyen ellenőrzéssel (naplózás, teszt, parancs) zárható ki vagy erősíthető meg.
3. Futtasd le az ellenőrzéseket, és írd le, mit találtál.
4. Csak akkor javíts, ha az ok bizonyítottan megvan, és írj hozzá egy tesztet, amely a javítás előtt elbukott volna.
```

Az utolsó pont a lényeg: a regressziós teszt garantálja, hogy a hiba nem tér vissza, és bizonyítja, hogy tényleg a valódi okot javítottátok. Erről bővebben a [módszeres hibakeresés feltevésekkel](/promptok/hibakereses-modszeresen-feltevesekkel/) prompt szól.

## 6. Refaktorálás védőhálóval

Refaktornál a cél az, hogy a viselkedés ne változzon. Az AI itt különösen veszélyes, mert szívesen „javít” közben apróságokat is, amelyek csendben megváltoztatják a működést.

A biztonságos sorrend:

1. **Jellemző tesztek (characterization tests):** mielőtt bármihez nyúlnál, írass teszteket, amelyek a mostani viselkedést rögzítik, a furcsaságokkal együtt.
2. **Terv:** kérj lépésenkénti tervet, ahol minden lépés után a tesztek zöldek maradnak. Erre jó a [refaktorálási terv](/promptok/refaktoralasi-terv/) prompt.
3. **Lépésenkénti végrehajtás:** egy lépés, tesztfuttatás, commit. Ha valami elromlik, csak egy lépést kell visszavonni.
4. **Tilos a „mellékes” javítás:** ha az ügynök hibát talál közben, írja fel egy listára, de ne javítsa a refaktor commitjában.

## 7. Review: ne higgy a magabiztos összefoglalónak

Az ügynök a munka végén általában meggyőző összefoglalót ír arról, mit csinált. Ez nem bizonyíték. A diffet mindig te olvasd el, és ezekre figyelj külön:

- **Csendben törölt vagy kikommentezett kód,** különösen tesztek és hibakezelés.
- **Új függőség,** amit senki nem kért.
- **Elnyelt kivételek:** egy `try` blokk, ami mindent elkap, és semmit nem jelez.
- **Kitalált API-k:** olyan függvény vagy paraméter, ami a használt könyvtár verziójában nem is létezik.
- **Titkok:** kulcs, jelszó, token bekerült-e kódba vagy naplóba.
- **Hatókörön kívüli változás:** olyan fájl, amihez a feladat szerint nem kellett volna nyúlni.

Egy második, friss munkamenetben az AI-t is megkérheted, hogy nézze át a diffet, mintha egy másik fejlesztő írta volna. A friss kontextus fontos: ugyanaz a munkamenet hajlamos a saját döntéseit igazolni. A [kódátnézés pull request előtt](/promptok/kodatnezes-pull-request-elott/) prompt egy kész ellenőrzőlistát ad ehhez.

## 8. Kontextuskezelés hosszú munkánál

Hosszú munkamenetben az ügynök kontextusa megtelik: régi próbálkozások, elvetett ötletek, hosszú naplók. Ilyenkor romlik a minőség, és visszatérnek a már kijavított hibák. Néhány bevált szokás:

- **Egy feladat, egy munkamenet.** Ha új feladatba kezdesz, kezdj új munkamenetet.
- **Írasd le az állapotot.** Mielőtt lezársz egy hosszabb munkát, kérd meg, hogy írja le egy fájlba, hol tart, mi van kész, mi a következő lépés, és milyen döntéseket hoztatok. A következő munkamenet ezzel indul.
- **Ne másolj be teljes naplót.** A hibaüzenetből a releváns részt add oda, ne több ezer sort.

## 9. Biztonság: amit soha ne bízz rá vakon

- **Éles környezet:** az ügynök ne kapjon hozzáférést éles adatbázishoz vagy éles kulcsokhoz. Fejlesztői vagy tesztkörnyezetben dolgozzon.
- **Rombolni képes parancsok:** törlés, `force push`, adatbázis-migráció futtatása csak a te jóváhagyásoddal történjen. A legtöbb eszközben ez beállítható.
- **Ismeretlen csomagok:** ha az ügynök egy számodra ismeretlen csomagot telepítene, nézd meg, létezik-e és megbízható-e. Az AI néha hihető, de nem létező csomagneveket talál ki, és ezekre támadók is regisztrálhatnak csomagot.
- **Kódba vagy dokumentumba rejtett utasítás:** ha az ügynök külső tartalmat olvas (weboldalt, issue-t, letöltött fájlt), abban lehet olyan szöveg, ami utasításnak álcázza magát. Ne engedd, hogy ellenőrzés nélkül végrehajtson bármit, amit ilyen forrásból „tanult”.

## Mire figyelj?

- Bonts kis, ellenőrizhető lépésekre. Ha a diffet nem tudod tíz perc alatt végigolvasni, túl nagy volt a lépés.
- Specifikáció és tesztek előre, és a specifikációt fogadd el, mielőtt kód születik.
- Hibánál hipotéziseket és bizonyítékot kérj, és minden javításhoz regressziós tesztet.
- Review-n a tesztfájlok változását, az új függőségeket és az elnyelt hibákat nézd meg először.
- A szabályfájl élő dokumentum: amit kétszer kell kijavítanod, az egy hiányzó szabály.
- Éles hozzáférés, titkok és rombolni képes parancsok csak a te jóváhagyásoddal.
