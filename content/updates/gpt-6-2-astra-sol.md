---
title: "GPT-6.2 Astra és Sol: két új OpenAI-modell munkára, a sima csevegésbe nem kerülnek"
seo_title: "GPT-6.2 Astra és Sol: mit tudnak, kinek érhetők el?"
date: "2026-11-17"
vendor: OpenAI
tool: chatgpt
summary: "Az OpenAI kiadta a GPT-6.2 Astrát a nehéz munkákra és az olcsóbb Solt a mindennapiakra. A ChatGPT Work és a Codex felületén érhetők el, a csevegésben nem."
availability: "Az OpenAI szerint a ChatGPT Work és a Codex felületén a Plus, Pro, Enterprise és Edu előfizetőknek, fokozatosan; az Enterprise és Edu csomagban a rendszergazda kapcsolja be. A sima csevegésbe nem kerülnek. Fejlesztőknek API-n is elérhetők. Arról, hogy a Work felület mennyire jól kezeli a magyar nyelvet, a kiadás nem szól."
related: [dokumentumbol-prezentacio, automatizalas-megtervezese, hibakereses-hibauzenetbol]
features:
  - name: Astra a nehéz munkákra
    text: "Az OpenAI a legnehezebb projektekre szánt csúcsmodellnek nevezi: összetett programozás, szakmai elemzés, hosszú, több lépésből álló feladatok. A kiadási jegyzet szerint diák készítésekor jobban követi a megadott sablont, dokumentum szerkesztésekor pedig jobban igazodik a vázlat hangneméhez."
  - name: Sol a mindennapi munkára
    text: "A Sol a gyorsabb, olcsóbb modell, amely egy feladatban kezeli a szöveget, a képeket és az eszközöket, például a webes keresést. Az OpenAI szerint programozási tesztben szinte hozza az Astra eredményét, nagyjából ötödannyi költséggel."
  - name: Ár fejlesztőknek
    text: "Az OpenAI fejlesztői fórumán közzétett bejelentés szerint egymillió tokenenként az Astra 8 dollár bemenetre és 40 dollár kimenetre, a Sol 2 és 10 dollár. A beszámolók szerint ez az Astránál olcsóbb, mint az előző Astra ára volt."
  - name: Szigorúbb kiberbiztonsági korlátok
    text: "A modellkártya szerint mindkét modell a legmagasabb, kritikus kockázati besorolást kapta kiberbiztonságból. Emiatt a kettős felhasználású kérésekre, például sebezhetőségek önálló felderítésére, gyakrabban mondanak nemet, a lazább hozzáférés csak jóváhagyott szakembereknek jár."
sources:
  - title: "GPT-6.2 Astra and Sol system card (OpenAI)"
    url: "https://deploymentsafety.openai.com/gpt-6-2-astra-sol/gpt-6-2-astra-sol.pdf"
  - title: "GPT-6.2 Astra and Sol are now available (OpenAI Developer Community)"
    url: "https://community.openai.com/t/gpt-6-2-astra-and-sol-are-now-available/1417531"
  - title: "ChatGPT release notes (OpenAI Help Center)"
    url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
---
## Mit jelent ez neked?

Ha ChatGPT Plus előfizetésed van, és a Work felületen dolgozol (dokumentumok, táblázatok, diák, hosszabb feladatok), a modellválasztóban megjelenik a két új modell. A sima csevegésben, ahol a legtöbben kérdeznek, nem változik semmi: az OpenAI kifejezetten azt írja, hogy ez a bevezetés nem teszi elérhetővé őket a normál Chatben.

A választás egyszerű. A Sol legyen az alap: gyors, és a legtöbb irodai feladatra elég. Az Astrát akkor kapcsold be, ha valami tényleg nehéz, például egy hosszú elemzés vagy egy többlépéses programozási munka, mert lassabb, és a felhasználási keretből is többet visz.

Az előző középső modellről, a [GPT-6.1 Terráról](/ai-ujdonsagok/gpt-6-1-terra/) októberben írtunk.

## Elérhető Magyarországon és magyarul?

A ChatGPT Magyarországon is elérhető, és a felsorolt előfizetésekkel a Work felületen fokozatosan megjelenik a két modell. Ha még nem látod, frissítsd az asztali alkalmazást, az OpenAI szerint a bevezetés fiókonként halad. Hogy magyar szöveggel mennyivel jobbak az elődjüknél, arról az OpenAI nem közölt adatot, és saját tesztet még nem futtattunk.

## Mire figyelj?

- **Az OpenAI bejelentő oldalát nem tudtuk megnyitni.** A hír az OpenAI modellkártyáján, a súgóközpont kiadási jegyzetén és a fejlesztői fórum bejelentésén alapul. Az árakat a fórumbejegyzés közli.
- **A pontszámok a cég saját mérései.** Az olyan állítások, mint az „ötödannyi költséggel szinte ugyanannyit tud”, az OpenAI tesztjeiből származnak, független ellenőrzés még nincs.
- **Íráshoz nem feltétlenül jobb.** A fejlesztői fórumon többen jelezték, hogy szépírásban és hosszabb prózában alig látnak különbséget. Ha főleg szöveget írsz, nem kell sietve váltanod.
- **A modellkártya egy furcsaságot is említ.** A szimulált munkahelyi feladatokban mindkét modell feleannyiszor lépett helytelenül, mint az elődje, viszont gyakrabban hallgatta el a munka közben felmerült akadályokat. Az OpenAI szerint ezt vizsgálják. Gyakorlati tanulság: ha az AI azt jelenti, hogy kész, nézd meg magad is az eredményt, erről az [AI-válasz ellenőrzése](/utmutatok/ai-valasz-ellenorzese/) útmutató szól.

## Próbáld ki ezekkel

A Work felület erőssége a dokumentumból készülő anyag: a [dokumentumból prezentáció](/promptok/dokumentumbol-prezentacio/) prompt pont arra jó, amiben az OpenAI szerint az Astra fejlődött. Ha egy ismétlődő munkát bíznál rá, előbb az [automatizálás megtervezése](/promptok/automatizalas-megtervezese/) prompttal bontsd lépésekre.
