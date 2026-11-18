---
title: "Gyorsabb lett az Anthropic legerősebb általános modellje"
seo_title: "Claude Fable 5.2: mit hoz az új modell?"
date: "2026-11-09"
vendor: Anthropic
tool: claude
summary: "Az Anthropic frissítette legerősebb, általánosan elérhető modelljét. A Fable 5.2 gyorsabban ír, és jobb kódolásban, érvelésben és képek értelmezésében."
availability: "Általánosan elérhető a Claude-ban és API-n; a legerősebb modell használata csomagtól függően korlátozott lehet."
related: [dontesi-memo, hosszu-dokumentum-osszefoglalasa, kodatnezes-pull-request-elott]
updated: "2026-11-15"
features:
  - name: Gyorsabb válaszírás
    text: "Az Anthropic közlése szerint a modell akár 30 százalékkal gyorsabban adja a kimenetet, mint a Fable 5.1."
  - name: Erősebb összetett munkában
    text: "A frissítés a kódolásra, a több lépéses érvelésre, a képek értelmezésére és a hosszan futó, önálló feladatokra helyezi a hangsúlyt."
  - name: Nagy kontextus
    text: "A jelenlegi Claude modellek egymillió tokenes kontextusablakkal dolgoznak, vagyis teljes dokumentumokat, hosszú levelezést vagy nagyobb kódbázist is beilleszthetsz egy beszélgetésbe."
  - name: Elérhetőség
    text: "A Fable 5.2 a fizetős csomagokban érhető el. A vele egy időben megjelent Mythos 5.2 ugyanarra a modellre épül, de csak jóváhagyott szervezetek használhatják."
sources:
  - title: "Claude hírek idővonala (ClaudeLog)"
    url: "https://claudelog.com/claude-news/"
  - title: "Claude (AI) szócikk, modellváltozatok táblázata (Wikipedia)"
    url: "https://en.wikipedia.org/wiki/Claude_(AI)"
  - title: "Claude AI 2026 útmutató (StartupHub.ai)"
    url: "https://www.startuphub.ai/ai-news/reviews/2026/claude-ai-complete-guide-2026"
---
Frissítette legerősebb, általánosan elérhető modelljét az Anthropic. A Claude Fable 5.2 gyorsabban ír, és a cég szerint jobb a kódolásban, az érvelésben és a képek értelmezésében. A modell a Claude-ban és API-n is elérhető, a használata csomagtól függően korlátozott lehet.

## Nem mindenhez kell

A hétköznapi feladatokhoz (e-mail, összefoglaló, képlet) nem kell a legerősebb modell: ezekre a kisebb, gyorsabb változatok is bőven elegendők, és a promptjaink ugyanúgy működnek rajtuk.

A Fable 5.2 ott hoz különbséget, ahol sok anyagot kell egyszerre fejben tartani: hosszú szerződés átnézése, több forrásból készülő elemzés, nagyobb kódmódosítás. Ilyenkor érdemes a teljes anyagot beilleszteni ahelyett, hogy összefoglalnád, és egy beszélgetésen belül lépésenként haladni, például a [döntési memó](/promptok/dontesi-memo/) vagy a [hibakeresés](/promptok/hibakereses-hibauzenetbol/) prompttal.

## Mikor éri meg a legerősebb modell?

Egyszerű szabály: akkor, ha a feladat hibája drága, vagy ha az anyag túl nagy ahhoz, hogy darabokban add oda.

| Feladat | Elég a gyorsabb modell | Érdemes a csúcsmodell |
| --- | --- | --- |
| E-mail, poszt, rövid összefoglaló | igen | nem |
| Excel-képlet, rövid kódrészlet | igen | nem |
| 50 oldalas szerződés ellentmondásai | nem | igen |
| Több forrásból készülő elemzés | részben | igen |
| Nagyobb kódátalakítás | nem | igen |

A táblázat tapasztalati ökölszabály, nem mérés. A csomagod korlátai miatt a csúcsmodellből kevesebb üzenet jut, ezért spórolj vele a nehéz feladatokra.

## Így hozd ki belőle a legtöbbet

Hosszú anyagnál a sorrend számít: előbb illeszd be a teljes dokumentumot, utána jöjjön a kérés, és kérj hivatkozást arra, hol találta, amit állít. Ezt a [hosszú dokumentum összefoglalása](/promptok/hosszu-dokumentum-osszefoglalasa/) prompt eleve így építi fel. Ugyanazon a héten a Claude munkahelyi funkciókat is kapott: [Claude Meetings, Whiteboards és Sheets](/ai-ujdonsagok/claude-meetings-whiteboards-sheets/).
