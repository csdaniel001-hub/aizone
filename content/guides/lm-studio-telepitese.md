---
title: "LM Studio telepítése lépésről lépésre: az első helyi AI-modell"
seo_title: "LM Studio telepítése és használata lépésről lépésre"
summary: "Grafikus program, parancssor nélkül: így telepítsd az LM Studiót Windowsra vagy Macre, tölts le egy modellt, és teszteld, mennyire bírja a magyart."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 10
order: 54
related: [hosszu-dokumentum-osszefoglalasa, szerzodes-ertelmezese-kozerthetoen, email-lanc-osszefoglalasa]
---
Az LM Studio a legegyszerűbb módja annak, hogy AI-modellt futtass a saját gépeden. Grafikus program, olyan, mint egy AI-chat: van benne modellkereső, letöltés egy kattintással, és egy chatablak. Parancssort nem kell használnod. Ingyenes, és Windowson, Macen és Linuxon is fut.

Ebben az útmutatóban végigmegyünk a telepítésen, letöltünk egy modellt, és ami a legfontosabb: megnézzük, hogyan teszteld, hogy egy modell mennyire használható magyarul.

## Mielőtt elkezded

Az LM Studio dokumentációja szerint ezek a minimális feltételek:

- **Mac:** Apple chip (M1 vagy újabb), macOS 14 vagy újabb, legalább 16 GB memória ajánlott.
- **Windows:** 64 bites (x64) processzor AVX2 támogatással vagy ARM processzor, 16 GB memória és legalább 4 GB VRAM ajánlott.
- **Linux:** Ubuntu 20.04 vagy újabb, AppImage formában.

Ha nem tudod, mennyi VRAM van a gépedben, és mekkora modell fér el rajta, előbb nézd meg a [gépigényről szóló útmutatót](/utmutatok/lokalis-ai-gepigeny/). Kell még 10-20 GB szabad hely a modellnek.

## 1. Töltsd le és telepítsd

1. Nyisd meg az lmstudio.ai oldalt. Az oldal felismeri a rendszeredet, és a megfelelő telepítőt kínálja.
2. **Windowson** futtasd a letöltött telepítőt. **Macen** nyisd meg a letöltött fájlt, és húzd az LM Studio ikonját az Alkalmazások mappába. **Linuxon** tedd futtathatóvá az AppImage fájlt, és indítsd el.
3. Indítsd el a programot. Az első indításnál felajánlhat egy kezdő modellt: ezt nyugodtan átugorhatod, a következő lépésben tudatosan választunk.

Ha a rendszer figyelmeztet, hogy internetről letöltött programot indítasz, az a szokásos biztonsági kérdés. Csak a hivatalos oldalról letöltött telepítőt futtasd.

## 2. Tölts le egy modellt

1. Kattints a bal oldali sávban a **Discover** (Felfedezés) fülre. Itt keresheted a modelleket.
2. Írd be a keresőbe a modellcsalád nevét. Kezdésnek jó választás:
   - **8 GB VRAM-mal vagy 16 GB-os Mackel:** Ministral 3 8B
   - **12 GB VRAM-mal:** Gemma 4 12B
   - **16 GB VRAM-mal:** gpt-oss-20b
   - **24 GB VRAM-mal vagy 32 GB-os Mackel:** Qwen3.8 27B vagy Gemma 4 26B
3. A találatoknál látod a fájlméretet és a tömörítést (például Q4_K_M). Az LM Studio azt is jelzi, ha egy változat valószínűleg nem fér el a gépeden. Válassz olyat, amelyik kényelmesen belefér.
4. Kattints a letöltésre, és várd meg, amíg befejeződik. Egy 5-18 GB-os fájlnál ez a netkapcsolattól függően néhány perc vagy fél óra.

A modellek licence eltérő. A fent említettek mind szabadon használhatók üzleti célra is, de más modelleknél ezt mindig nézd meg a modell oldalán.

## 3. Töltsd be, és kezdj el beszélgetni

1. Válts a **Chat** fülre.
2. Az ablak tetején nyisd meg a modellválasztót, és válaszd ki a letöltött modellt.
3. A betöltéskor beállíthatod a kontextus hosszát (mennyi szöveget lát egyszerre a modell). Kezdésnek hagyd az alapértéken. Hosszabb dokumentumoknál később feljebb veheted, de az több memóriát kér.
4. Ha a modell betöltődött, írd be az első kérdést, ugyanúgy, mint bármelyik AI-chatben.

A betöltés első alkalommal néhány másodpercig vagy percig tart, mert a program a teljes modellt a memóriába tölti. Utána a válaszok már gyorsan jönnek.

## 4. Teszteld magyarul, mielőtt munkára fogod

Ez a lépés a legtöbb angol nyelvű útmutatóból kimarad, pedig nálunk ezen múlik minden. A modellek magyar tudása nagyon eltérő, és ezt csak a saját feladataidon lehet eldönteni. Ezt a három próbát javasoljuk, mindegyiket új chatben:

**Első próba: természetes fogalmazás.**

```prompt
Írj egy rövid, udvarias e-mailt a kollégámnak, amelyben jelzem, hogy a
pénteki határidőt nem tudom tartani, és jövő keddet javaslom helyette.
Tegezd, legyen benne egy mondat arról, miért csúszik. Legfeljebb öt mondat.
```

Mit figyelj: természetesen hangzik-e, vagy fordításnak? Jó-e a tegezés végig? Van-e benne kitalált szó vagy furcsa ragozás?

**Második próba: nyelvtan és ragozás.**

```prompt
Tedd a következő szavakat a zárójelben megadott alakba, és mindegyikkel
írj egy rövid mondatot: kő (többes szám), ló (tárgyeset), tó (-ban/-ben
rag), fiú (birtokos: az ő ...-ja), kéz (többes szám tárgyeset).
```

Mit figyelj: a magyar rendhagyó szavak (kövek, lovat, tóban, fia, kezeket) a kisebb modelleknél gyakran elcsúsznak. Ha itt sok a hiba, hosszabb szövegben még több lesz.

**Harmadik próba: összefoglalás a saját anyagodból.**

Másolj be egy olyan magyar szöveget, amit jól ismersz: egy saját jegyzetet, egy régi e-mail-váltást, egy dokumentum egy oldalát. Kérj róla öt pontos összefoglalót, és nézd meg, kimaradt-e valami fontos, és állít-e olyat, ami nincs a szövegben.

Ha egy modell mindhárom próbán rosszul teljesít, próbálj ki egy nagyobbat vagy másik családot. Ha a gépeden futó legnagyobb modell sem elég jó magyarul, akkor a lokális AI-t az angol nyelvű vagy egyszerűbb feladatokra érdemes használni.

## 5. Hasznos funkciók

**Saját dokumentumok.** A chatbe fájlokat is csatolhatsz, és kérdezhetsz róluk. A dokumentum ilyenkor sem hagyja el a gépet. Nagyon hosszú anyagnál a modell nem mindig látja az egészet egyszerre: kérdezz rá konkrétan arra, ami fontos.

**Állandó utasítás (system prompt).** A chat beállításainál megadhatsz egy utasítást, amely minden kérdésnél érvényes, például: „Mindig magyarul, tegezve válaszolj, rövid mondatokban.” Ez a kisebb modelleknél sokat javít a magyar válaszokon.

**Helyi szerver fejlesztőknek.** Az LM Studio el tud indítani egy helyi szervert, amely az OpenAI-éval kompatibilis felületen fogadja a kéréseket. Így a saját programjaid vagy más eszközök a felhős AI helyett a gépeden futó modellt használhatják. Parancssori eszköze is van (lms): például az `lms get openai/gpt-oss-20b` paranccsal tölthetsz le modellt. A parancssori eszköz csak akkor működik, ha az LM Studiót legalább egyszer elindítottad.

## Ha valami nem működik

- **A modell nem töltődik be, vagy hibaüzenetet ad a memóriára:** válassz kisebb modellt vagy erősebben tömörített változatot, illetve csökkentsd a kontextus hosszát.
- **Nagyon lassú a válasz:** valószínűleg nem fér be a videokártyába, és a processzoron fut. A betöltési beállításoknál nézd meg, mennyi kerül a GPU-ra, vagy válassz kisebb modellt.
- **Angolul válaszol:** írd bele az állandó utasításba, hogy mindig magyarul válaszoljon, és a kérdést is magyarul tedd fel.
- **Furcsa, ismétlődő vagy értelmetlen szöveg:** ez gyakran túl erős tömörítés jele. Próbálj egy kevésbé tömörített változatot (például Q4 helyett Q5 vagy Q6), ha belefér.

## Mire figyelj?

- **Csak a hivatalos oldalról tölts le.** Az LM Studio telepítőjét az lmstudio.ai oldalról szerezd be, a modelleket a programon belül töltsd le.
- **A válaszokat itt is ellenőrizd.** A lokális modell ugyanúgy tévedhet és kitalálhat dolgokat, mint a felhősek.
- **Figyelj a tárhelyre.** A kipróbált, de nem használt modelleket töröld a modellek listájából.
- **A licencet nézd meg.** Céges használat előtt ellenőrizd a modell licencét a letöltési oldalán. Ez nem jogi tanácsadás.
