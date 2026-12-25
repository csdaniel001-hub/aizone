---
title: "Claude használata: hosszú szövegekhez, elemzéshez és alkotáshoz"
seo_title: "Claude használata magyarul: kezdő útmutató"
summary: "Az Anthropic Claude-ja erős a hosszú dokumentumokban, az írásban és a kódban. Csomagok, az első adatvédelmi beállítás, projektek és öt jó első feladat."
date: "2026-11-23"
updated: "2026-12-26"
minutes: 8
order: 1.4
toc: true
related: [szerzodes-ertelmezese-kozerthetoen, sajat-szoveg-javitasa, dokumentumbol-prezentacio]
---
A Claude az amerikai Anthropic chatbotja. Magyarul folyékonyan ír, és azok közé tartozik, akiket sokan hosszú dokumentumok elemzésére, igényes szövegek írására és programozásra használnak. Ez az útmutató arról szól, hogyan kezdj vele, mit kapsz ingyen, melyik beállítást nézd meg rögtön, és milyen feladatokkal érdemes kipróbálni.

## Hol éred el, és ki használhatja?

- **Böngészőben:** claude.ai
- **Telefonon:** a hivatalos Claude alkalmazás iOS-re és Androidra
- **Asztali alkalmazás:** Windowsra és Macre

Regisztrálni e-mail-címmel vagy Google-fiókkal lehet. Az Anthropic fogyasztói feltételei szerint a Claude 18 éves kortól használható, tehát gyerekeknek, diákoknak 18 év alatt nem való.

## Csomagok

Az Anthropic hivatalos árlistája szerint (2026. novemberi állapot) a Claude-nak hat csomagja van: [Free, Pro, Max, Ultra, Team és Enterprise](https://claude.com/pricing).

| Csomag | Mit kapsz? |
|---|---|
| **Free** | korlátozott használat ötórás és heti kerettel; webes keresés, fájlok készítése, kódfuttatás, memória, alkalmazások összekapcsolása, Artifacts |
| **Pro** | több használat, projektek, több modell, Claude Code, Claude in Chrome és Microsoft 365 |
| **Max** | a Pro használati keretének ötszöröse, korai hozzáférés újdonságokhoz |
| **Ultra** | a legnagyobb egyéni keret |
| **Team, Enterprise** | cégeknek, közös adminisztrációval |

**Melyik modell válaszol?** Az Anthropic december 21-i bejelentése szerint az ingyenes csomag alapmodellje [a Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), a fizetős csomagokban a nehezebb feladatokra szánt Opus 5.6 is választható. A cég szigorú szűrőket is beépített: ha egy kérésed például haladó biológiai vagy kiberbiztonsági témába esik, előfordulhat, hogy egy korábbi modell válaszol helyette.

A Pro az USA-ban [havi 20 dollár, éves előfizetéssel havi 17](https://claude.com/pricing); a súgó szerint [ahol lehetséges, helyi pénznemben fizetsz](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan), és régiónként változhat, hogy az adó benne van-e a megjelenített árban. A forintösszeget a fizetésnél látod.

A Claude a használatot nem üzenetszámban, hanem ötórás és heti keretben méri. A hosszú dokumentumok, a nagy fájlok és a hosszan folytatott beszélgetések gyorsabban fogyasztják a keretet, ezért hosszabb munkánál időnként érdemes új beszélgetést nyitni egy rövid összefoglalóval.

## Az első beállítás: felhasználhatják-e a beszélgetéseidet?

A fogyasztói csomagokban (Free, Pro, Max, Ultra) te döntöd el, hogy az Anthropic [felhasználhatja-e a beszélgetéseidet a modellek fejlesztésére](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings). Így tudod megnézni vagy átállítani:

1. Kattints a nevedre a bal alsó sarokban, majd a **Beállítások** menüre.
2. Válaszd az **Adatvédelem** (Privacy) részt.
3. A **Help improve Claude** (segíts fejleszteni a Claude-ot) kapcsolóval kapcsolhatod be vagy ki.

Ha engedélyezed, az új beszélgetéseidet az Anthropic [anonimizált formában akár öt évig megőrizheti](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data) a tanítási folyamataiban. Ha kikapcsolod, sem a korábbi, sem az új beszélgetéseidet nem használják a jövőbeli modellek tanítására, és a törölt beszélgetések sem kerülnek be. Az **inkognitó beszélgetéseket** a beállítástól függetlenül nem használják tanításra.

Céges csomagoknál (Team, Enterprise) és az API-n alapból nem tanítanak a céges adatokon.

## Amiben a Claude-ot érdemes kipróbálni

**Hosszú dokumentumok.** Feltölthetsz egy hosszú szerződést, tanulmányt vagy több fájlt egyszerre, és kérdezhetsz róluk. Kérd, hogy idézze is a releváns részt, így gyorsan ellenőrizheted a választ. Ebben a [hosszú dokumentum feldolgozásáról](/utmutatok/hosszu-dokumentum-feldolgozasa/) szóló útmutató segít.

**Artifacts.** Ha a válasz egy önálló tartalom (egy dokumentum, egy táblázat, egy kis alkalmazás vagy egy weboldal), a Claude külön ablakban mutatja meg, ahol megnézheted, továbbfejlesztheted és megoszthatod. Ezzel egy egyszerű kalkulátortól egy teljes weboldalig sok mindent el lehet készíteni programozói tudás nélkül; erről szól a [weblap építése Claude-dal](/utmutatok/weblap-epitese-claude-dal/) útmutató.

**Projektek.** A fizetős csomagokban egy projektbe feltöltheted a háttéranyagokat (stílusútmutató, korábbi szövegek, termékleírás) és állandó utasításokat adhatsz, így minden új beszélgetés ebből indul.

**Alkalmazások összekapcsolása.** A Claude-hoz hozzákapcsolhatod például a Google Drive-ot, a Gmailt vagy a naptáradat. Gondold végig, mihez adsz hozzáférést, és kezdd egy szolgáltatással.

**Böngésző és kód.** A Claude in Chrome bővítmény a böngésződben végez el feladatokat ([erről külön útmutató szól](/utmutatok/claude-in-chrome-bovitmeny/)), a Claude Code pedig programozóknak és a programozásba belekóstolóknak készült.

## Öt jó első feladat

1. **Egy szerződés vagy hivatalos levél közérthetően:** [szerződés értelmezése közérthetően](/promptok/szerzodes-ertelmezese-kozerthetoen/) (a válasz nem jogi tanácsadás)
2. **A saját szöveged szerkesztése**, megtartva a stílusodat: [saját szöveg javítása](/promptok/sajat-szoveg-javitasa/)
3. **Egy dokumentumból prezentáció:** [dokumentumból prezentáció](/promptok/dokumentumbol-prezentacio/)
4. **Őszinte visszajelzés egy ötletedre**, kritikával együtt: ebben az [őszinte visszajelzésről szóló útmutató](/utmutatok/oszinte-visszajelzes-ai-tol/) segít
5. **Egy gyerekmese**, amelyben a gyereked a főszereplő: [mesekönyv írása Claude-dal](/utmutatok/mesekonyv-irasa-claude-dal/)

## Mire figyelj?

- **A Claude is tévedhet.** Ha tényt, számot vagy forrást ad, ellenőrizd, különösen jogi, orvosi és pénzügyi kérdésben: [AI válaszának ellenőrzése](/utmutatok/ai-valasz-ellenorzese/).
- **A keret gyorsan fogyhat** nagy fájlokkal. Ha váratlanul eléred a korlátot, nem hiba: a keret néhány óra múlva újraindul.
- **Új funkciók országonként.** Egyes újdonságok először csak az Egyesült Államokban indulnak. Az [AI hírek](/ai-ujdonsagok/) rovatban jelezzük, ha valami Magyarországon is elérhető.
- **Személyes adatok.** A beállítástól függetlenül ne írj be jelszót, kártyaszámot vagy mások adatait: [Mit ne írj be egy AI-chatbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)

## Források

- [Anthropic: Claude-csomagok és árak](https://claude.com/pricing)
- [Anthropic: a Claude Opus 5.6 és Sonnet 5.6 bemutatása](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Claude súgó: a Pro csomag](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan)
- [Anthropic Adatvédelmi Központ: a modellfejlesztési beállítás módosítása](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings)
- [Anthropic Adatvédelmi Központ: meddig tárolják az adataidat](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)
