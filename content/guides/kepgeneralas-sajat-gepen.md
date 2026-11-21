---
title: "Képgenerálás a saját gépen: ComfyUI és FLUX.2 klein telepítése"
seo_title: "Képgenerálás saját gépen: ComfyUI és FLUX.2 klein"
summary: "Korlátlan képgenerálás előfizetés nélkül: így telepítsd a ComfyUI-t, töltsd le az üzleti célra is használható FLUX.2 klein 4B-t, és készíts első képet."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 11
order: 57
related: [karakter-illusztracio, synthwave-tajkep, retro-anime-jelenet]
---
A Midjourney, a ChatGPT vagy a Gemini képgenerálója kényelmes, de mindegyiknek van korlátja: havi díj, napi keret, tiltott témák, és az, hogy a képeid egy külső cég szerverén készülnek. A saját gépen futó képmodellel annyi képet készítesz, amennyit akarsz, és minden beállításba beleszólhatsz. Az ára egy erősebb videokártya és egy kis tanulás.

Ez az útmutató a ComfyUI-t használja, mert ma ez a legelterjedtebb ingyenes program a helyi képgeneráláshoz, és a FLUX.2 klein 4B modellt, mert gyors, viszonylag kevés memóriát kér, és üzleti célra is szabadon használható.

## Mi kell hozzá?

- **Videokártya:** NVIDIA kártyával a legegyszerűbb. Az alábbi modellhez a fejlesztő nagyjából 13 GB VRAM-ot ír, és RTX 3090 vagy RTX 4070 szintű kártyát említ. A ComfyUI saját mérése szerint a gyorsított változat egy csúcskártyán kb. 8,4 GB VRAM-mal futott. Kevesebb memóriával is elindulhat, de akkor a program a rendszermemóriát is használja, és lassabb lesz.
- **Mac:** Apple chipes Macen (M1 vagy újabb, macOS 13 vagy újabb) is fut, de egy hasonló árú NVIDIA kártyás géphez képest jellemzően lassabban.
- **Tárhely:** legalább 30-40 GB szabad hely a programnak és az első modelleknek.

Ha nem tudod, mennyi VRAM van a gépedben, a [gépigényről szóló útmutató](/utmutatok/lokalis-ai-gepigeny/) első lépése megmutatja.

## Milyen modellt válassz?

A Black Forest Labs (a FLUX-modellek fejlesztője) több változatot adott ki, eltérő licenccel. Ez fontos, ha a képeket üzleti célra használnád.

| Modell | Méret | Licenc | Mire jó |
|---|---|---|---|
| FLUX.2 klein 4B | 4 milliárd paraméter | Apache 2.0, üzleti célra is | Gyors generálás és képszerkesztés, kisebb kártyán |
| FLUX.2 klein 9B | 9 milliárd paraméter | Nem üzleti célú licenc | Jobb minőség, több VRAM, csak saját vagy kutatási célra |
| FLUX.2 dev | 32 milliárd paraméter | Nem üzleti célú licenc | Legjobb minőség, 24 GB-nál több VRAM ajánlott |

A klein 4B-ből két változat van: a gyorsított (distilled), amely néhány lépésben, másodpercek alatt készít képet, és az alap (base), amely lassabb, de rugalmasabb. Kezdésnek a gyorsított változat a jó.

## 1. A ComfyUI telepítése

1. Nyisd meg a comfy.org oldalt, és töltsd le a **Comfy Desktop** alkalmazást a rendszeredhez. Windowsra telepítő, Macre DMG fájl, Linuxra DEB vagy AppImage csomag van.
2. **Windowson** futtasd a telepítőt. A dokumentáció szerint ehhez nem kell rendszergazdai jog. **Macen** húzd az alkalmazást az Alkalmazások mappába.
3. Indítsd el. Az első indításnál létrehozol egy új telepítést: válaszd a videokártyádnak megfelelő, ajánlott beállítást. A program ekkor letölti a szükséges összetevőket, ez néhány percig tart.

Ha a program nem indul el, és NVIDIA kártyád van, először frissítsd a videokártya illesztőprogramját.

## 2. A modell letöltése sablonnal

A ComfyUI-ban a munkafolyamatokat dobozokból (node-okból) és az őket összekötő vonalakból rakod össze. Kezdőként nem kell semmit összekötnöd: van kész sablon.

1. Nyisd meg a sablonok böngészőjét (Templates).
2. Keress rá: **Flux.2 Klein 4B**, és válaszd a szövegből képet készítő (Text to Image) sablont.
3. Ha a sablonhoz hiányzik egy modellfájl, a ComfyUI ezt jelzi, és általában felkínálja a letöltését. A ComfyUI dokumentációja szerint ehhez a sablonhoz három fájl kell:
   - `flux-2-klein-4b-fp8.safetensors` (maga a képmodell, a `models/diffusion_models` mappába)
   - `flux2-vae.safetensors` (a kép kódolásához, a `models/vae` mappába)
   - `qwen_3_4b.safetensors` (a szöveg értelmezéséhez, a `models/text_encoders` mappába)
4. Ha a letöltés nem indul el magától, a fájlokat a ComfyUI dokumentációjában, a FLUX.2 klein oldalon megadott linkekről töltsd le, és tedd a megadott mappákba. Utána indítsd újra a programot, hogy megtalálja őket.

## 3. Az első kép

1. A sablonban keresd meg a szöveges dobozt, amelyben a prompt van. Írd át a saját leírásodra.
2. Kattints a futtatás gombra (Run vagy Queue).
3. Az első kép lassabban készül, mert a program ekkor tölti a modellt a memóriába. A következők már gyorsabbak.
4. A kész kép megjelenik a képnézőben, és a ComfyUI `output` mappájába is elmentődik.

Egy kezdő prompt, amellyel kipróbálhatod:

```prompt
A cozy Hungarian countryside kitchen in the early morning, sunlight through a small window, a ceramic bowl of red paprika on a wooden table, steam rising from a cup of coffee, warm natural light, shallow depth of field, photorealistic
```

A képmodellek angolul pontosabban értenek, mint magyarul. Hogy miért, és mikor érdemes mégis magyarul írni, azt a [magyarul vagy angolul](/utmutatok/magyarul-vagy-angolul/) útmutató mutatja meg. A jó képprompt felépítéséről a [képgeneráló prompt felépítése](/utmutatok/kepgeneralo-prompt-felepitese/) útmutató szól.

## 4. Amit érdemes tudni a beállításokról

- **Felbontás:** a sablon alapértékével kezdd. A nagyobb felbontás több memóriát kér és lassabb.
- **Seed (kezdőszám):** ha ugyanazt a seedet és promptot használod, ugyanazt a képet kapod vissza. Ha egy kép tetszik, jegyezd fel a seedet, és onnan finomíts.
- **Lépésszám:** a gyorsított klein modell kevés lépéssel dolgozik. Ne emeld meg indok nélkül, mert nem lesz tőle jobb.
- **Képszerkesztés:** a klein modell meglévő képet is tud módosítani, és több referenciaképet is figyelembe vehet. Ehhez a sablonok között külön képszerkesztő (Image Edit) változat van.

## 5. Ha kevés a VRAM

- Zárj be minden más programot, amely a videokártyát használja (játékok, böngésző sok füllel, videóvágó).
- Maradj a gyorsított 4B-s modellnél, és csökkentsd a felbontást.
- Léteznek még erősebben tömörített változatok is (például GGUF formátumban), amelyek kevesebb memóriával futnak, némi minőségvesztéssel. Ezek beállítása már haladó téma.

## Mire figyelj?

- **A licenc modellenként eltér.** Üzleti célra a fenti modellek közül csak a FLUX.2 klein 4B használható szabadon. Ha egy kép reklámba vagy eladásra kerül, nézd meg a használt modell licencét. Ez nem jogi tanácsadás.
- **Valós, felismerhető személyt és védett karaktert ne generálj.** Ez a saját gépen is jogi és etikai kockázat.
- **Jelöld, ha a kép AI-jal készült.** Erről, és a hirdetési platformok szabályairól az [AI-képek a marketingben](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) útmutató szól.
- **Csak megbízható forrásból tölts le kiegészítőt.** A ComfyUI-hoz rengeteg külső bővítmény készül, és ezek a gépeden futó kódot telepítenek. Csak ismert, sokak által használt bővítményt tegyél fel.
- **Ellenőrizd a képet, mielőtt felhasználod.** Kezek, ujjak, feliratok, arányok: a helyi modellek is hibáznak, akárcsak a felhősek.
