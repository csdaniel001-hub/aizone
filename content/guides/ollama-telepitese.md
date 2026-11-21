---
title: "Ollama és Open WebUI telepítése: helyi AI parancssorból és böngészőből"
seo_title: "Ollama telepítése és Open WebUI beállítása lépésenként"
summary: "Ollama Windowsra, Macre és Linuxra, a legfontosabb parancsok, kontextusbeállítás, helyi API, és mellé az Open WebUI, hogy böngészőből chatelhess vele."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 11
order: 55
related: [ai-irta-kod-magyarazata, sql-lekerdezes-szavakbol, hosszu-dokumentum-osszefoglalasa]
---
Az Ollama a lokális AI egyik legnépszerűbb motorja. Egy paranccsal letöltesz és elindítasz vele egy modellt, és a háttérben egy helyi szervert futtat, amelyhez más programok is csatlakozhatnak: böngészős felület, kódszerkesztő, saját alkalmazás. Ha az LM Studio a kényelmes, grafikus út, az Ollama a rugalmas: kicsit több technikai érzéket kíván, cserébe szinte bármihez hozzáköthető.

Ebben az útmutatóban telepítjük az Ollamát, megtanuljuk a legfontosabb parancsokat, és melléteszünk egy Open WebUI felületet, hogy a böngészőből, ChatGPT-szerűen használhasd.

## 1. Az Ollama telepítése

Az Ollama macOS-en, Windowson és Linuxon is fut.

**Windows és Mac:** töltsd le a telepítőt az ollama.com/download oldalról, és futtasd. Telepítés után az Ollama a háttérben fut, a tálcán (Windowson) vagy a menüsoron (Macen) látod az ikonját. Az alkalmazásnak saját chatablaka és beállításai is vannak.

**Linux:** a hivatalos telepítő egyetlen parancs:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Ellenőrizd, hogy működik. Nyiss egy terminált (Windowson a PowerShellt), és írd be:

```bash
ollama --version
```

Ha verziószámot kapsz, minden rendben.

## 2. Az első modell

```bash
ollama run gemma4:12b
```

Ez letölti a Google Gemma 4 modelljének 12B-s változatát (nagyjából 7,6 GB), majd elindít vele egy beszélgetést a terminálban. Írd be a kérdésed, és nyomj Entert. Kilépni a `/bye` paranccsal tudsz.

Ha kevesebb memóriád van, kezdd kisebbel, például `ollama run ministral-3:8b`. Ha többel, próbáld a `qwen3.8:27b` vagy a `gpt-oss:20b` modellt. Hogy melyik fér el a gépeden, azt a [gépigényről szóló útmutató](/utmutatok/lokalis-ai-gepigeny/) segít eldönteni.

## 3. A parancsok, amelyekre szükséged lesz

| Parancs | Mire való |
|---|---|
| `ollama run modell` | Letölti (ha még nincs meg) és elindítja a modellt |
| `ollama pull modell` | Csak letölti, nem indítja el |
| `ollama list` | Kilistázza a letöltött modelleket |
| `ollama ps` | Megmutatja, mi fut éppen, és hogy a videokártyán vagy a processzoron |
| `ollama stop modell` | Leállítja a futó modellt, felszabadítja a memóriát |
| `ollama rm modell` | Törli a modellt a gépről |

A modellek teljes listáját az ollama.com oldalon, a modellkönyvtárban találod. Minden modellnél külön címkék jelölik a méreteket, például `gemma4:e4b`, `gemma4:12b`, `gemma4:26b`.

## 4. Figyelj: nem minden modell lokális

Az Ollama a saját gépeden futó modellek mellett felhős modelleket is kínál. Ezek nevében általában szerepel a „cloud” szó, például `ministral-3:8b-cloud`. A felhős modell nem a te gépeden fut, hanem az Ollama szerverein, vagyis a beírt szöveg elhagyja a gépet. Ha éppen az adatvédelem miatt választottad a lokális AI-t, ügyelj arra, hogy cloud jelzés nélküli modellt indíts.

A saját gépen futó modelleknél az Ollama szerint ők nem látják a promptjaidat és az adataidat.

## 5. A kontextus beállítása

A kontextus azt határozza meg, mennyi szöveget lát egyszerre a modell. Az Ollama alapértéke a VRAM-tól függ: a dokumentáció szerint 24 GB alatt 4 ezer token, ami egy-két oldalnyi szöveg. Hosszabb dokumentumhoz, programozáshoz és több lépéses feladatokhoz az Ollama legalább 64 ezer tokent ajánl.

**Az alkalmazásban:** a beállításokban egy csúszkával állíthatod.

**Parancssorból:** állítsd le a futó Ollamát, és indítsd így:

```bash
OLLAMA_CONTEXT_LENGTH=64000 ollama serve
```

Windowson PowerShellben előbb állítsd be a változót (`$env:OLLAMA_CONTEXT_LENGTH=64000`), utána indítsd az `ollama serve` paranccsal.

A hosszabb kontextus több memóriát kér. Ha ezután a modell lassú lesz, az `ollama ps` paranccsal nézd meg, átkerült-e részben a processzorra.

## 6. Böngészős felület: Open WebUI

A terminál nem mindenkinek kényelmes. Az Open WebUI egy ingyenes, nyílt forrású felület, amely a böngészőben ad ChatGPT-hez hasonló chatet: beszélgetéslista, modellválasztó, fájlfeltöltés, több felhasználó. Az Ollamához magától csatlakozik, ha az ugyanazon a gépen fut.

**A: Dockerrel (a fejlesztők ezt ajánlják).** Ehhez telepíteni kell a Docker Desktopot a docker.com oldalról. Utána egy parancs:

```bash
docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main
```

Ezután nyisd meg a böngészőben a `http://localhost:3000` címet.

**B: Pythonnal, Docker nélkül.** Ha van a gépeden Python (a dokumentáció a 3.11-es verzióval számol), így is mehet:

```bash
pip install open-webui
open-webui serve
```

Ilyenkor a `http://localhost:8080` címen éred el.

**Az első belépés.** Az első megnyitáskor létre kell hoznod egy fiókot. Ez a fiók a gépeden, a helyi Open WebUI-ban jön létre, nem egy külső szolgáltatásnál, és ő lesz a rendszergazda. Ezután a modellválasztóban megjelennek az Ollamában letöltött modelljeid.

## 7. Fejlesztőknek: a helyi API

Az Ollama a háttérben a `http://localhost:11434` címen fogadja a kéréseket. Egy egyszerű próba a terminálból:

```bash
curl http://localhost:11434/api/chat -d '{
  "model": "gemma4:12b",
  "messages": [{ "role": "user", "content": "Foglald össze egy mondatban, mi az a lokális AI." }],
  "stream": false
}'
```

Pythonból a hivatalos könyvtárral még egyszerűbb (`pip install ollama`). Az Ollama az OpenAI és az Anthropic felületével kompatibilis végpontokat is kínál, így sok meglévő program néhány beállítással átirányítható rá. Kódszerkesztőkhöz és kódoló agentekhez ez a [programozás helyi AI-jal](/utmutatok/programozas-lokalis-ai-val/) útmutatóban szerepel.

## Ha valami nem működik

- **„command not found” vagy „nem ismeri fel a parancsot”:** zárd be és nyisd meg újra a terminált, vagy indítsd újra a gépet a telepítés után.
- **Az Open WebUI nem látja a modelleket:** ellenőrizd, hogy az Ollama fut-e (az ikon a tálcán vagy a menüsoron). Dockeres telepítésnél a parancsban szerepeljen a `--add-host=host.docker.internal:host-gateway` rész.
- **A modell lassú:** az `ollama ps` megmutatja, fut-e részben a processzoron. Ha igen, válassz kisebb modellt, vagy csökkentsd a kontextust.
- **Elfogyott a hely:** az `ollama list` megmutatja a letöltött modelleket, a fölöslegeseket az `ollama rm` paranccsal törölheted.

## Mire figyelj?

- **Ne tedd ki az internetre.** Az Ollama helyi API-ja alapból nem kér azonosítást. Amíg csak a saját gépedről éred el, ez rendben van. Ha a hálózat felé megnyitod, bárki használhatja, aki eléri.
- **Ellenőrizd, hogy lokális modellt futtatsz.** A „cloud” jelzésű modellek a felhőben futnak, nem nálad.
- **Frissíts rendszeresen.** Az új modellekhez gyakran újabb Ollama-verzió kell. Windowson és Macen az alkalmazás magától jelzi, Linuxon a telepítő parancs újrafuttatásával frissíthetsz.
- **A válaszokat itt is ellenőrizd.** A helyben futó modell ugyanúgy tévedhet, mint a felhős.
