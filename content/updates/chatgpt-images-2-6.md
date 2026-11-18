---
title: "Gyorsabb lett a ChatGPT képgenerálója, és már GIF-et is készít"
seo_title: "ChatGPT Images 2.6: mi változott?"
date: "2026-11-04"
vendor: OpenAI
tool: chatgpt
summary: "Az OpenAI frissítette a ChatGPT képgenerálóját. Az Images 2.6 gyorsabb, szerkesztésnél jobban megőrzi a kép részleteit, és animált GIF-et is tud készíteni."
availability: "Fokozatosan érkezik a ChatGPT-be; az ingyenes csomagban a képek száma korlátozott lehet."
related: [termekfoto-webshopba, kozossegi-poszt-hatterkep, profilkep-sajat-fotobol]
updated: "2026-11-15"
features:
  - name: Gyorsabb generálás
    text: "A frissítés egyik fő ígérete a rövidebb várakozás, ami főleg akkor számít, ha több változatot próbálsz ki egymás után."
  - name: Következetesebb szerkesztés
    text: "Ha egy meglévő képen kérsz módosítást, a modell jobban megtartja azt, amit nem kértél megváltoztatni. Ez a termékfotóknál és a sorozatoknál a legfontosabb."
  - name: Animált GIF
    text: "A ChatGPT-ben már rövid, animált GIF is kérhető, például egy poszthoz vagy hírlevélhez."
  - name: Mentett referenciaképek
    text: "Egy fotót elmenthetsz névvel, és későbbi beszélgetésekben újrafeltöltés nélkül hivatkozhatsz rá, például egy termékre vagy egy visszatérő szereplőre."
  - name: Két változat fejlesztőknek
    text: "Az API-ban két változat jelent meg, Flare és Sunburst néven. Ugyanazon a prompton érdemes összevetni őket sebesség és minőség szerint."
sources:
  - title: "ChatGPT release notes (OpenAI súgó)"
    url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
  - title: "GPT Image szócikk (Wikipedia)"
    url: "https://en.wikipedia.org/wiki/GPT_Image"
  - title: "AI kiadások követője, 2026. november (nocode.mba)"
    url: "https://www.nocode.mba/ai-release-tracker"
  - title: "ChatGPT szócikk, képgenerálás (Wikipedia)"
    url: "https://en.wikipedia.org/wiki/ChatGPT"
---
Frissítette a ChatGPT képgenerálóját az OpenAI. Az Images 2.6 gyorsabban dolgozik, szerkesztéskor jobban megőrzi a kép részleteit, és animált GIF-et is tud készíteni. Az újdonság fokozatosan érkezik meg a felhasználókhoz.

## Hogyan érdemes használni?

A képgeneráló promptjaink változtatás nélkül használhatók. A jobb szerkesztés miatt viszont érdemes kis lépésekben dolgozni: előbb generálj egy alapképet, majd egyesével kérd a módosításokat („a háttér legyen világosabb”, „a termék maradjon ugyanaz”), ahelyett hogy minden változtatásnál újrakezdenéd.

Próbáld ki a [termékfotó](/promptok/termekfoto-webshopba/) vagy a [közösségimédia-háttér](/promptok/kozossegi-poszt-hatterkep/) prompttal. A kész képeken a feliratokat és a márkajelzéseket mindig nézd át, mert a szöveg a képgenerálók gyenge pontja maradt.

## Szerkesztés lépésenként: egy bevált sorrend

A következetesebb szerkesztés akkor érvényesül, ha egyszerre csak egy dolgot kérsz:

1. **Alapkép.** Generáld le a jelenetet a fő témával, minden részletet megnevezve.
2. **Kompozíció.** Ha a kivágás vagy a nézőpont nem jó, ezt javítsd elsőként, mert ez változtat a legtöbbet.
3. **Fény és szín.** „Legyen melegebb a fény, minden más maradjon.”
4. **Apróságok.** Háttérelemek, kiegészítők, egyesével.
5. **Szöveg a képen.** Utoljára, és inkább tedd rá utólag egy képszerkesztőben.

Minden lépésnél írd oda, mi **ne** változzon. Saját fotó átalakításánál ugyanez a módszer, a részleteket a [Saját fotó átalakítása AI-jal](/utmutatok/sajat-foto-atalakitasa-ai-val/) útmutató írja le.

## Mire jó a GIF?

Rövid, hang nélküli mozgásra: egy termék körbefordul, egy logó megjelenik, egy poszt háttere finoman mozog. Hosszabb videóhoz ez nem elég. Hogy a képarányt, a felbontást és a fájlformátumot hogyan add meg, abban a promptjaink alatti Képbeállítások doboz segít, például a [közösségimédia-háttér](/promptok/kozossegi-poszt-hatterkep/) promptnál.
