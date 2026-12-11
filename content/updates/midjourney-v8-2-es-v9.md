---
title: "Megjelent a Midjourney V9: hosszabb promptok, olvasható szöveg és gondolkodó mód"
seo_title: "Midjourney V9: mit tud az új alapértelmezett modell?"
date: "2026-11-11"
vendor: Midjourney
tool: midjourney
summary: "December 9. óta a V9 a Midjourney alapértelmezett modellje: négyszer hosszabb promptot követ, jobban ír szöveget a képre, és 4K-s felskálázót kapott."
availability: "December 9. óta minden Midjourney-előfizetőnél ez az alapértelmezett verzió, a weben és a Discordon is. A szerkesztés, a Pan és a Zoom Out egyelőre a V8.2-es szerkesztőmodellel fut, és a Niji 8 sem érhető el V9-en. A V8.2 továbbra is választható."
related: [portre-kitalalt-szemelyrol, filmes-jelenet, karakterlap-tobb-nezetbol]
updated: "2026-12-11"
features:
  - name: Négyszer hosszabb promptok
    text: "A hivatalos dokumentáció szerint a V9 pontosabban követi a promptot, és az akár négyszer hosszabb lehet, mint a V8.2-ben."
  - name: Szöveg a képen
    text: "A dokumentáció szerint a V9 megbízhatóbban jelenít meg szöveget a képen, hosszabb szövegrészeket is."
  - name: Gondolkodó mód
    text: "A nehezebb, sok elemből álló képekhez bekapcsolható a Thinking mód: a prompt végére írt --thinking paraméterrel vagy a promptsor alatti Image menüben. Hogy mennyivel drágább, a dokumentáció nem írja."
  - name: 4K-s felskálázó
    text: "Az új felskálázó a korábbi Subtle és Creative felskálázót váltja: a normál képet négyszeresére, a HD képet kétszeresére nagyítja, mindkettőt 4096 pixelesre. A dokumentáció szerint a HD kép 2, a 4K-s felskálázás 2,5 perc GPU-időbe kerül."
  - name: Egyirányú mintázat
    text: "Az új --tile x és --tile y paraméterrel csak vízszintesen vagy csak függőlegesen ismétlődő mintázat is kérhető, a sima --tile továbbra is mindkét irányban ismétel."
sources:
  - title: "Version: hivatalos dokumentáció (Midjourney)"
    url: "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version"
  - title: "Midjourney News & Updates (Midjourney)"
    url: "https://www.midjourney.com/updates"
---
December 9. óta a V9 az alapértelmezett modell a Midjourney-ben. Az új alapmodell a cég szerint jóval hosszabb promptokat is követ, megbízhatóbban ír szöveget a képre, és új 4K-s felskálázót, valamint egy gondolkodó módot kapott a nehezebb feladatokhoz.

*Frissítve december 11-én: novemberben még csak azt írtuk, hogy a V9 heteken belül érkezhet. Megjelent, a cikket ennek megfelelően átírtuk.*

## Mi változott?

A legnagyobb újdonság, hogy a V9 jobban érti a hosszú, részletes leírást. A dokumentáció szerint a prompt négyszer hosszabb lehet, mint a V8.2-ben, és a modell pontosabban követi. Ez a magyar felhasználóknak is jó hír: aki eddig rövid kulcsszavakkal próbálkozott, most nyugodtan leírhatja mondatokban, mit szeretne látni.

A másik nagy változás a szöveg. A korábbi verziók a képre írt feliratokat gyakran összekeverték, a V9 a cég szerint hosszabb szövegrészt is megbízhatóan megjelenít. Plakátnál, borítónál, meghívónál ez sok utómunkát spórolhat meg, de a magyar ékezetes betűket mindig ellenőrizd.

A Midjourney közlése szerint a V9 az első modelljük, amelynél a weboldal promptsorában gépelés közben élő előnézet jelenik meg.

## Mire figyelj?

- **A szerkesztés még a régi modellel megy.** A V9-es képek szerkesztése, a Pan és a Zoom Out a dokumentáció szerint a V8.2-es szerkesztőmodellel fut, így a szerkesztett kép már V8.2-es lesz.
- **A Niji 8 kimaradt.** Az anime stílusú Niji 8 nem érhető el V9-en, ahhoz továbbra is a V8.2-es családot kell használni.
- **Számolj a gépidővel.** A HD kép és a 4K-s felskálázás több GPU-időt használ, ez az előfizetésed keretéből fogy.
- **A régi sorozatokhoz maradhatsz V8.2-n.** Ha egy kampány képeinek egységesnek kell lenniük, a prompt végére írt --v 8.2 paraméterrel vagy a beállításokban visszaválthatsz.

## Tesztelj, mielőtt átállsz

Ugyanazt a három promptot futtasd le V9-en és V8.2-n is, például a [portré](/promptok/portre-kitalalt-szemelyrol/), a [filmes jelenet](/promptok/filmes-jelenet/) és a [karakterlap](/promptok/karakterlap-tobb-nezetbol/) mintát. Tíz perc alatt látod, mi lett jobb és mi változott. A [képgeneráló prompt felépítése](/utmutatok/kepgeneralo-prompt-felepitese/) útmutató a hosszabb, mondatos promptokhoz is jó kiindulás.
