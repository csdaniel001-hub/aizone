---
seo_title: "Negatív prompt: így mondd meg, mi ne legyen a képen"
summary: "A negatív prompt az a rész, amely megmondja, mi ne kerüljön a képre vagy a válaszba. Hogyan add meg chatbotban, Midjourney-ben, és mire figyelj."
updated: "2026-11-23"
---
## Egyszerűen

A negatív prompt (tiltólista) azt sorolja fel, amit nem szeretnél látni: feliratot, logót, vízjelet, fölösleges embereket, eltorzult kezet. Szöveges feladatnál is működik: „ne használj szakzsargont”, „ne írj bevezetőt”.

## Hogyan add meg?

- **Chatbotba épített képgenerátorban** (ChatGPT, Gemini) egyszerűen írd a prompt végére: „Ne legyen a képen felirat, logó vagy más ember.”
- **Midjourney-ben** a `--no` paraméterrel: `--no text, logo, people`.
- **Saját gépen futó képgenerátoroknál** sokszor külön mező van rá.

## Fontos csapda

Midjourney-ben ne a prompt szövegébe írd, hogy „no text”: a modell a „text” szót is a kép elemének veheti, és épp behozza a feliratot. Ott a `--no` paraméter a helyes út.

## Példa

> Valósághű termékfotó: fehér kerámiabögre világos fa asztalon, lágy nappali fény, 4:5 arányú álló kép. Ne legyen rajta felirat, logó, más tárgy vagy kéz.

## Mire figyelj?

- **Rövid lista, a tényleges hibákra.** Ha húsz dolgot tiltasz, a modell figyelme szétszóródik.
- **Pozitívan is mondd meg, mit kérsz.** A „ne legyen sötét” helyett jobb a „világos, nappali fény”.

## Kapcsolódó

- [Képgeneráló prompt felépítése](/utmutatok/kepgeneralo-prompt-felepitese/)
- [Midjourney használata kezdőknek](/utmutatok/midjourney-hasznalata/)
