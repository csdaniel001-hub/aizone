---
title: "Lokális AI: mire jó a saját gépen futó modell, és mire nem"
seo_title: "Lokális AI: mire jó a saját gépen futó modell?"
summary: "Mikor éri meg a ChatGPT helyett a saját gépeden futtatni egy AI-modellt? Adatvédelem, költség, sebesség, magyar nyelv és a valódi hátrányok, őszintén."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 8
order: 52
related: [hosszu-dokumentum-osszefoglalasa, szerzodes-ertelmezese-kozerthetoen, meeting-jegyzetbol-teendok]
---
A ChatGPT, a Claude és a Gemini a fejlesztő cég szerverein fut: amit beírsz, az elmegy hozzájuk, és onnan jön vissza a válasz. A lokális AI ennek a fordítottja. Letöltesz egy nyílt modellt, és a saját számítógépeden futtatod, internet nélkül is. Amit beírsz, az a gépeden marad.

Ez elsőre minden szempontból jobbnak hangzik. A valóság árnyaltabb: a lokális modell bizonyos feladatokra kiváló, másokra még mindig jóval gyengébb, mint a nagy felhős szolgáltatások. Ez az útmutató abban segít, hogy eldöntsd, neked megéri-e.

## Mit jelent pontosan, hogy „lokális”?

Három dolog kell hozzá:

1. **Egy nyílt súlyú modell.** Ezeket a fejlesztők letölthetővé teszik: ilyen a Google Gemma, az Alibaba Qwen, a Mistral Ministral vagy az OpenAI gpt-oss családja. A „súly” a modell betanított tudása, egy több gigabájtos fájl.
2. **Egy program, amely futtatja.** A legismertebbek az LM Studio (grafikus felület, kezdőknek) és az Ollama (parancssorból is, fejlesztőknek). Mindkettő ingyenes.
3. **Elég memória.** A modellnek bele kell férnie a gép memóriájába, ideális esetben a videokártya saját memóriájába (VRAM). Ezen múlik a legtöbb, erről a [gépigényről szóló útmutató](/utmutatok/lokalis-ai-gepigeny/) részletesen szól.

Ha ez a három megvan, a modell ugyanúgy válaszol, mint egy online AI-chat, csak a te gépeden.

## Mire jó igazán?

**Érzékeny szövegekre, amelyeket nem adnál ki a kezedből.** Ez a legerősebb érv. Egy ügyfélszerződés, egy belső jegyzőkönyv, orvosi lelet, HR-anyag vagy egy még be nem jelentett termék leírása. Ezeket felhős AI-ba sok cégnél tilos bemásolni. Lokálisan nincs ilyen gond, mert az adat nem hagyja el a gépet.

**Ismétlődő, sok darabos munkára.** Száz termékleírás egységesítése, ötszáz vásárlói vélemény címkézése, egy mappányi dokumentum összefoglalása. Felhőben ez előfizetési keretet vagy API-díjat visz el, lokálisan csak áramot.

**Offline helyzetekre.** Vonaton, repülőn, gyenge netű helyen, vagy olyan munkahelyen, ahol a gép nem mehet ki az internetre.

**Kísérletezésre.** Ki akarod próbálni, hogyan működik egy saját fejlesztésű alkalmazás AI-jal, de nem akarsz minden próbánál fizetni. A lokális modell erre ingyenes homokozó.

**Képgenerálásra korlátok nélkül.** A nyílt képmodellekkel annyi képet generálhatsz, amennyit csak akarsz, és a beállításokba is mélyebben beleszólhatsz, mint egy online eszközben. Erről a [képgenerálás saját gépen](/utmutatok/kepgeneralas-sajat-gepen/) útmutató szól.

## A hátrányok, szépítés nélkül

**Gyengébb, mint a legjobb felhős modellek.** Egy otthoni gépen futó modell nem éri el a ChatGPT, a Claude vagy a Gemini legerősebb változatát. Bonyolult érvelésben, hosszú, többlépéses feladatokban és friss tudásban jellemzően elmarad tőlük. Egyszerűbb feladatokra viszont sokszor bőven elég.

**A magyar nyelv kérdéses.** A nyílt modellek többsége elsősorban angolul tanult. A Google szerint például a Gemma 4 több mint 140 nyelven tanult, de a nyelvek között nagy a különbség, és a kisebb modellek magyarul gyakran döcögnek: furcsa ragozás, angolos mondatok, kitalált szavak. Mielőtt egy modellt magyar munkára használnál, teszteld a saját szövegeiden. Az [LM Studio útmutatóban](/utmutatok/lm-studio-telepitese/) leírjuk, hogyan.

**Nincs webes keresés és friss tudás.** A modell csak azt tudja, amit a betanításakor megtanult. Nem nézi meg a mai árfolyamot, és nem tud a múlt heti hírekről.

**Hardver kell hozzá.** Egy régebbi irodai laptopon csak a legkisebb modellek futnak, azok is lassan. A komolyabb modellekhez erős videokártya vagy sok memóriával szerelt Mac kell.

**Te vagy a rendszergazda.** Frissítés, tárhely, beállítások: senki nem csinálja meg helyetted. A modellfájlok egyenként 5-20 GB-osak, gyorsan elfogy a hely.

## Kinek éri meg, és kinek nem?

| Helyzet | Lokális AI? |
|---|---|
| Érzékeny céges vagy személyes iratokkal dolgozol | Igen, ez a fő érv mellette |
| Nagy mennyiségű, egyszerű szöveges feladatod van | Igen, ha van hozzá géped |
| Fejlesztő vagy, és saját alkalmazást építesz | Igen, kísérletezésre ideális |
| Képeket generálnál sokat, saját stílusban | Igen, ha van erős videokártyád |
| A legjobb minőségű magyar szöveg kell | Inkább felhős AI |
| Friss információ, webes keresés kell | Felhős AI |
| Csak egy régi laptopod van | Inkább felhős AI |
| Ritkán használsz AI-t, egyszerű kérdésekre | Felhős AI ingyenes csomagja elég |

Sokaknak a vegyes megoldás a legjobb: a mindennapi munkához felhős AI, az érzékeny iratokhoz és a tömeges feladatokhoz lokális modell.

## A lokális AI sem varázsszer adatvédelemben

Ha lokálisan futtatsz egy modellt, az adat a gépeden marad. Két helyzetben viszont ez nem igaz:

- **Felhős modellek a lokális programban.** Az Ollama például a saját gépen futó modellek mellett felhős modelleket is kínál (ezek nevében általában szerepel a „cloud” szó). Ezek már nem a te gépeden futnak. Mindig nézd meg, melyiket indítod.
- **Bővítmények és összekötések.** Ha a lokális programot webes kereséshez, felhős tárhelyhez vagy más szolgáltatáshoz kötöd, az adat oda is eljuthat.

A céges szabályokat lokális AI mellett is érdemes betartani. Ha a cégnél nincs szabály arra, hogy mit szabad AI-jal feldolgozni, kérdezd meg a felelőst, mielőtt nekiállsz.

## Honnan indulj?

1. Nézd meg, milyen géped van, és mekkora modell fér el rajta: [Milyen gép kell a lokális AI-hoz?](/utmutatok/lokalis-ai-gepigeny/)
2. Ha kezdő vagy, telepítsd az LM Studiót: [LM Studio telepítése lépésről lépésre](/utmutatok/lm-studio-telepitese/)
3. Ha szereted a parancssort, vagy programból használnád: [Ollama és Open WebUI telepítése](/utmutatok/ollama-telepitese/)
4. Válassz modellt: [Melyik modellt töltsd le?](/utmutatok/lokalis-modellek-attekintese/)

## Mire figyelj?

- **Ne várd ugyanazt a minőséget, mint a ChatGPT legjobb modelljétől.** A lokális modell más eszköz, más feladatokra.
- **Magyar szöveget mindig ellenőrizz.** Különösen a kisebb modelleknél gyakori a nyelvtani hiba és a fordításszerű mondat.
- **A tényeket itt is ellenőrizd.** A lokális modell ugyanúgy kitalál dolgokat, mint a felhősek, sőt a kisebbek gyakrabban.
- **Figyelj a licencre.** A legtöbb népszerű modell szabadon használható üzleti célra is, de nem mind. A modell oldalán mindig nézd meg a licencet, mielőtt céges munkára használod. Ez nem jogi tanácsadás.
