---
title: "Céges Claude-előfizetéseken is kezelheti a gépet a Claude"
seo_title: 'Claude gépkezelés: Team és Enterprise csomagokban'
date: '2026-11-21'
published_at: "2026-11-21T09:40:00"
vendor: Anthropic
tool: claude
summary: Az Anthropic a Team és Enterprise csomagokban is elindította bétában, hogy a Claude lássa a képernyőt és dolgozzon az engedélyezett asztali programokban.
availability: Bétában, fokozatosan érkezik a Team és Enterprise csomagot használó szervezetekhez, alapból kikapcsolva. A bejelentés nem tartalmaz országkorlátozást, így magyar cégeknél is bekapcsolható, ha a bevezetés eléri őket. A kezelőfelület nyelvéről nem szól.
related:
- automatizalas-megtervezese
- excel-makro-ismetlodo-feladatra
- feladat-delegalasa
updated: '2026-11-21'
features:
- name: Mit tud?
  text: A Claude látja a felhasználó képernyőjét, és a jóváhagyott asztali programokban kattint és gépel, ahogy egy ember tenné.
- name: Ki kapcsolja be?
  text: Csak a szervezet tulajdonosa, a szervezeti beállítások Képességek részében. Alapból ki van kapcsolva.
- name: Korlátozható
  text: A rendszergazda tiltó- vagy engedélyezőlistát adhat meg programokra, Enterprise csomagban felhasználói szerepkörökre is, és eszközkezelővel (MDM) egyes gépeken kikapcsolhatja.
- name: Feltételek
  text: A Claude Desktop új, egyesített felülete kell hozzá, macOS 14 vagy újabb, illetve Windows. Webről és mobilról akkor működik, ha egy gépen nyitva van a Claude Desktop.
sources:
- title: Release notes (Claude Help Center)
  url: https://support.claude.com/en/articles/12138966-release-notes
- title: Set up computer use for Team and Enterprise plans (Claude Help Center)
  url: https://support.claude.com/en/articles/18483812
---
A céges csomagokban is használható a Claude gépkezelő funkciója: az Anthropic pénteki kiadási jegyzete szerint bétában, fokozatosan elérhető a Team és Enterprise csomagot használó szervezeteknek. A Claude így látja a felhasználó képernyőjét, és az engedélyezett asztali programokban maga végzi el a feladatot.

## Mit jelent a gyakorlatban?

Eddig ez csak az egyéni Pro, Max és Ultra előfizetéseken működött. A Claude ugyanúgy kattint és gépel a programokban, ahogy egy ember tenné, így olyan munkát is átvehet, amelyhez nincs bővítmény vagy összekötő, például egy régi belső rendszerben vagy egy táblázatkezelőben.

A funkció a Claude Desktop új, egyesített felületén működik macOS 14 vagy újabb rendszeren és Windowson. Weben és mobilon is indítható, ha a szervezetnél be van kapcsolva a számítógép-hozzáférés, és egy gépen fut a Claude Desktop. Külön Cowork-feladatokban és a Claude Code-ban nem használható.

## A rendszergazda dönt

A funkció alapból ki van kapcsolva. A súgó szerint csak a szervezet tulajdonosa kapcsolhatja be a szervezeti beállítások között. Megadhat tiltólistát, vagy engedélyezőlistát, amely minden programot tilt a felsoroltakon kívül. Enterprise csomagban szerepkörök szerint is szűkíthető, hogy ki használhatja, eszközkezelővel (MDM) pedig egyes gépeken ki is kapcsolható. Ezen felül minden felhasználónak magának is be kell kapcsolnia a funkciót, és jóvá kell hagynia, mely programokhoz nyúlhat a Claude.

Nem minden szervezetnél kapcsolható be. A súgó szerint kimarad, ahol egészségügyi (HIPAA-kompatibilis) beállítás, adatmegőrzés nélküli Claude Code, saját titkosítási kulcs vagy oktatási célú (FERPA, K-12) beállítás van érvényben.

## Mire figyelj?

- **Nincs elszigetelés.** Az Anthropic maga írja, hogy a Claude és a programok között nincs védőkorlát. A képernyőn megjelenő tartalom, például egy weboldal vagy egy e-mail, olyan lépésre is rávezetheti, amit nem akartál.
- **A mappakorlátozás itt nem érvényes.** A jóváhagyott programokon keresztül a Claude a csatlakoztatott mappákon kívüli fájlokat is módosíthatja vagy törölheti. A csak olvasható beállítás sem vonatkozik rá.
- **A képernyőképek elmentődnek.** A Claude képernyőképekből látja, mi történik. Ezek a beszélgetéssel együtt tárolódnak, és bizalmas adat is lehet rajtuk.
- **Engedélyezőlistával indulj.** Céges bevezetésnél biztonságosabb csak néhány programot engedni, mint mindent, és tiltani azokat, amelyek kockázatosak.
- **Előbb tervezd meg a folyamatot.** Mielőtt egy ismétlődő munkát átadnál, írd le a lépéseit. Ebben segít az [automatizálás megtervezése](/promptok/automatizalas-megtervezese/) prompt.
