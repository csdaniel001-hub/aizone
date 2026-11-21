---
title: "Programozás helyi AI-jal: VS Code, Claude Code és Ollama"
seo_title: "Programozás lokális AI-jal: VS Code és Claude Code"
summary: "Kódkiegészítés, magyarázat és kódoló agent úgy, hogy a forráskód nem hagyja el a gépet: VS Code, Continue és Claude Code helyi modellel, reális elvárásokkal."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 10
order: 58
related: [ai-irta-kod-magyarazata, szabalyfajl-a-kodolo-ai-nak, uj-funkcio-kis-lepesben]
---
Sok cégnél tilos a forráskódot felhős AI-ba másolni. Mások egyszerűen nem szeretnék, hogy a kódjuk egy külső szerverre kerüljön, vagy nem akarnak havidíjat fizetni a kódkiegészítésért. Ilyenkor jön jól a helyben futó modell: a kódszerkesztő és a kódoló agent a saját gépeden futó AI-jal dolgozik.

Az elvárásokat viszont érdemes rendben tartani. Egy otthoni gépen futó modell a nagy felhős kódoló modellekhez képest gyengébb, főleg a hosszú, több fájlon átívelő feladatokban. Kódkiegészítésre, magyarázatra, kisebb függvényekre, tesztekre és egyszerűbb hibakeresésre viszont jól használható.

## Mielőtt elkezded

- **Ollama telepítve.** Ha még nincs, az [Ollama telepítése](/utmutatok/ollama-telepitese/) útmutató végigvezet rajta.
- **Elég memória.** A kódoló eszközök sok szöveget küldenek a modellnek: a fájljaidat, a hibaüzeneteket, az utasításokat. Az Ollama dokumentációja ezért kódoló eszközökhöz legalább 64 ezer tokenes kontextust ajánl. Ez a modellen felül is memóriát kér, így a gyakorlatban 16-24 GB VRAM vagy 32 GB-os Mac a kényelmes alap.
- **Megfelelő modell.** Olyan kell, amely tud eszközöket hívni (fájlt olvasni, parancsot futtatni). Az Ollama dokumentációja a `qwen3-coder` modellt ajánlja kódolásra, erősebb gépen a `qwen3.8:27b` is jó választás lehet.

Állítsd be a kontextust, mielőtt bármelyik eszközt használnád: az Ollama alkalmazás beállításaiban a csúszkával, vagy parancssorból így:

```bash
OLLAMA_CONTEXT_LENGTH=64000 ollama serve
```

## A lehetőség: VS Code beépített chatje Ollamával

A VS Code chatfelületén az Ollama modelljei is kiválaszthatók. Az Ollama dokumentációja szerint ehhez Ollama 0.18.3 vagy újabb, VS Code 1.113 vagy újabb és a GitHub Copilot Chat bővítmény 0.41.0-s vagy újabb verziója kell.

1. Telepítsd az **Ollama** bővítményt a VS Code bővítményboltjából.
2. Nyisd meg a chatet a VS Code-ban.
3. A beviteli mező alján nyisd meg a modellválasztót.
4. Válassz egy modellt az Ollama részből.

Ha a modell túl rövid kontextussal dolgozik, az Ollama a beállításaiban legalább 64 ezres értéket javasol, utána töltsd újra a VS Code ablakát.

## B lehetőség: Continue, ha nyílt forrású bővítményt szeretnél

A Continue ingyenes, nyílt forrású bővítmény VS Code-hoz és JetBrains-fejlesztőkörnyezetekhez. Chatet, kódkiegészítést és kódmódosítást ad, és közvetlenül az Ollamához tud csatlakozni.

1. Telepítsd a **Continue** bővítményt a bővítményboltból.
2. A beállításainál add hozzá az Ollamát szolgáltatóként, és add meg a modell nevét (például `qwen3-coder`).
3. A Continue dokumentációjában külön útmutató van az Ollama beállításáról. A konfiguráció formája időnként változik, ezért mindig az aktuális leírást kövesd.

A Continue egyik előnye, hogy szerepenként más modellt adhatsz meg: a gyors kódkiegészítéshez egy kicsit, a chathez egy nagyobbat.

## C lehetőség: kódoló agent, helyi modellel

A kódoló agentek, mint a Claude Code, a Codex vagy az OpenCode, nemcsak javasolnak, hanem maguk olvassák és módosítják a fájlokat, és parancsokat futtatnak. Az Ollama 2026 januárja óta egy paranccsal be tudja állítani őket a gépeden futó modellre:

```bash
ollama launch claude
```

A parancs felkínálja a letöltött modelljeidet, beállítja a Claude Code-ot, és elindítja. Ha konkrét modellel indítanád:

```bash
ollama launch claude --model qwen3.8
```

Ugyanígy működik az `ollama launch codex` és az `ollama launch opencode` is. Az `ollama launch` parancs önmagában kilistázza, mely eszközöket tudja éppen beállítani.

Fontos tudni: ilyenkor a Claude Code felülete a te gépeden futó modellel dolgozik, nem az Anthropic modelljeivel. Az eredmény minősége tehát a helyi modellen múlik. Bonyolultabb feladatokban a helyi modell gyakrabban akad el, rosszul hív meg egy eszközt, vagy félreérti a feladatot.

## Hogyan dolgozz vele, hogy működjön?

A helyi modellekkel ugyanazok a módszerek működnek, mint a felhős kódoló AI-jal, csak még fontosabbak, mert a modell kevésbé bocsát meg:

- **Kis lépésekben.** Egy feladat, egy függvény, egy hiba. A „csináld meg az egész felhasználókezelést” típusú kérés helyben szinte biztosan félremegy. Az [új funkció kis lépésben](/promptok/uj-funkcio-kis-lepesben/) prompt segít így megfogalmazni.
- **Szabályfájl.** Írd le egy fájlba a projekt szabályait: milyen nyelvet és könyvtárakat használ, mihez ne nyúljon. A kódoló agentek ezt minden munkamenet elején beolvassák. Ehhez a [szabályfájl a kódoló AI-nak](/promptok/szabalyfajl-a-kodolo-ai-nak/) prompt ad kész szerkezetet.
- **Tesztek előre.** Ha a modell előbb a tesztet írja meg, és csak utána a kódot, sokkal könnyebb ellenőrizni, hogy azt csinálta-e, amit kértél.
- **Mindig nézd át a változtatást.** Mielőtt elfogadod, olvasd végig, mit módosított. A módszerről bővebben a [haladó kódolás AI-jal](/utmutatok/halado-kodolas-ai-val/) útmutatóban írunk.

## Mikor használd a helyit, és mikor a felhőst?

| Feladat | Helyi modell | Felhős modell |
|---|---|---|
| Kódkiegészítés gépelés közben | Jól működik | Jól működik |
| Egy függvény vagy hibaüzenet magyarázata | Jól működik | Jól működik |
| Kisebb függvény, teszt megírása | Többnyire működik | Megbízhatóbb |
| Több fájlt érintő átalakítás | Gyakran elakad | Erre való |
| Titkos vagy szigorúan céges kód | Az adat nem hagyja el a gépet | Csak ha a cég engedi |

Sokan vegyesen használják: a napi aprómunkát és az érzékeny kódot a helyi modellre bízzák, a nagy, összetett feladatokat a felhős agentre.

## Mire figyelj?

- **Az agent parancsokat futtat a gépeden.** Mindig git alatt dolgozz, és indulás előtt mentsd a munkádat (commit), hogy bármit vissza tudj állítani. Éles adatbázishoz és szerverhez ne adj neki hozzáférést.
- **Ellenőrizd, hogy tényleg helyi modellt futtatsz.** Az Ollama felhős modelljei („cloud” jelzéssel) nem a gépeden futnak.
- **Figyelj a kontextusra.** Ha az eszköz furcsán viselkedik, elfelejti a korábbi utasításokat, vagy félbehagyja a választ, gyakran túl rövid a beállított kontextus.
- **A cég szabályai itt is érvényesek.** A helyi modell önmagában nem jelenti, hogy minden kódot szabad vele feldolgozni. Ha bizonytalan vagy, kérdezd meg a felelőst.
