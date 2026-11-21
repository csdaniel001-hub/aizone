---
title: "Laptopon is futó, letölthető modellt adott ki Mira Murati cége"
seo_title: 'Inkling 2 Mini: letölthető AI-modell saját gépre'
date: "2026-11-21"
published_at: "2026-11-21T23:19:00"
vendor: Thinking Machines
summary: "A Thinking Machines Lab kiadta az Inkling 2 Minit: Apache 2.0 licencű, letölthető modell, amely a cég szerint egy 32 GB-os Macen vagy erős videokártyán is fut."
availability: "Letölthető a Hugging Face-ről, a cég szerint Macen az Ollamában is, valamint llama.cpp-vel és más futtatókörnyezetekkel. Szövegre és képre válaszol szöveggel. A modellkártya angolt és általános többnyelvű támogatást ír, a magyar külön nem szerepel."
related:
- ai-irta-kod-magyarazata
- szabalyfajl-a-kodolo-ai-nak
- hosszu-dokumentum-osszefoglalasa
updated: '2026-11-21'
features:
- name: Saját gépre készült
  text: "A Thinking Machines Lab szerint a modell elég kicsi ahhoz, hogy laptopon fusson. A letölthető fájl kb. 20 GB, a modellkártya Apple chipes gépből legalább 32 GB memóriát, más videokártyából 32 GB vagy több VRAM-ot ajánl."
- name: Méret
  text: "Összesen 26,4 milliárd paraméter, ebből szavanként 3,4 milliárd dolgozik. A cég megoldásában a középső rétegek többször is lefutnak, így a ténylegesen használt paraméterek száma kb. 5,4 milliárd."
- name: Mit tud
  text: "Szöveget és képet értelmez, és szöveggel válaszol. A modellkártya szerint a kontextusa legfeljebb 1 millió token. A cég a kódolásban, a webes keresésben és az eszközhasználatban mért eredményeit emeli ki."
- name: Licenc
  text: "Apache 2.0, vagyis üzleti célra is szabadon használható. Ez a Hugging Face-en lévő modellkártyán szerepel."
- name: Ahol gyengébb
  text: "A cég saját mérései szerint a hosszú, több körös beszélgetésekben és a sok feltételt tartalmazó utasításoknál elmarad a Qwen3.8-27B mögött, és ténybeli tudásban is gyengébb."
sources:
- title: Inkling 2 Mini (Thinking Machines Lab)
  url: https://thinkingmachines.ai/news/inkling-2-mini/
- title: Inkling-2-Mini modellkártya (Hugging Face)
  url: https://huggingface.co/thinkingmachines/Inkling-2-Mini
---
Letölthető, saját gépen futtatható modellt adott ki a Mira Murati vezette Thinking Machines Lab. A cég november 20-i bejelentése szerint az Inkling 2 Mini elég kicsi ahhoz, hogy egy erősebb laptopon fusson, és Apache 2.0 licenccel jelent meg, tehát üzleti célra is szabadon használható.

## Kinek szól?

Azoknak, akik AI-t a saját gépükön futtatnának, internet nélkül, vagy olyan anyagokkal dolgoznak, amelyeket nem töltenének fel egy felhős szolgáltatásba. A Thinking Machines eddigi modelljei óriásiak voltak, otthoni gépre nem valók: a júliusi Inkling és a november eleji Inkling 2 Small is több száz gigabájtos. A Mini az első, amelyet kifejezetten saját gépre szántak.

A gépigény ettől még komoly. A modellkártya Apple chipes gépből legalább 32 GB memóriát ajánl, Windowsos gépen pedig 32 GB vagy több VRAM-ot, ami csak a legerősebb videokártyáknál van meg. A tömörített (GGUF) változatok kevesebb memóriával is elindulhatnak, ezekről a cég az Unsloth és a llama.cpp kiadásait említi. Hogy mi fut el a gépeden, abban a [gépigényről szóló útmutatónk](/utmutatok/lokalis-ai-gepigeny/) segít.

## Mit tud, és mit nem?

A cég közlése szerint a modell a kódolásban, a webes keresésben és a különböző eszközök kezelésében erős, ezekre több mérési eredményt is közöl. Ezek a cég saját mérései, független ellenőrzésük még nincs.

A bejelentés a gyenge pontokat is felsorolja. Hosszú, több körös beszélgetésben és a sok feltételt tartalmazó utasításoknál az Alibaba hasonló méretű Qwen3.8-27B modellje jobban teljesít, és a cég maga írja, hogy a modell ténybeli tudásban gyengébb. A bejelentés egyes számai között ellentmondás is van: a szöveg és a táblázat más-más aktív paraméterszámot közöl, a modellkártya ezt 3,4 milliárdban, illetve a rétegek ismétlése miatt ténylegesen kb. 5,4 milliárdban adja meg.

## Magyarul?

A modellkártya angolt és „általános többnyelvű támogatást” ír, és maga figyelmeztet arra, hogy angolon kívül gyengébb lehet a kimenet minősége. A magyart külön nem említi. Ha magyar szövegekhez használnád, előbb teszteld. Az [LM Studio útmutatónkban](/utmutatok/lm-studio-telepitese/) leírtunk három gyors próbát, amely bármelyik modellel működik.

## Mire figyelj?

- **Hivatalos forrásból töltsd le.** A Thinking Machines saját Hugging Face-oldaláról, vagy ismert kiadótól. Az ismeretlen feltöltők átcsomagolt változatainál nem tudni, mit módosítottak rajtuk.
- **A teljesítményadatok a cég saját mérései.** Amíg független tesztek nem jelennek meg, ezeket fenntartással kezeld.
- **A tényeket ellenőrizd.** A cég maga írja, hogy a modell ténybeli tudásban gyenge, ezért tényekre vonatkozó kérdéseknél különösen figyelj.
- **Új a lokális AI-ban?** A [Lokális AI rovatunk](/utmutatok/lokalis-ai/) a gépigénytől a telepítésen át a modellválasztásig végigvezet.
