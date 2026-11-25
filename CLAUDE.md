# AIZone.hu szerkesztőségi szabályok

Magyar nyelvű, statikus Eleventy-oldal AI-promptokkal, hírekkel, útmutatókkal és eszközökkel. Ez a fájl az ütemezett és a kézi tartalomfeltöltés közös szabálykönyve.

## Mit szabad önállóan élesíteni

- Új tartalom a `content/updates/`, `content/prompts/`, `content/guides/` mappába, és meglévő tartalom hibajavítása.
- Dizájn, sablon, CSS, JS, menü, új oldaltípus vagy új funkció NEM mehet ki önállóan. Ezekhez a tulajdonos kifejezett jóváhagyása kell.

## Minden élesítés előtt kötelező

```
rm -rf _site && npx eleventy --quiet && node lib/og.js && node lib/check.js && node lib/dupcheck.js && node lib/szohasznalat.js
```

Dizájn-, sablon- vagy CSS-módosításnál ezen felül, helyi szerverrel (`python3 -m http.server 8765 -d _site`): `python3 lib/layoutcheck.py`. Ez 360 és 1920 px között hét szélességen nézi a fő oldaltípusokat (kilógás, szótagonként törő vagy kilógó cím), és csak 0 hibával mehet ki.

Csak akkor commit és push (`main` ág), ha a `check.js` 0 hibát, a `dupcheck.js` 0 hasonlósági hibát ad. Ha bármelyik hibát jelez és nem javítható biztosan, semmi nem megy ki.

## Minőségi küszöb

Ha nincs olyan anyag, amely megüti a szintet, nem megy ki semmi. Töltelék, átfogalmazott ismétlés és kulcsszó-variáció tilos.

## Hírek (`content/updates/*.md`)

- Friss hírnek csak a legfeljebb 1 napos esemény számít. A `date` a megjelenés (élesítés) napja, nem az eseményé. Mellé kerüljön `published_at` a kirakás idejével (például `"2026-11-18T19:50:00"`), így az azonos napi hírek közül a legfrissebb áll elöl.
- Hír csak az AI-fejlesztő cég saját, közvetlen bejelentéséből készülhet (hivatalos blog, newsroom, sajtóközlemény, kiadási jegyzet, súgóoldal). A megírás előtt ezt a forrásoldalt le kell kérni és el kell olvasni. Ha nincs ilyen elsődleges forrás, a hír nem kerül fel.
- Szaklap (TechCrunch, The Verge, Reuters és hasonlók) és hírösszefoglaló oldal csak kiegészítő forrás lehet, önmagában nem elég.
- Magyar AI- és tech-hírportálok, hírportálok cikkei (konkurens oldalak) se forrásként, se témaötletként nem használhatók.
- A másodkézből származó vagy meg nem erősített állítást jelölni kell („a beszámolók szerint”, „a cég nem erősítette meg”).
- A forrás címe csak akkor szerepelhet eredeti formában, ha biztosan ismert. Kitalált cím tilos.
- Mindig legyen benne: mit jelent ez magyar felhasználónak, elérhető-e Magyarországon és magyarul (ha nem tudni, ezt kell leírni), és egy „Mire figyelj?” rész.
- Ne legyen ugyanarról az eseményről két hír. Előbb nézd át a meglévő fájlokat. Ha egy meglévő hírhez érdemi fejlemény jön, azt frissítsd (`updated`).
- A szöveg saját megfogalmazás legyen saját szerkezettel. Forrásból mondatot átvenni vagy a cikk felépítését követni tilos.
- Gyermekvédelmi, önsértéssel vagy erőszakkal kapcsolatos részleteket taglaló hír nem kerül fel.
- Formátum: a mezők és a hangnem a meglévő hírekét kövesse (title, seo_title, date, vendor, tool ha van, summary, availability, related, updated, features, sources).
- Stílus: professzionális, magyaros újságírói nyelv. A cím hírszerű kijelentés („Videókat is készít mostantól a Suno”), nem tükörfordítás és nem „Termék: …” sablon.
- Felépítés: az első bekezdés (lead) egy-két mondatban megmondja, ki, mit, mikor jelentett be, és miért fontos. A részletek ezután jönnek, a legfontosabbtól a kevésbé fontos felé.
- A forrást egyszer, az elején nevezd meg (például „a cég keddi bejelentése szerint”), ne ismételd minden mondatban, hogy „X szerint”. Ahol a cég saját állítását (mérés, teljesítmény, ár) közlöd, ott jelezd, hogy ez a cég közlése.
- Alcímek: rövid, természetes magyar alcímek („Mire használható?”, „Magyarországon is elérhető”), ne angol mintájú kérdések. A „Mire figyelj?” rész neve marad.
- Magyaros mondatszerkezet: igei szerkezetek a főnévi halmozás helyett, aktív szerkezet, kerüld az angolos fordulatokat („bekerült a …-ba”, „elérhetővé vált”, „ez azt jelenti, hogy”). Tegezni lehet.

## Promptok (`content/prompts/*.yml`)

- Minden prompt önálló, valódi élethelyzetet oldjon meg. Előbb nézd át a meglévő listát: ha a téma vagy közeli rokona már megvan, ne írd meg újra. Címzett vagy alkalom szerinti változatok helyett egy prompt készüljön mezővel.
- Az ötlet legyen saját. Más promptgyűjteményekből témát vagy szöveget átvenni tilos.
- Minden prompt kapjon saját, kidolgozott példabemenetet és példakimenetet. A példakimenetnél az `example_tool` azt az eszközt nevezze meg, amellyel a példa ténylegesen készült.
- A `related` és a gyűjtemények csak létező slugokra hivatkozhatnak.

## Útmutatók és vélemény

- Az útmutató gyakorlati legyen, lépésekkel és példával.
- Véleménycikk csak „Vélemény” jelöléssel mehet ki, érvekkel és forrásokkal, heti legfeljebb kettő.
- Modell- vagy eszközteszt csak akkor írható, ha a teszt ténylegesen lefutott. Kitalált teszteredmény tilos. Ha csak egy eszközön lehetett kipróbálni, ezt le kell írni.

## Nyelv és stílus

- Magyarul, tegezve, közérthetően. Gondolatjel (—) nem szerepelhet. Általános AI-fordulatok kerülendők.
- `seo_title`: legfeljebb 55 karakter, a keresett kifejezéssel az elején. `summary`: 110 és 160 karakter között, teljes mondatokkal.
- A „Magyarul, ingyen, regisztráció nélkül” szöveg sehol nem szerepelhet.
- Jogi, pénzügyi és egészségügyi témánál jelezni kell, hogy a szöveg nem tanácsadás.

### Szóhasználat (kötelező)

A szakkifejezésnél azt a szót használd, amit a magyar felhasználók ténylegesen mondanak és keresnek, akkor is, ha angol. Erőltetett magyar megfelelőt ne gyárts. Új, itt nem szereplő szakkifejezésnél előbb kérdezd meg a tulajdonost.

- **AI agent, agent** (nem „ügynök”), magyar ragokkal: agentek, agentet, agentből, agentje. Melléknévként: agentikus. A ChatGPT funkciója: agent mód.
- **chat** (nem „csevegő”, „csevegés”): bemásolod a chatbe, új chatet nyitsz, chatelsz. A termékekre többes számban: **chatbotok** (nem „csevegőrobot”, nem „chatek”).
- **AI-jal** (nem „AI-val”), mert „éj-áj”-nak ejtjük; ugyanígy: AI-ját, AI-jához. Az URL-ekben (slug) maradhat „ai-val”.
- **LLM**, első említésnél: nagy nyelvi modell
- **system prompt**, **few-shot prompting**, **chain of thought**, **RAG**, **knowledge cutoff**, **temperature**: angolul, első említésnél egy rövid magyar magyarázattal
- **booster** (kártyajáték-csomag), **artist alley** (rajzolók standsora rajongói találkozón), **pre-save** (dal előmentése megjelenés előtt), **honeypot** (rejtett spamcsapda-mező űrlapon): angolul, első említésnél rövid magyar magyarázattal
- Maradhat magyarul, mert így használják: prompt, token, hallucináció, kontextusablak, finomhangolás, képgenerátor, képarány, negatív prompt

A `lib/szohasznalat.js` kiszűri a tiltott szavakat, az ismert gépies fordulatokat, valamint a túl hosszú vagy rövid summary-t és seo_title-t; hiba esetén semmi nem mehet ki.

### Íráskor szem előtt tartani (nem merev szabályok)

Ezek irányok, nem sablonok. Mindig a témához, az olvasóhoz és a szöveg műfajához igazodj: egy hír, egy útmutató, egy gamer prompt és egy jogi témájú szöveg mást kíván. Ha egy irány az adott szövegben erőltetettnek hatna, ne alkalmazd.

- Úgy szóljon, ahogy egy magyar ember mondaná. Ha egy fordulat fordításnak hangzik, írd át.
- A cím legyen konkrét, és derüljön ki belőle, mire való. Ne egy sablonba töltsd a címeket, hanem mindegyiket külön fogalmazd meg.
- Inkább rövid, világos mondatok, kevés fölösleges jelzővel. Hivatalos, körmondatos szerkezetet csak ott, ahol a műfaj kéri.
- Az első mondat vigye bele az olvasót a témába, ne körülményes felvezetés legyen.
- Átlátható szerkezet és egyértelmű lezárás vagy következő lépés, a szöveg hosszához mérten.
- Ha egy szabályt sok elemre alkalmaznál (például több száz címre), előbb nézd meg néhány valódi példán, hogy nem lesz-e tőle magyartalan vagy egyhangú.

## Tiltások

- Valós, felismerhető személy képe és védett karakter nem szerepelhet.
- Az oldalon nincs AI-chat, nincs szerveroldali adattárolás, nincs e-mail-gyűjtés, nincs fájlfeltöltős eszköz. Ilyet javasolni vagy építeni nem kell.
- AI-modellek összehasonlító oldala nem készül.
- Személyes adat, jelszó, hozzáférési adat nem kerülhet a repóba.

## Commit

Rövid magyar összefoglaló az első sorban, például: `AI hírek: két friss hír november 17-ről (…)`.
