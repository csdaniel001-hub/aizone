---
title: "Saját kódolómodelleket tett a GitHub Copilotba a Microsoft"
seo_title: "MAI Code 2 GitHub Copilot: olcsóbb kódolómodell"
date: "2026-11-17"
vendor: Microsoft
summary: "A Microsoft két új kódolómodellt tett a GitHub Copilotba. A MAI Code 2 a fizetős csomagokban, a gyorsabb Code 2 Flash az ingyenesben is választható."
availability: "A MAI Code 2 a Pro, Pro+, Max, Business és Enterprise csomagban, a MAI Code 2 Flash az ingyenes és a diákcsomagban is elérhető, mindkettő az éves előfizetésű, jogosult felhasználóknak. Országkorlátozást a GitHub nem említ, a Copilot Magyarországon is használható. A modellek bármilyen nyelvű kérést elfogadnak, a magyar nyelvű teljesítményről azonban a Microsoft nem közölt adatot."
related: [ai-irta-kod-magyarazata, funkcio-specifikacio-kodolas-elott, tesztterv-a-kritikus-utakra]
features:
  - name: Két modell, két feladatra
    text: "A MAI Code 2 a mindennapi programozási munkára készült, a Code 2 Flash a gyakori, rutinszerű feladatokra, például kisebb javításokra és ismétlődő kódrészletekre. Mindkettő a Microsoft saját fejlesztése, nem az OpenAI vagy az Anthropic modellje."
  - name: Szinte minden felületen
    text: "A modellek a VS Code-ban, a Visual Studióban, a JetBrains-, Xcode- és Eclipse-bővítményben, a Copilot parancssori eszközében, a github.com-on, a GitHub mobilalkalmazásban és a Copilot appban is kiválaszthatók a modellválasztóból."
  - name: Olcsóbb, a cég mérése szerint
    text: "A Microsoft négy programozási teszt átlagára hivatkozva azt állítja, hogy a MAI Code 2 a GPT-6.1 Sol teljesítményének 98 százalékát hozza, nagyjából 40 százaléknyi költséggel. Az összehasonlítás 50 százalékos bevezető árral számol, ez később változhat."
  - name: A nehéz munkát nem neki szánják
    text: "A Microsoft maga jelzi, hogy a modellek még nincsenek felkészítve a nagyon nehéz, hosszan futó, sok lépésből álló agentikus munkára és a kutatási szintű problémákra. Ezekhez továbbra is a nagyobb modellek valók."
sources:
  - title: "MAI Code 2 and Code 2 Flash: Everyday coding at scalable prices (Microsoft AI)"
    url: "https://microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash/"
  - title: "Seven new world class models at scalable price-performance (Microsoft AI)"
    url: "https://microsoft.ai/news/microsoft-ignite-2026/"
  - title: "MAI Code 2 and MAI Code 2 Flash in GitHub Copilot (GitHub Changelog)"
    url: "https://github.blog/changelog/2026-11-17-mai-code-2-and-mai-code-2-flash-in-github-copilot"
  - title: "Upcoming deprecation of MAI-Code-1.1-Flash in December (GitHub Changelog)"
    url: "https://github.blog/changelog/2026-11-17-upcoming-deprecation-of-mai-code-1-1-flash-in-december"
---
Két saját fejlesztésű kódolómodellt mutatott be a Microsoft az Ignite konferencián. A MAI Code 2 és a gyorsabb, olcsóbb MAI Code 2 Flash november 17. óta választható a GitHub Copilotban, a Flash változat az ingyenes csomagban is. A cég azzal érvel, hogy az új modellek közel azt tudják, mint a drágább csúcsmodellek, jóval kisebb áron.

## Kinek érdemes kipróbálni?

Annak, aki sok apró feladatot ad a Copilotnak. A GitHub tájékoztatása szerint mindkét modell használatalapú elszámolású, vagyis az számít, mennyit fogyaszt egy-egy kérés, így az olcsóbb modell havi szinten is érezhető lehet. Az ingyenes csomag felhasználói a Flash változatot kapják, a nagyobb MAI Code 2 csak a fizetős csomagokban érhető el.

A teljesítményadatok a Microsoft saját mérései. Független összehasonlítás még nincs, és a cég is hangsúlyozza, hogy az eredmény a feladattól és a beállításoktól függ.

## Magyarországon is elérhető

A GitHub nem említ országkorlátozást, és a Copilot Magyarországon is működik, így a hazai előfizetők is látják az új modelleket. Feltétel az éves előfizetés. Magyarul is kérdezhetsz, a magyar nyelvű magyarázatok minőségéről azonban a Microsoft nem közölt semmit.

## Mire figyelj?

- **December 18-án megszűnik a MAI-Code-1.1-Flash.** Ha egy munkafolyamatban vagy beállításban kifejezetten erre a modellre hivatkozol, addig állj át a legújabb Flash változatra.
- **A kedvező ár bevezető ár.** A Microsoft 50 százalékos promóciós árral számolta az összehasonlítást, később drágulhat.
- **Cégnél a rendszergazda dönt.** Business és Enterprise csomagban az új modellek alapból bekapcsolnak, hacsak a rendszergazda le nem tiltotta őket. Ha nem látod őket, nála érdemes rákérdezni.
- **Az olcsóbb modell nem mindenre jó.** Nagy átalakításhoz, hosszú, önállóan futó feladathoz a Microsoft is a nagyobb modelleket ajánlja. Amit a Copilot írt, azt mindig nézd át, mielőtt élesbe kerül.

## Ha AI-jal írsz kódot

Az [AI által írt kód magyarázata](/promptok/ai-irta-kod-magyarazata/) prompt segít megérteni, mit csinál a kapott kód, a [funkció-specifikáció kódolás előtt](/promptok/funkcio-specifikacio-kodolas-elott/) pedig abban, hogy a modell azt építse, amit valóban szeretnél.
