---
seo_title: "Képarány AI-képeknél: melyiket mire válaszd"
summary: "A képarány a kép szélességének és magasságának viszonya. Melyik arány kell Instagramra, YouTube-ra, telefonháttérnek, és hogyan add meg a képgenerátornak."
updated: "2026-11-23"
---
## Egyszerűen

A képarány azt mondja meg, milyen alakú a kép: az 1:1 négyzet, a 16:9 széles, fekvő, a 9:16 álló, telefonos. Képgenerálásnál érdemes előre megadni, mert a modell másképp rendezi el a jelenetet egy álló és egy fekvő képen. Utólagos kivágásnál gyakran épp a lényeg esik ki.

## Melyiket mire?

| Hová kell? | Képarány |
|---|---|
| Instagram-poszt | 4:5 vagy 1:1 |
| Story, Reels, TikTok, telefonháttér | 9:16 |
| YouTube-borító, blogfejléc, dia | 16:9 |
| Klasszikus fotó | 3:2 |
| Plakát, álló nyomtatott kép | 2:3 |

## Hogyan add meg?

- **ChatGPT, Gemini:** szavakkal, a prompt végén: „fekvő, 16:9 arányú kép”.
- **Midjourney:** a `--ar` paraméterrel, például `--ar 9:16`. Alapból négyzetes képet ad.

## Mire figyelj?

- **Nyomtatásnál a felbontás is számít,** nem csak az arány. Egy falikép más méretet kíván, mint egy posztkép: erről a [falikép nyomtatásra](/promptok/falikep-nyomtatasra/) prompt szól.
- **Ha szöveg kerül a képre,** kérj üres helyet a megfelelő oldalon.

## Kapcsolódó

- [Képgeneráló prompt felépítése](/utmutatok/kepgeneralo-prompt-felepitese/)
- [Háttér- és mintagenerátor](/hatter-generator/)
