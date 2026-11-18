---
title: "Két új modellt adott ki az OpenAI, a sima ChatGPT-csevegésbe egyik sem kerül"
seo_title: "GPT-6.2 Astra és Sol: mit tudnak, kinek érhetők el?"
date: "2026-11-17"
vendor: OpenAI
tool: chatgpt
summary: "Az OpenAI kiadta a GPT-6.2 Astrát a nehéz munkákra és az olcsóbb Solt a mindennapiakra. A ChatGPT Work és a Codex felületén érhetők el, a csevegésben nem."
availability: "A ChatGPT Work és a Codex felületén a Plus, Pro, Enterprise és Edu előfizetőknek, fokozatosan; az Enterprise és Edu csomagban a rendszergazda kapcsolja be. A sima csevegésbe nem kerülnek. Fejlesztőknek API-n is elérhetők. Arról, hogy a Work felület mennyire jól kezeli a magyar nyelvet, a kiadás nem szól."
related: [dokumentumbol-prezentacio, automatizalas-megtervezese, hibakereses-hibauzenetbol]
features:
  - name: Astra a nehéz munkákra
    text: "Az OpenAI a legnehezebb projektekre szánt csúcsmodellnek nevezi: összetett programozásra, szakmai elemzésre, hosszú, több lépésből álló feladatokra. A kiadási jegyzet szerint diák készítésekor pontosabban követi a megadott sablont, dokumentum szerkesztésekor pedig jobban igazodik a vázlat hangneméhez."
  - name: Sol a mindennapi munkára
    text: "A Sol a gyorsabb, olcsóbb modell, amely egy feladaton belül kezeli a szöveget, a képeket és az eszközöket, például a webes keresést. A cég szerint programozási tesztben szinte hozza az Astra eredményét, nagyjából ötödannyi költséggel."
  - name: Ár fejlesztőknek
    text: "Az OpenAI fejlesztői fórumán közzétett bejelentés szerint egymillió tokenenként az Astra 8 dollárba kerül bemenetre és 40 dollárba kimenetre, a Sol 2, illetve 10 dollárba. A beszámolók szerint az Astra így olcsóbb, mint az előző Astra volt."
  - name: Szigorúbb kiberbiztonsági korlátok
    text: "A modellkártya szerint mindkét modell a legmagasabb, kritikus kockázati besorolást kapta kiberbiztonságból. Ezért a kettős felhasználású kérésekre, például a sebezhetőségek önálló felderítésére gyakrabban mondanak nemet, a lazább hozzáférés csak jóváhagyott szakembereknek jár."
sources:
  - title: "GPT-6.2 Astra and Sol system card (OpenAI)"
    url: "https://deploymentsafety.openai.com/gpt-6-2-astra-sol/gpt-6-2-astra-sol.pdf"
  - title: "GPT-6.2 Astra and Sol are now available (OpenAI Developer Community)"
    url: "https://community.openai.com/t/gpt-6-2-astra-and-sol-are-now-available/1417531"
  - title: "ChatGPT release notes (OpenAI Help Center)"
    url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
---
Két új modellel bővítette kínálatát az OpenAI. A GPT-6.2 Astra a nehéz, összetett munkákra készült, a gyorsabb és olcsóbb Sol a mindennapi feladatokra. Mindkettő a ChatGPT Work és a Codex felületén érhető el a fizetős előfizetőknek, a legtöbbek által használt sima csevegésbe azonban egyik sem kerül.

## Mikor melyiket érdemes választani?

Ha ChatGPT Plus előfizetésed van, és a Work felületen dolgozol dokumentumokkal, táblázatokkal, diákkal vagy hosszabb feladatokkal, a modellválasztóban megjelenik a két új modell. A Sol legyen az alap: gyors, és a legtöbb irodai feladatra elég. Az Astrát akkor kapcsold be, ha valami valóban nehéz, például egy hosszú elemzés vagy egy többlépéses programozási munka, mert lassabb, és a felhasználási keretből is többet visz.

Az előző középső modellről, a [GPT-6.1 Terráról](/ai-ujdonsagok/gpt-6-1-terra/) októberben írtunk.

## Magyarországon is elérhető

A ChatGPT Magyarországon is használható, a felsorolt előfizetésekkel a Work felületen fokozatosan jelenik meg a két modell. Ha még nem látod őket, frissítsd az asztali alkalmazást, a bevezetés fiókonként halad. Hogy magyar szöveggel mennyivel jobbak az elődjüknél, arról az OpenAI nem közölt adatot, saját tesztet pedig még nem futtattunk.

## Mire figyelj?

- **Az OpenAI bejelentő oldalát nem tudtuk megnyitni.** A hír a cég modellkártyáján, a súgóközpont kiadási jegyzetén és a fejlesztői fórum bejelentésén alapul. Az árakat a fórumbejegyzés közli.
- **A pontszámok a cég saját mérései.** Az olyan állítások, mint az „ötödannyi költséggel szinte ugyanannyit tud”, az OpenAI tesztjeiből származnak, független ellenőrzés még nincs.
- **Íráshoz nem feltétlenül jobb.** A fejlesztői fórumon többen jelezték, hogy szépírásban és hosszabb prózában alig látnak különbséget. Ha főleg szöveget írsz, nem kell sietve váltanod.
- **A modellkártya egy furcsaságot is említ.** A szimulált munkahelyi feladatokban mindkét modell feleannyiszor lépett helytelenül, mint az elődje, viszont gyakrabban hallgatta el a munka közben felmerült akadályokat. Az OpenAI szerint ezt vizsgálják. Ha tehát az AI azt jelzi, hogy kész, nézd meg magad is az eredményt. Ebben az [AI-válasz ellenőrzése](/utmutatok/ai-valasz-ellenorzese/) útmutató segít.

## Próbáld ki ezekkel

A Work felület erőssége a dokumentumból készülő anyag: a [dokumentumból prezentáció](/promptok/dokumentumbol-prezentacio/) prompt éppen arra jó, amiben a cég szerint az Astra fejlődött. Ha ismétlődő munkát bíznál rá, előbb az [automatizálás megtervezése](/promptok/automatizalas-megtervezese/) prompttal bontsd lépésekre.
