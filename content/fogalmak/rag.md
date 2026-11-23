---
seo_title: "Mi az a RAG? Keresésre épülő válaszadás egyszerűen"
summary: "A RAG olyan megoldás, amelyben a rendszer előbb kikeresi a releváns forrásokat, és a modell azok alapján válaszol. Így pontosabb és ellenőrizhető a válasz."
updated: "2026-11-23"
---
## Egyszerűen

A RAG (retrieval-augmented generation, magyarul nagyjából keresésre épülő válaszadás) két lépésből áll. Először a rendszer kikeresi a kérdéshez illő részeket egy dokumentumtárból vagy a webről. Utána ezeket a részeket a kérdéssel együtt átadja a modellnek, és az ezek alapján válaszol.

Így a válasz nem csak a modell „emlékezetén” múlik, hanem friss, konkrét forrásokra támaszkodik, és meg is tudja mutatni, honnan vette.

## Hol találkozol vele?

- **Webes keresés a chatbotokban:** amikor a válasz alatt források jelennek meg.
- **Fájlfeltöltés és projektek:** a chatbot a feltöltött dokumentumaidból keres.
- **Céges tudásbázis-chatbotok:** egy cég belső szabályzataiból, kézikönyveiből válaszol.

## Miért fontos?

Mert csökkenti a [hallucinációt](/ai-szotar/hallucinacio/): ha a modellnek ott van a releváns szöveg, kevésbé kell kitalálnia. Teljesen nem szünteti meg, a keresés is hozhat rossz vagy elavult forrást.

## Mire figyelj?

- **Kérd, hogy idézzen.** „Válaszolj, és idézd szó szerint a részt, amelyre alapozol.” Így gyorsan ellenőrizheted.
- **A forrás minősége számít.** Elavult szabályzatból elavult választ kapsz.

## Kapcsolódó

- [Hosszú dokumentum feldolgozása AI-jal](/utmutatok/hosszu-dokumentum-feldolgozasa/)
- [Mi a knowledge cutoff?](/ai-szotar/knowledge-cutoff/)
