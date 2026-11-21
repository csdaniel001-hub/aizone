---
title: "Milyen gép kell a lokális AI-hoz? VRAM, RAM, Mac vagy PC"
seo_title: "Lokális AI gépigény: mennyi VRAM és RAM kell?"
summary: "Mekkora modell fut a gépeden, és milyen gyorsan? VRAM, RAM, kvantálás és kontextus közérthetően, memóriánként csoportosított modellpéldákkal."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 9
order: 53
related: [hosszu-dokumentum-osszefoglalasa, email-lanc-osszefoglalasa, ai-irta-kod-magyarazata]
---
A lokális AI-nál egyetlen kérdés dönt el szinte mindent: belefér-e a modell a géped memóriájába. Ha belefér, gyors és használható. Ha nem, vagy el sem indul, vagy olyan lassú, hogy nem lesz kedved használni. Ez az útmutató megmutatja, hogyan számold ki, mi fut a gépeden, mielőtt bármit letöltenél.

## 1. Nézd meg, mid van

**Windowson:** nyisd meg a Feladatkezelőt (Ctrl + Shift + Esc), és válaszd a Teljesítmény fület. A GPU résznél keresd a dedikált GPU-memóriát: ez a videokártyád saját memóriája, a VRAM. A Memória résznél látod a rendszermemóriát (RAM).

**Macen:** az Apple menüben válaszd az Erről a Macről pontot. Itt látod a chipet (M1, M2, M3, M4 vagy újabb) és a memóriát. Az Apple chipes Macen a rendszer és a grafikus rész közös memóriát használ, ezért ott ez az egy szám számít.

Ha a Windowsos gépedben nincs külön videokártya (csak a processzorba épített grafika), a modellek a processzoron és a rendszermemóriában futnak. Ez működik, de jóval lassabb.

## 2. A legfontosabb fogalmak, röviden

**VRAM.** A videokártya saját, nagyon gyors memóriája. A modell akkor fut gyorsan, ha teljes egészében ide befér. Ha nem fér be, a program egy részét a lassabb rendszermemóriába teszi, és a sebesség drasztikusan esik.

**Paraméterszám (B).** A modell neve mellett látod, például 8B vagy 27B. A B milliárdot jelent: ennyi „beállítást” tanult a modell. Nagyobb szám általában okosabb, de több memóriát kérő modellt jelent.

**Kvantálás.** A modell tömörítése: a beállításait kevesebb biten tárolják, így kisebb lesz a fájl, és kevesebb memória kell hozzá. A fájlnevekben ilyesmit látsz: Q4_K_M, Q8_0. Minél kisebb a szám, annál kisebb a fájl, és annál többet veszít a minőségből. A Q4 körüli változatok a megszokott kompromisszum otthoni gépeken.

**Kontextus.** Ennyi szöveget lát egyszerre a modell: a kérdésed, a bemásolt anyag és a beszélgetés eddigi része. A hosszabb kontextus is memóriát kér, a modell fájlján felül. Az Ollama ezért alapból a VRAM-hoz igazítja: a dokumentációja szerint 24 GB alatti VRAM-nál 4 ezer token az alapérték, 24 és 48 GB között 32 ezer, fölötte 256 ezer. Programozáshoz és hosszú dokumentumokhoz ennél többet érdemes beállítani, de akkor a memóriaigény is nő.

## 3. A számolás, egyszerűen

Egy jó ökölszabály:

> **szükséges memória ≈ a modellfájl mérete + 1-2 GB a kontextusnak és a programnak**

Ha hosszú dokumentumokkal dolgozol, számolj több tartalékkal. A modellfájl méretét az LM Studio és az Ollama is kiírja a letöltés előtt.

Példa: a Google Gemma 4 modelljének 12B-s változata az Ollama oldalán nagyjából 7,6 GB. Egy 12 GB VRAM-os kártyán kényelmesen fut, rövid kontextussal egy 8 GB-oson is elindul, de ott már szűkös.

## 4. Mi fér el a gépeden?

Az alábbi példák az Ollama könyvtárában jelzett letöltési méretekből indulnak ki, a szokásos, Q4 körüli tömörítéssel. Ezek tájékoztató értékek: a programverziótól és a beállított kontextustól függően eltérhetnek. A memória itt a videokártya VRAM-ját jelenti, Apple chipes Macen a teljes memóriát.

| Memória | Mire elég | Példamodellek (letöltési méret) |
|---|---|---|
| 8 GB | Kisebb modellek, egyszerű feladatok: összefoglalás, átfogalmazás, rövid kérdések | Ministral 3 3B és 8B (a 8B kb. 6 GB) |
| 12 GB | A „kis, de komolyan vehető” kategória | Gemma 4 12B (kb. 7,6 GB), Ministral 3 14B |
| 16 GB | Erősebb általános modellek, hosszabb szövegek | OpenAI gpt-oss-20b (a fejlesztő szerint 16 GB memóriában fut) |
| 24 GB | A legjobb, otthon még kényelmesen futtatható modellek | Qwen3.8 27B (kb. 18 GB), Gemma 4 26B (kb. 18 GB), Gemma 4 31B (kb. 20 GB) |
| 48 GB vagy több | Ugyanezek hosszú kontextussal, vagy nagyobb modellek | Nagy modellek tömörített változatai |

A még nagyobb modellek, például a gpt-oss-120b, a fejlesztő szerint egy 80 GB-os szerverkártyára készültek. Otthoni gépre ezek nem valók.

A modellcsaládokról a [melyik modellt töltsd le](/utmutatok/lokalis-modellek-attekintese/) útmutató szól részletesebben.

## 5. Mac vagy PC?

**Apple chipes Mac (M1 vagy újabb).** A közös memória miatt egy 32 vagy 64 GB-os Mac olyan modelleket is elbír, amelyekhez PC-n drága videokártya kellene. A rendszer viszont a memória egy részét magának tartja, ezért egy 16 GB-os Macen a nagyjából 10 GB-os modellek a reális határ. Az LM Studio legalább 16 GB memóriát ajánl Macre, macOS 14 vagy újabb rendszerrel.

**Windowsos PC NVIDIA videokártyával.** Ezzel van a legkevesebb gond: szinte minden program és modell elsőként erre készül. Itt a kártya VRAM-ja a döntő, nem a rendszermemória.

**AMD vagy Intel videokártya.** Működhet, és egyre jobb a támogatása, de több a beállítás, és nem minden program kezeli egyformán jól. Vásárlás előtt nézd meg, hogy a használni kívánt program támogatja-e a kártyádat.

**Videokártya nélküli laptop.** A legkisebb modellek elfutnak a processzoron is, de lassan. Kipróbálásra jó, napi munkára ritkán.

Az LM Studio Windowson legalább 16 GB rendszermemóriát és 4 GB VRAM-ot ajánl, a processzornak pedig támogatnia kell az AVX2 utasításkészletet. A legtöbb újabb processzor ilyen, de egyes olcsóbb típusoknál érdemes utánanézni.

## 6. Mennyire lesz gyors?

A sebességet szóban, tokenben mérik: egy token nagyjából egy szótöredék. Ha a modell teljesen befér a VRAM-ba, a válasz folyamatosan, olvasási tempóban vagy gyorsabban jön. Ha a modell egy része kilóg a rendszermemóriába, a válasz szinte szavanként csöpög.

Az Ollamánál az `ollama ps` parancs megmutatja, hol fut a betöltött modell: teljesen a videokártyán, vagy megosztva a processzorral. Ha megosztva fut, válassz kisebb modellt vagy erősebb tömörítést, esetleg csökkentsd a kontextust.

## 7. Ha most vennél gépet

- **Szöveges AI-hoz** a VRAM mérete a legfontosabb, nem a kártya nyers ereje. Egy több memóriás, de lassabb kártya sokszor jobb választás, mint egy gyorsabb, kevés memóriás.
- **Képgeneráláshoz** NVIDIA kártya és legalább 12 GB VRAM ajánlott. A [képgenerálás saját gépen](/utmutatok/kepgeneralas-sajat-gepen/) útmutatóban modellenként leírjuk, mennyi kell.
- **Videógeneráláshoz** a legtöbb kell: a komolyabb modellekhez 16-24 GB VRAM. Erről a [videó saját gépen](/utmutatok/video-generalas-sajat-gepen/) útmutató szól.
- **Tárhely:** egy-egy modell 5-20 GB, egy képmodell a kiegészítőivel könnyen 20-30 GB. Legalább 100 GB szabad hely legyen egy gyors SSD-n.

Mielőtt pénzt költesz, próbáld ki a meglévő gépeden egy kisebb modellel. Lehet, hogy a feladataidhoz az is elég.

## Mire figyelj?

- **A táblázat értékei tájékoztatók.** A pontos memóriaigény a programon, a tömörítésen és a kontextuson múlik. A letöltés előtt mindig nézd meg a program által kiírt méretet.
- **Ne töltsd le rögtön a legnagyobb modellt.** Kezdd kisebbel, és lépj feljebb, ha a gép bírja.
- **Laptopon figyelj a hőre és az akkura.** A modell futtatása erősen terheli a gépet: töltőn használd, és ne takard le a szellőzőket.
- **A tárhely gyorsan fogy.** A nem használt modelleket töröld: az LM Studióban a modellek listájából, az Ollamánál az `ollama rm modellnév` paranccsal.
