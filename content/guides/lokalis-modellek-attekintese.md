---
title: "Melyik modellt töltsd le? A nyílt AI-modellcsaládok röviden"
seo_title: "Lokális AI-modellek: Gemma, Qwen, gpt-oss, Ministral"
summary: "Gemma 4, Qwen3.8, gpt-oss és Ministral 3: méretek, gépigény, licenc és képességek egy helyen, rangsor nélkül, hogy a géped és a feladatod alapján válassz."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 9
order: 56
related: [hosszu-dokumentum-osszefoglalasa, ai-irta-kod-magyarazata, szerzodes-ertelmezese-kozerthetoen]
---
A nyílt modellek világában havonta jelenik meg valami új, és minden listán más a „legjobb”. Ez az útmutató szándékosan nem rangsorol. Ami az egyik feladatra a legjobb, a másikra gyenge, és a magyar nyelvű teljesítményről amúgy sincs megbízható, független összehasonlítás. Ehelyett bemutatjuk a 2026 novemberében legelterjedtebb modellcsaládokat: ki készítette, milyen méretekben érhető el, mennyi memória kell hozzá, mit tud, és milyen licenccel használhatod.

A választásban két kérdés dönt: mekkora modell fér el a gépeden (ehhez a [gépigényről szóló útmutató](/utmutatok/lokalis-ai-gepigeny/) segít), és mire használnád.

## Két fogalom, mielőtt választasz

**Gondolkodó mód (thinking).** Több újabb modell a válasz előtt „végiggondolja” a feladatot, és ezt a gondolatmenetet meg is mutatja. Bonyolult feladatokon pontosabb, de lassabb, és több szöveget ír. Egyszerű kérdéseknél érdemes kikapcsolni, ha a modell engedi.

**Szakértőkeverék (MoE).** Egyes modellek, például a Gemma 4 26B, sok „szakértő” részből állnak, de egy-egy szónál csak néhány dolgozik közülük. A 26B-s Gemma 4 egyszerre nagyjából 4 milliárd paramétert használ. Ettől gyorsabb, mint egy ugyanekkora hagyományos modell, de memóriából ugyanannyit kér, mert az egésznek be kell töltődnie.

## A modellcsaládok, betűrendben

### Gemma 4 (Google)

- **Megjelenés:** 2026. április, azóta bővült.
- **Méretek:** E2B és E4B (telefonra, gyengébb laptopra), 12B, 26B (szakértőkeverék) és 31B.
- **Letöltési méret az Ollamában:** a 12B nagyjából 7,6 GB, a 26B 18 GB, a 31B 20 GB.
- **Mit tud:** szöveget és képet is értelmez, a két legkisebb változat hangbemenetet is. A Google szerint több mint 140 nyelven tanult.
- **Licenc:** Apache 2.0, üzleti célra is szabadon használható.
- **Kinek érdemes kipróbálni:** annak, aki képeket, dokumentumfotókat is elemezne, vagy több méret közül szeretne a géphez igazodva választani.
- **Ollama:** `ollama run gemma4:12b` (a méretet a kettőspont után adod meg)

### gpt-oss (OpenAI)

- **Megjelenés:** 2025. augusztus.
- **Méretek:** 20B és 120B (mindkettő szakértőkeverék).
- **Gépigény:** a fejlesztő szerint a 20B 16 GB memóriában fut. A 120B egy 80 GB-os szerverkártyára készült, otthoni gépre nem való.
- **Mit tud:** csak szöveget kezel, képet nem. Gondolkodó modell, az OpenAI leírása szerint az érvelés mélysége (alacsony, közepes, magas) állítható.
- **Licenc:** Apache 2.0.
- **Kinek érdemes kipróbálni:** 16 GB-os géppel rendelkezőknek, akiknek érvelős, több lépéses szöveges feladataik vannak.
- **Ollama:** `ollama run gpt-oss:20b`

### Ministral 3 (Mistral AI)

- **Megjelenés:** 2025. december. A Mistral francia cég, ez egyeseknek szempont lehet.
- **Méretek:** 3B, 8B és 14B, mindegyikből alap, utasításkövető és gondolkodó változat.
- **Letöltési méret az Ollamában:** a 8B nagyjából 6 GB.
- **Mit tud:** szöveget és képet is értelmez. Az Ollama oldala szerint a kontextusa 256 ezer token.
- **Licenc:** Apache 2.0.
- **Kinek érdemes kipróbálni:** szerényebb gépre, 8-12 GB memóriához. A 3B-s változat gyengébb laptopon is elfut.
- **Ollama:** `ollama run ministral-3:8b`

### Qwen3.8 (Alibaba)

- **Megjelenés:** 2026 nyara. A Qwen-család régebbi tagjai (Qwen3, Qwen3.5, Qwen3.6) kisebb méretekben is elérhetők.
- **Méret:** 27B.
- **Letöltési méret az Ollamában:** nagyjából 18 GB, vagyis 24 GB VRAM vagy 32 GB-os Mac kell hozzá kényelmesen.
- **Mit tud:** szöveget, képet és videót is értelmez, eszközöket tud hívni (ez programozásnál és agenteknél fontos), és gondolkodó módja van, amely alapból be van kapcsolva, de kérésenként kikapcsolható.
- **Licenc:** Apache 2.0.
- **Kinek érdemes kipróbálni:** erősebb géppel rendelkezőknek, főleg programozáshoz és hosszabb, összetett feladatokhoz.
- **Ollama:** `ollama run qwen3.8:27b`

## Akikről még hallani fogsz

- **Llama (Meta).** Régóta népszerű család. A régebbi, kisebb Llama modellek ma is mindenhol elérhetők, az újabb Llama 4 viszont olyan nagy, hogy otthoni gépre nem való. A licence saját Meta-licenc, nem Apache 2.0, ezért céges használat előtt olvasd el.
- **DeepSeek.** A kínai fejlesztő nagy modelljei szerverre készültek. Kisebb, „desztillált” változatok is keringenek belőlük, ezeknél mindig nézd meg, ki készítette és milyen licenccel.
- **Phi (Microsoft).** Kis modellek, gyenge géphez.

## Hogyan válassz feladat szerint?

| Mire használnád | Mire figyelj a választásnál |
|---|---|
| Egyszerű szövegmunka gyengébb gépen | Kisebb modell (3-8B), például Ministral 3 vagy Gemma 4 E4B |
| Képek, dokumentumfotók elemzése | Képbemenetet tudó modell: Gemma 4, Ministral 3 vagy Qwen3.8 |
| Hosszú dokumentumok | Nagy kontextusú modell, és állítsd is be a kontextust (ez memóriát kér) |
| Programozás | Eszközhívást tudó, nagyobb modell. Erről a [programozás helyi AI-jal](/utmutatok/programozas-lokalis-ai-val/) útmutató szól |
| Céges, üzleti használat | Apache 2.0 vagy más, üzleti használatot kifejezetten engedő licenc |
| Magyar szöveg | Csak saját tesztelés után. A próbákat az [LM Studio útmutatóban](/utmutatok/lm-studio-telepitese/) írtuk le |

A legjobb módszer: tölts le két-három, a gépedre illő modellt, add fel nekik ugyanazt a három-négy valódi feladatot a saját munkádból, és nézd meg, melyik válaszai tetszenek. Fél óra, és a saját igényeid szerint döntöttél, nem egy angol nyelvű lista alapján.

## Honnan töltsd le?

- **LM Studióban** a Discover fülön keress rá a modell nevére.
- **Ollamában** az ollama.com modellkönyvtárában találod, a fenti parancsokkal indíthatod.
- **Közvetlenül a Hugging Face-ről** is letölthetők a modellek, ott a fejlesztők hivatalos oldalait keresd (például google, Qwen, openai, mistralai). Sok a mások által átcsomagolt változat: ezeknél nem mindig tudni, mit módosítottak rajtuk.

## Mire figyelj?

- **A lista gyorsan elavul.** Ez az útmutató 2026 novemberi állapotot mutat. Új modellnél a fejlesztő hivatalos oldalán nézd meg a méretet, a licencet és a gépigényt.
- **A „legjobb modell” listák gyakran reklámok.** Sok rangsor angol nyelvű teszteken alapul, és nem mond semmit a magyar teljesítményről.
- **Hivatalos forrásból tölts le.** Az ismeretlen feltöltők átcsomagolt modelljeit kerüld, vagy legalább nézd meg, ki készítette.
- **A licencet céges használat előtt mindig ellenőrizd.** A fent bemutatott négy család Apache 2.0 licencű, de egy átcsomagolt vagy továbbtanított változatnál ez eltérhet. Ez nem jogi tanácsadás.
