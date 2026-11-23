---
seo_title: "Mi az a few-shot prompting? Magyarázat példákkal"
summary: "A few-shot prompting azt jelenti, hogy egy-két mintát is adsz a modellnek arról, milyen eredményt vársz. A leggyorsabb út ahhoz, hogy a saját hangodon írjon."
updated: "2026-11-23"
---
## Egyszerűen

A few-shot prompting (szó szerint „néhány példás” promptolás) azt jelenti, hogy a feladat mellé egy-két kész mintát is adsz. A modell nem csak a leírásodból, hanem a példák stílusából, hosszából és szerkezetéből is tanul, és ahhoz igazítja a választ.

Ha nincs példa, azt zero-shotnak hívják; egy példánál one-shotról beszélnek.

## Példa

> Írj Instagram-posztot az új termékünkről, a lenti két korábbi posztunk stílusában.
>
> 1. minta: „Hétfő reggel, kávé, és végre itt a tavaszi kollekció. Nem kiabálunk, csak megmutatjuk. Link a bióban.”
>
> 2. minta: „Kézzel varrjuk, lassan, mert így szeretjük. Ma a len táskák kerültek polcra.”
>
> Az új termék: kézzel festett kerámia bögre, őszi színekben.

A minták hangneme (rövid, csendes, kicsit személyes) sokkal pontosabban átjön, mint ha csak annyit írnál: „legyen barátságos”.

## Mire figyelj?

- **A példák számítanak, nem a magyarázat.** Ha a mintáid hosszúak, a válasz is hosszú lesz.
- **Két-három jó példa elég.** Ennél több ritkán javít, viszont hosszabb lesz a prompt.
- **A modell másolhatja is a mintát.** Ha túlságosan hasonló a kimenet, kérd, hogy csak a stílust vegye át, a szerkezetet ne.

## Kapcsolódó

- [Így írj jó promptot](/utmutatok/jo-prompt-irasa/)
- [Mi a system prompt?](/ai-szotar/system-prompt/)
