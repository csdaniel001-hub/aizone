---
seo_title: "Mi a paraméter az AI-ban? Két jelentés röviden"
summary: "A paraméter képgenerálásnál a promptot kiegészítő beállítás, a modelleknél pedig a betanított belső érték. Mit jelent a kettő, és melyik mikor számít."
updated: "2026-11-23"
---
## Két jelentés

**1. Képgenerálásnál:** a promptot kiegészítő beállítás. A Midjourney-ben ezeket két kötőjellel a prompt végére írod: `--ar 16:9` (képarány), `--no text` (kizárás), `--s 250` (stilizáltság). A chatbotokba épített generátoroknál ugyanezt szavakkal adod meg.

**2. A modelleknél:** a modell belső, betanítás során beállított értékei. Amikor azt olvasod, hogy egy modell „70 milliárd paraméteres”, ennyi ilyen számot tartalmaz. Általában a nagyobb modell többet tud, de lassabb és több gépet igényel.

## Mikor számít neked?

- **Képgenerálásnál mindig:** a képarány és a kizárások sok újragenerálást spórolnak meg. A legfontosabb Midjourney-paramétereket a [Midjourney használata](/utmutatok/midjourney-hasznalata/) útmutatóban soroltuk fel.
- **Saját gépen futó AI-nál:** a paraméterszám határozza meg, elfut-e a modell a gépeden. Erről szól a [helyi AI gépigényéről](/utmutatok/lokalis-ai-gepigeny/) szóló útmutató.
- **Chatbot használatánál alig:** ott a szolgáltató választja ki a modellt.

## Kapcsolódó

- [Mi a temperature?](/ai-szotar/temperature/)
- [Mi a képarány?](/ai-szotar/keparany/)
