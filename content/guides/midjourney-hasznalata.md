---
title: "Midjourney használata kezdőknek: előfizetés, felület, első képek"
seo_title: "Midjourney használata: kezdő útmutató magyarul"
summary: "A Midjourney a látványos, művészi képek eszköze. Melyik csomag kell, hogyan használd a webes felületen, mit jelentenek a paraméterek, és mire figyelj."
date: "2026-11-23"
updated: "2026-12-26"
minutes: 8
order: 4.1
toc: true
related: [filmes-jelenet, synthwave-tajkep, falikep-nyomtatasra]
---
A Midjourney az egyik legismertebb képgenerátor. Nem chatbot: nem beszélget veled, hanem a leírásodból képeket készít, egyszerre négyet. Különösen erős a hangulatos, művészi, „filmszerű” képekben. Ez az útmutató abban segít, hogy az első hónapod ne a felület megismerésével teljen.

## Kell-e fizetni?

Igen. A Midjourney előfizetéses szolgáltatás, havi vagy éves díjjal, és az előfizetés automatikusan megújul, amíg le nem mondod. A hivatalos dokumentáció szerint [négy csomag van: Basic, Standard, Pro és Mega](https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans), havi 10, 30, 60 és 120 dollárért; éves fizetésnél 20% kedvezménnyel.

| Csomag | Kinek való? |
|---|---|
| **Basic** | kipróbálásra; a Midjourney szerint [nagyjából 200 képgenerálás havonta](https://www.midjourney.com/pricing), egy generálás négy képet ad |
| **Standard** | rendszeres használatra; korlátlan generálás lassabb (Relax) módban |
| **Pro, Mega** | sok képhez és videóhoz, valamint a Stealth módhoz |

Két dolgot érdemes tudni a választás előtt:

- **Alapból minden képed nyilvános.** A képeid megjelenhetnek a Midjourney oldalán, és mások is láthatják. Ha ezt nem szeretnéd (például ügyfélmunkánál), a képeidet csak a Pro és Mega csomagban elérhető [Stealth mód rejti el](https://docs.midjourney.com/hc/en-us/articles/32019750070669-Stealth-Mode) a weboldalon.
- **A gyors időkeret nem visz át.** A havonta járó „Fast” idő a következő hónapra nem marad meg.

## A felület: weboldal vagy Discord?

A Midjourney régen csak a Discord nevű chatalkalmazásban működött. Ma a **midjourney.com** weboldalon is teljes értékűen használható, kezdőknek ez a kényelmesebb.

1. Lépj be a midjourney.com oldalon, és fizess elő.
2. A **Create** oldalon a felső szövegmezőbe (Imagine bar) írd be a leírást.
3. Néhány másodperc múlva négy kép jelenik meg. Kattints arra, amelyik tetszik.
4. A kép alatt választhatsz: **variálás** (hasonló változatok), **nagyítás**, vagy a szerkesztés (Edit).

## Első prompt: angolul, egyszerűen

A Midjourney angol leírással ad pontosabb eredményt, mint magyarral (bővebben: [Magyarul vagy angolul promptolj?](/utmutatok/magyarul-vagy-angolul/)). Ha nem megy az angol, írd meg magyarul, és kérd meg a ChatGPT-t, Claude-ot vagy Geminit, hogy fordítsa le képpromptnak.

Egy jó kezdő prompt sorrendje: **mi a kép (műfaj) → téma → helyszín → fény → színek → paraméterek**:

> cinematic photo of an old lighthouse on a rocky coast at dusk, stormy sky, warm light in the windows, deep blue and orange tones --ar 16:9

A teljes felépítést, kamera- és fényszavakkal, a [képgeneráló prompt felépítéséről](/utmutatok/kepgeneralo-prompt-felepitese/) szóló útmutató mutatja meg.

## A legfontosabb paraméterek

A paramétereket a prompt végére írod, két kötőjellel.

| Paraméter | Mire jó? | Példa |
|---|---|---|
| `--ar` | képarány (alapból négyzetes) | `--ar 9:16` telefonháttérhez |
| `--no` | ami ne legyen a képen | `--no text, people` |
| `--raw` | kevésbé „feldíszített”, a leíráshoz hívebb kép | `--raw` |
| `--s` | mennyi művészi szabadságot kap | `--s 50` visszafogott, `--s 500` merész |
| `--c` | mennyire térjen el egymástól a négy kép | `--c 30` |
| `--sref` | egy kép stílusának átvétele | `--sref` + képlink |
| `--seed` | egy kép kis változtatással való megismétléséhez | `--seed 1234` |

Az alapértelmezett verzió december 9. óta [a V9](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version), a fenti paraméterek közül a dokumentáció a `--no`, a `--raw`, a `--s`, a `--c` és a `--sref` működését ehhez is megerősíti. Hogy miben jobb az elődjénél, arról [külön cikk szól](/ai-ujdonsagok/midjourney-v8-2-es-v9/). Régebbi cikkekben és videókban gyakran szerepel a `--cref` (karakterreferencia) és az `--oref`: ezekre a V9-ben ne építs, a helyüket a webes **Edit** funkció vette át, amely legfeljebb négy referenciaképet kezel. Ha egy régi prompt nem úgy működik, ahogy a videóban látod, valószínűleg ez az oka.

## Három jó első próba

1. **Filmes jelenet** egy saját ötletből: [filmes jelenet](/promptok/filmes-jelenet/)
2. **Hangulatos tájkép** telefonháttérnek vagy falra: [synthwave tájkép](/promptok/synthwave-tajkep/)
3. **Nyomtatható falikép**, megfelelő képaránnyal: [falikép nyomtatásra](/promptok/falikep-nyomtatasra/)

A könyvtár képpromptjai mezőkkel segítenek összerakni a leírást, és megmutatják, melyik eszközzel készült a példakép.

## Mire figyelj?

- **Nyilvánosság.** A Stealth mód csak a weboldalon rejti el a képeidet; nyilvános Discord-csatornán mások ugyanúgy látják, amit készítesz.
- **Felhasználási jog.** A Midjourney feltételei szerint az 1 millió dollárnál nagyobb éves bevételű cégeknek (és alkalmazottaiknak) [Pro vagy Mega csomag kell](https://docs.midjourney.com/docs/terms-of-service) ahhoz, hogy övék legyen a kép. A marketingcélú használatról az [AI-képek a marketingben](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) útmutató szól.
- **Valódi személyek és védett karakterek.** Ismert emberről vagy védett szereplőről ne készíts képet; ez a felhasználási feltételekbe ütközhet, és jogi kockázatot is jelent.
- **Szöveg a képen.** A Midjourney a feliratokban gyakran hibázik, főleg az ékezeteknél. Plakáthoz hagyass üres helyet, és a szöveget szerkesztőben tedd rá.
- **Előfizetés lemondása.** Ha csak egy hónapra kell, a lemondást a fiókod előfizetés-kezelő oldalán rögtön az elején állítsd be.

## Források

- [Midjourney: a csomagok összehasonlítása](https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans)
- [Midjourney: árak](https://www.midjourney.com/pricing)
- [Midjourney: verziók](https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version)
- [Midjourney: Stealth mód](https://docs.midjourney.com/hc/en-us/articles/32019750070669-Stealth-Mode)
- [Midjourney: felhasználási feltételek](https://docs.midjourney.com/docs/terms-of-service)
