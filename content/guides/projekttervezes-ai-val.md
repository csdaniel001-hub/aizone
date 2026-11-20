---
title: "Projekttervezés AI-jal: az ötlettől a kockázati naplóig"
seo_title: "Projekttervezés AI-jal: charter, RACI, kockázat"
summary: "Alapító dokumentum, felelősségi mátrix, kockázati napló és kapacitásterv AI-jal: milyen sorrendben készítsd el, és hogyan maradjanak élő eszközök."
date: "2026-11-20"
updated: "2026-11-20"
minutes: 8
order: 30
related: [projektalapito-dokumentum, raci-felelossegi-matrix, projekt-kockazati-naplo, eroforras-es-kapacitasterv]
---
A projektek ritkán buknak el azon, hogy a csapat nem dolgozik eleget. Sokkal gyakoribb, hogy nem volt leírva, mi része a feladatnak és mi nem. Az is gyakori, hogy két ember hitte magáról, hogy ő dönt, vagy hogy valaki már hetekkel előre látta a bajt, de nem volt hol jeleznie.

A projektmenedzsment klasszikus dokumentumai pont ezekre valók. Az AI-jal az elkészítésük órák helyett percek. A gondolkodást viszont nem spórolja meg, és ez így van jól: az AI vázat és kérdéseket ad, a döntéseket neked kell meghoznod.

Az alábbi négy lépés egy közepes projektre szól, például egy irodaköltözésre, egy webshop indítására vagy egy belső rendszer bevezetésére.

## 1. Alapító dokumentum: mi ez a projekt, és mi nem

Kezdd egyetlen oldallal. A [projektalapító dokumentum](/promptok/projektalapito-dokumentum/) prompt egy laza ötletből vagy megbízásból ezeket készíti el:

- a célt és az üzleti indokot;
- a hatókört és azt, ami nincs benne;
- a mérhető sikerkritériumokat;
- a mérföldköveket, a keretet és a szerepeket.

A legértékesebb része a végén van: azoknak a pontoknak a listája, amelyeket a leírásodból nem tudott kitölteni. **Ez lesz az indítómegbeszélés napirendje.**

**Példa.** Egy kereskedelmi cég a papíralapú látogatási jelentéseket mobilos űrlapra akarta cserélni. Az alapító dokumentum kimondta, hogy a CRM bevezetése nem része a projektnek. Ez a mondat később két hétnyi vitát spórolt meg, amikor felmerült, hogy „ha már úgyis csináljuk…”.

## 2. Felelősségi mátrix: ki dönt miről

A [RACI felelősségi mátrix](/promptok/raci-felelossegi-matrix/) minden feladatnál megmondja, ki végzi (R), ki felel érte és hagyja jóvá (A), kit kell megkérdezni (C) és kit tájékoztatni (I). A szabály egyszerű: **soronként pontosan egy A.**

Akkor érdemes elkészíteni, ha már van súrlódás, vagy ha várható. A prompt rámutat a gazdátlan feladatokra és arra is, ha túl sok embert kell megkérdezni egy döntés előtt. A mátrixot ne felülről küldd ki: egy fél órás megbeszélésen véglegesítsétek közösen.

## 3. Kockázati napló: mi romolhat el, és miből látszik időben

A [kockázati napló](/promptok/projekt-kockazati-naplo/) prompt legfeljebb tíz konkrét kockázatot gyűjt össze, „ha ez történik, akkor ez lesz” formában. Mindegyikhez valószínűséget és hatást rendel, és megmondja, mi a megelőzés, mi a vészterv, és mi a korai jelzés.

A korai jelzés a lényeg. Az irodaköltözés példájában ez így szólt: „ha január 20-ig nincs írásos bekötési időpont az internetre”. Ez egy dátum és egy feltétel, amit bárki ellenőrizhet. Nem kell megvárni, hogy a költözés utáni hétfőn kiderüljön, hogy nincs net.

Tűzd be a naplót minden státuszmegbeszélés napirendjére. Egy kockázati napló, amit senki nem frissít, rosszabb, mint ha nem lenne, mert hamis biztonságérzetet ad.

## 4. Kapacitásterv: elég ember jut rá?

Ha a csapat egyszerre több projekten dolgozik, a [kapacitásterv](/promptok/eroforras-es-kapacitasterv/) prompt kiszámolja, mennyi idő marad valójában a projektmunkára. Levonja a szabadságot, az ügyeletet és a megbeszéléseket, és 80%-os kihasználtsággal tervez, nem 100%-kal. Ezután összeveti az igénnyel, és ha hiány van, három forgatókönyvet ad: átütemezés, a hatókör szűkítése vagy külső segítség. Mindegyiknél leírja, mivel jár.

Ez a vezetőségnek szóló legerősebb érv: nem azt mondod, hogy „sok a munka”, hanem azt, hogy „329 óra hiányzik, és ez a három lehetőség van”.

## Mire figyelj?

- Az órabecsléseket, a dátumokat és a költségeket a csapattól és a megbízótól kérd, ne az AI-tól. Ha a modell kitöltött egy számot, amit nem adtál meg, töröld.
- A dokumentumok akkor érnek valamit, ha élnek. Kevesebb, de frissen tartott dokumentum többet ér, mint egy vastag mappa.
- Kis projektnél ne csináld meg mind a négyet. Egy egyoldalas alapító dokumentum és egy rövid kockázati lista gyakran elég.
- Ügyfél- vagy dolgozói adatot ne írj a promptokba; a szerepkör (például „területi értékesítő”) elég.
