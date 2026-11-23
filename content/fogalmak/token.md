---
seo_title: "Mi az a token az AI-ban? Egyszerű magyarázat"
summary: "A token a szöveg apró darabja, amellyel a nyelvi modellek dolgoznak. Mitől függ, hány tokenből áll egy szöveg, és miért fontos ez a gyakorlatban."
updated: "2026-11-23"
---
## Egyszerűen

A nyelvi modellek nem betűkben és nem is egész szavakban olvasnak, hanem tokenekben. Egy token lehet egy rövid szó, egy szó darabja vagy egy írásjel. A „kutya” szó lehet egyetlen token, a „legmegszentségteleníthetetlenebb” viszont sok darabra esik szét.

## Miért fontos ez?

- **Korlátok.** A modell egyszerre csak bizonyos mennyiségű tokent tud figyelembe venni (ez a [kontextusablak](/ai-szotar/kontextusablak/)). Ha egy nagyon hosszú dokumentumot töltesz fel, a vége vagy az eleje kieshet.
- **Díjak.** A fejlesztői hozzáférésnél (API) a szolgáltatók tokenenként számláznak, külön a bemenetre és a válaszra.
- **Használati keret.** A chatbotok fizetős csomagjainál a korlátok mögött is részben a tokenszám áll: a hosszú fájlok gyorsabban elfogyasztják a keretet.

## Magyar szöveg és token

A magyar szavak hosszúak és ragozottak, ezért ugyanaz a tartalom magyarul általában több tokenből áll, mint angolul. A gyakorlatban ez ritkán okoz gondot, de egy nagyon hosszú magyar anyagnál hamarabb elérheted a korlátot.

## Mire figyelj?

- **Hosszú anyagnál darabolj.** Egy 200 oldalas dokumentumot inkább fejezetenként dolgoztass fel. Erről szól a [hosszú dokumentum feldolgozása](/utmutatok/hosszu-dokumentum-feldolgozasa/) útmutató.
- **Ne zsúfold tele a promptot.** A fölösleges szöveg is token, és elterelheti a modell figyelmét a lényegről.

## Kapcsolódó

- [Mi a kontextusablak?](/ai-szotar/kontextusablak/)
- [Mi az LLM?](/ai-szotar/llm/)
