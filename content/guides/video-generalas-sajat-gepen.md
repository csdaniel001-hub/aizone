---
title: "Videó generálása a saját gépen: Wan és LTX, reális elvárásokkal"
seo_title: "AI videó saját gépen: Wan 2.2 és LTX ComfyUI-ban"
summary: "Rövid AI-videók otthoni gépen, előfizetés nélkül: milyen kártya kell, melyik nyílt videómodell mire jó, és hogyan készítsd el az első klipet ComfyUI-ban."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 9
order: 59
related: [ai-video-prompt-15-masodperc, rovid-video-forgatokonyve, karakter-illusztracio]
---
A videógenerálás a lokális AI legnehezebb műfaja. Működik, és egyre jobb, de a legtöbb gépet a határáig terheli: egy néhány másodperces klip is perceket vagy tíz perceket vehet igénybe, és a komolyabb modellekhez erős videokártya kell. Ha ezzel tisztában vagy, a saját gépen generált videó remek eszköz kísérletezésre, rövid közösségi tartalmakra, termékbemutató-vázlatokra és animált illusztrációkra.

Ez az útmutató a két legismertebb nyílt videómodell-családot mutatja be, és a ComfyUI-ban vezet végig az első klipen.

## Mi kell hozzá?

- **NVIDIA videokártya**, minél több VRAM-mal. A belépő szint nagyjából 8-12 GB, de 16-24 GB-tal sokkal kényelmesebb. Macen és AMD kártyán is vannak próbálkozások, de ott sokkal több a beállítás és lassabb a generálás.
- **ComfyUI.** Ha még nincs telepítve, a [képgenerálás saját gépen](/utmutatok/kepgeneralas-sajat-gepen/) útmutató első lépése végigvezet rajta.
- **Sok tárhely:** egy videómodell a kiegészítőivel 20-60 GB is lehet.
- **Türelem.** Komolyan: az első próbáknál a beállítások keresése több időt visz el, mint maga a generálás.

## A két modellcsalád

### Wan 2.2 (Alibaba)

- **Licenc:** Apache 2.0, üzleti célra is használható.
- **Változatok:** a nagyobb, 14 milliárdos modellek szövegből vagy képből készítenek videót, és sok memóriát kérnek. A kisebb **TI2V-5B** szövegből és képből is dolgozik, 720p felbontásban, 24 képkocka/másodperccel.
- **Gépigény:** a ComfyUI dokumentációja szerint az 5B-s változat a ComfyUI beépített memóriakezelésével 8 GB VRAM-on is elfut. Az Alibaba közlése szerint egy RTX 4090-es kártyán egy 5 másodperces, 720p-s videót 9 percen belül készít el.
- **Kinek érdemes kipróbálni:** kezdésnek, közepes kártyával.

### LTX-2 család (Lightricks)

- **Licenc:** saját LTX-2 közösségi licenc. A ComfyUI összefoglalója szerint 10 millió dollár éves árbevétel alatti cégeknek ingyenesen használható üzleti célra is, és a kimeneten nincs vízjel. Céges használat előtt olvasd el a teljes licencet.
- **Mit tud:** egyetlen menetben készít videót és hozzá illő hangot (zene, effekt, beszéd). Az NVIDIA leírása szerint akár 4K felbontásban, 50 képkocka/másodperccel, 20 másodperces klipekig.
- **Gépigény:** a nagyobb modell teljes pontossággal 32 GB VRAM-ot kér. Tömörített (FP8 vagy GGUF) változatai erősebb otthoni kártyákon is futnak.
- **Változatok:** a család gyorsan fejlődik, az egyik legújabb tagja az LTX-2.5, amelyet a ComfyUI a megjelenés napjától támogat.
- **Kinek érdemes kipróbálni:** erősebb kártyával, ha hang is kell a videóhoz.

## 1. Az első klip Wan 2.2-vel

1. Frissítsd a ComfyUI-t a legújabb verzióra. A videós sablonok gyakran újabb verziót igényelnek.
2. Nyisd meg a sablonok böngészőjét (Templates), és keress rá: **Wan2.2 5B**.
3. Ha a sablonhoz hiányzik modellfájl, a ComfyUI jelzi, és felkínálja a letöltését. Ha nem, a ComfyUI dokumentációjának Wan 2.2 oldaláról töltsd le, és tedd a megadott mappákba, majd indítsd újra a programot.
4. Írd át a promptot a szöveges dobozban.
5. **Első próbának állíts be alacsony felbontást és rövid hosszt.** Így néhány perc alatt kiderül, hogy működik-e, és nem fél órát vársz egy hibás beállításra.
6. Indítsd a generálást. A kész videó a ComfyUI `output` mappájába kerül.

Ha az első próba működik, emeld fokozatosan a felbontást és a hosszt, és figyeld, mennyi ideig tart.

## 2. Hogyan írj videópromptot?

A videóprompt annyiban más, mint a képprompt, hogy a mozgást is le kell írnod: mi mozog, merre, milyen tempóban, és mit csinál a kamera. Egy példa:

```prompt
A steaming cup of coffee on a wooden table by a window, morning sunlight, the camera slowly pushes in toward the cup, steam drifts upward, soft background with gently moving curtains, calm and warm atmosphere, realistic
```

Néhány bevált szabály:

- **Egy jelenet, egy mozgás.** Több esemény egy rövid klipben ritkán sikerül.
- **A kamera mozgását külön írd le:** lassú ráközelítés, oldalazás, álló kamera.
- **Angolul pontosabb.** A videómodellek is elsősorban angol leírásokon tanultak.
- **Képből videó gyakran jobb.** Ha egy jó állóképből indulsz (akár a saját gépen generáltból), a modellnek csak a mozgást kell kitalálnia, és az eredmény kiszámíthatóbb.

Kész szerkezetet ad ehhez az [AI videóprompt 15 másodpercre](/promptok/ai-video-prompt-15-masodperc/) prompt, a teljes jelenetek megtervezéséhez pedig a [rövid videó forgatókönyve](/promptok/rovid-video-forgatokonyve/).

## 3. Reális elvárások

- **Rövid klipek.** Néhány másodperces jelenetekben gondolkodj. Hosszabb videót több klipből vágj össze.
- **Hibák.** Kezek, arcok, szövegek, fizika: a helyi videómodellek gyakran hibáznak. Ugyanarra a promptra többször generálj, és válogass.
- **Idő.** Egy erős kártyán is perceket vesz igénybe egy klip, gyengébb kártyán akár fél órát.
- **Áram és hő.** A videógenerálás hosszan, teljes terheléssel járatja a videokártyát. Figyelj a gép szellőzésére.

## Mire figyelj?

- **Valós személyről ne készíts videót a beleegyezése nélkül.** Ez etikai és jogi kockázat. Az EU AI-rendeletének átláthatósági szabályai 2026. augusztus 2. óta alkalmazandók: a valósághűnek tűnő, AI-jal készült vagy módosított videót (deepfake) jelölni kell. Ez nem jogi tanácsadás.
- **Védett karaktert és márkát ne generálj.** A saját gépen ugyanúgy érvényesek a szerzői jogi szabályok.
- **A licencet nézd meg felhasználás előtt.** A Wan 2.2 Apache 2.0 licencű, az LTX-2 családnak saját licence van, árbevételi határral.
- **Csak megbízható bővítményt telepíts.** A videós munkafolyamatokhoz sokszor külső ComfyUI-bővítmény kell. Ezek kódot futtatnak a gépeden, ezért csak ismert, sokak által használt bővítményt tegyél fel.
