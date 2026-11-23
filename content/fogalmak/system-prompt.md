---
seo_title: "Mi az a system prompt? Állandó utasítás az AI-nak"
summary: "A system prompt háttérutasítás, amely a teljes beszélgetésre megszabja, hogyan viselkedjen a modell. Hol adhatod meg a chatbotokban, és mi kerüljön bele."
updated: "2026-11-23"
---
## Egyszerűen

A system prompt (magyarul nagyjából rendszerutasítás) egy háttérben megadott, állandó utasítás. Nem egy kérdés, hanem a keret: milyen szerepben, milyen hangnemben és milyen szabályok szerint válaszoljon a modell az egész beszélgetés alatt.

A fejlesztők az alkalmazásaikban így állítják be a chatbotot. Te a chatbotokban jellemzően ezeken a helyeken adhatsz meg hasonlót:

- **egyéni utasítások vagy személyre szabás** a beállításokban (minden beszélgetésre érvényes),
- **projektek** utasításai (csak a projekt beszélgetéseire),
- **saját asszisztensek**: GPT-k a ChatGPT-ben, Gemek a Geminiben.

## Példa

> Kisvállalkozás marketingeseként írsz. Mindig tegezve, rövid mondatokban, magyarosan fogalmazz. Kerüld a túlzó jelzőket és az angol kifejezéseket, ha van bevett magyar szó. Ha egy állításhoz adat kellene, és nincs megadva, kérdezz rá, ne találd ki.

Ezt egyszer megadod, és onnantól minden posztnál, levélnél érvényes.

## Mire figyelj?

- **Rövid és konkrét legyen.** Egy oldalnyi szabályból a modell a lényeget is elhagyhatja.
- **Ne mondjon ellent a konkrét kérésnek.** Ha a system prompt rövid szöveget ír elő, egy hosszú elemzésnél külön mondd meg, hogy most kivétel van.
- **Nem titok-széf.** Amit ide írsz, ugyanúgy a szolgáltatóhoz kerül, mint bármi más.

## Kapcsolódó

- [Saját promptkönyvtár építése](/utmutatok/sajat-promptkonyvtar-epitese/)
- [Mi a szerepkiosztás a promptban?](/ai-szotar/szerepkiosztas/)
