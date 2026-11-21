---
title: "Hírkeresés újságíróknak: friss témák hivatalos forrásból, AI-jal is"
seo_title: "Hírkeresés újságíróknak: források, szűrés, AI"
summary: "Hol vannak az első kézből származó források, hogyan szűrj időre a Google-ben, és hogyan használd az AI-t hírkutatásra úgy, hogy ne vigyen tévútra."
date: "2026-11-22"
updated: "2026-11-22"
minutes: 13
order: 61
related: [tenyellenorzesi-terv-cikkhez, cikk-szerkesztoi-atnezese, interju-elokeszitese-ujsagironak]
---
A jó hír két dolgon múlik: időben észreveszed, és első kézből ellenőrzöd. Az AI mindkettőben segít, de egyikben sem helyettesít. Gyorsan összegyűjt egy témalistát, de abban lesz elavult tétel, rossz dátum és néha olyan is, amit csak félreértett. Ez az útmutató megmutatja, hol vannak a megbízható források, hogyan szűrj időre, és hogyan dolgozz az AI-jal úgy, hogy a végén minden állításod mögött ott legyen az eredeti forrás.

## 1. Három dátum, amit ne keverj össze

A hírkutatás leggyakoribb hibája nem a rossz forrás, hanem a rossz dátum. Minden hírnél három időpont van:

- **Az esemény napja:** mikor történt, vagy mikor lép életbe valami.
- **A bejelentés napja:** mikor tette közzé a cég, a hatóság vagy a kutatóintézet.
- **Az oldal dátuma:** amit a kereső vagy egy oldal mutat. Ez sokszor csak a legutóbbi módosítás ideje, nem a megjelenésé.

Egy példa: egy cég november 18-án bejelenti, hogy november 20-án lezárja a tranzakciót, november 20-án pedig közli, hogy lezárta. Ez két külön hír, két dátummal. Ha a 18-i közleményből írsz november 21-én, elavult számokkal dolgozol.

**Az időzónára is figyelj.** Az amerikai cégek bejelentései magyar idő szerint gyakran késő délután vagy este jelennek meg, az ázsiaiak éjszaka vagy kora reggel. Egy „tegnapi” amerikai hír nálunk lehet, hogy csak ma reggel ért ide.

## 2. Hol vannak az első kézből származó források?

A szabály egyszerű: amit egy cég vagy hatóság állít magáról, azt nála ellenőrizd, ne egy cikkben. Ez a forrástérkép segít, hogy hol keresd:

| Forrástípus | Hol találod | Mire jó |
|---|---|---|
| Cégek hírszobái | A cég oldalán: News, Newsroom, Press, Blog | Termékbejelentések, üzleti hírek, vezetőváltás |
| Kiadási jegyzetek | Release notes, Changelog, „What's new” oldalak, súgóközpontok | Új funkciók, elérhetőség, országok, árak |
| Technikai források | GitHub-kiadások, modellkártyák a Hugging Face-en, fejlesztői dokumentáció | Pontos műszaki adatok, licencek |
| Tőzsdei közlések | Az amerikai értékpapír-felügyelet nyilvános adatbázisa (SEC EDGAR), a cégek befektetői oldalai | Számok, tranzakciók, kockázatok |
| Uniós források | Az Európai Bizottság sajtóközleményei, az EU hivatalos lapja és jogszabálytára (EUR-Lex) | Szabályozás, hatósági döntések, határidők |
| Magyar hivatalos források | Magyar Közlöny, KSH, MNB, NMHH, GVH | Jogszabályok, statisztikák, hatósági döntések |
| Kutatás | Egyetemi és intézeti oldalak, előzetes tanulmányok (például arXiv) | Új eredmények, módszertan |
| Hírügynökségek, szaklapok | Nemzetközi hírügynökségek és szakmai lapok | Tájékozódás, háttér, megszólalások. Önmagában nem elsődleges forrás |

**A szaklap és a hírügynökség nem rossz forrás**, de másodkézből ad tovább. Arra jó, hogy rátalálj a hírre, és háttérinformációt adjon. Ami a cég saját állítása, azt mindig a cég oldalán ellenőrizd. Ha nincs elsődleges forrás, jelöld a szövegben: „a beszámolók szerint”, „a cég nem erősítette meg”.

**A vezetők közösségimédia-bejegyzései** külön kategória. Néha egy cég csak így jelent be valamit, például az egyik vezetője X-bejegyzésében. Ez első kézből származik, de nem hivatalos közlemény. Ha erre építesz, nevezd meg pontosan, hol hangzott el.

## 3. Keresés időtartományra

**A Google szűrője.** Keresés után az Eszközök menüben szűrhetsz az elmúlt órára, napra, hétre vagy egyéni időszakra. A Hírek fül ugyanígy szűrhető.

**Keresőkifejezések.** Ezeket közvetlenül a keresőmezőbe írhatod, és kombinálhatod is őket:

| Kifejezés | Mit csinál | Példa |
|---|---|---|
| `site:` | Csak egy oldalon belül keres | `site:openai.com release notes` |
| `"..."` | Pontos kifejezésre keres | `"open weights" site:mistral.ai` |
| `-` | Kizár egy szót | `smart ring -kickstarter` |
| `after:` és `before:` | Dátum szerint szűr, ÉÉÉÉ-HH-NN formában | `anthropic after:2026-11-19 before:2026-11-21` |
| `filetype:pdf` | Csak PDF-eket ad | `AI Act guidelines filetype:pdf site:europa.eu` |

Az `after:` és `before:` kifejezésekről a Google keresési összekötője, Danny Sullivan 2025-ben azt mondta, hogy még bétában vannak, és teljes dátumot (év-hónap-nap) vagy csak évszámot kell megadni nekik. Azt is hozzátette, hogy a kereső nem mindig veszi észre, ha egy régebbi oldalt frissítettek. Vagyis a dátumszűrő segít, de a megjelenés napját mindig az oldalon ellenőrizd.

**Egy kombinált példa.** Ha az OpenAI elmúlt kétnapi hivatalos bejelentéseit keresed:

```
site:openai.com OR site:help.openai.com after:2026-11-20
```

## 4. AI-val kutatni: gyors, de mindent ellenőrizni kell

A keresésre képes AI-chatek (a ChatGPT, a Claude, a Gemini vagy a Perplexity) percek alatt összeállítanak egy témalistát több forrásból. Ez nagy segítség, főleg nemzetközi és ázsiai forrásoknál. De a lista csak kiindulópont, nem kész anyag.

### Egy valós eset

Egy AI-jal készült, „ellenőrzött hírek” című lista harmincnyolc tételt tartalmazott egy háromnapos időszakból, mindegyikhez forráslinkkel. A szerkesztőségben ezt találtuk, amikor egyenként ellenőriztük:

- **A tételek többsége valódi volt,** és a hivatalos forrásra mutatott. Ez jó hír.
- **Néhány már nem volt friss.** A lista napra pontosan a kért időszakba esett, de mire megírtuk volna, két napos volt. A dátumot a saját mércéd szerint kell megítélni, nem a listáé szerint.
- **Egy terméket a keresők még nem ismertek.** Webes kereséssel csak a cég egy korábbi, hasonló nevű modelljét találtuk meg, és már arra gyanakodtunk, hogy a lista összekeverte a kettőt. A cég saját oldala viszont megerősítette, hogy az új modell előző nap jelent meg. Tanulság: a friss hírt a keresők is késve látják, ezért az elsődleges forrást mindig nyisd meg, ne csak keress rá.
- **A cég saját közleményében is volt ellentmondás:** a szövegben és a táblázatban két különböző műszaki adat szerepelt. Ezt nem a mi dolgunk eldönteni, de jelezni kell az olvasónak.
- **Minden link végén ott volt egy követőparaméter,** amely elárulta, hogy a listát melyik AI-eszköz készítette. Ez nem hiba, de mielőtt egy linket a cikkbe teszel, töröld a kérdőjel utáni részt.

### Kutatási prompt időablakkal és forrásszabályokkal

```prompt
Hírkutatást kérek a következő témában: [TÉMA]
Időszak: [KEZDŐ DÁTUM] és [ZÁRÓ DÁTUM] között megjelent bejelentések.
Földrajzi kör: [ORSZÁGOK VAGY RÉGIÓK]

Szabályok:
- Csak olyan tételt adj, amelyhez van elsődleges forrás: a cég vagy a
  hatóság saját közleménye, kiadási jegyzete, hivatalos dokumentuma.
- Minden tételnél add meg: a bejelentés dátumát, a forrás pontos címét
  és linkjét, és egy mondatban, mit állít a forrás.
- Különítsd el, mi az esemény napja és mi a közzététel napja, ha eltér.
- Ha egy tételhez csak sajtóbeszámolót találsz, tedd külön listába,
  ezzel a jelöléssel: [CSAK MÁSODLAGOS FORRÁS].
- Ne becsülj és ne kerekíts számot. Ha egy adat bizonytalan, írd oda.
- A végén sorold fel, mit kerestél, de nem találtál.

Formátum: táblázat (dátum, szereplő, hír egy mondatban, forrás).
```

### Ellenőrző prompt egy kész listához

Ha kaptál egy listát, akár AI-tól, akár egy kollégától, ezzel szűrheted át. A legjobb, ha egy új chatben futtatod, hogy a modell ne a saját korábbi válaszát védje:

```prompt
Itt egy hírlista: [LISTA]
Mai dátum: [DÁTUM]. Friss hírnek csak a legfeljebb [N] napos bejelentést
tekintem.

Minden tételnél nyisd meg a megadott forrást, és ellenőrizd:
1. Létezik-e az oldal, és a cég vagy hatóság saját oldala-e.
2. Egyezik-e a dátum, és belefér-e a friss hír időkeretébe.
3. Egyeznek-e a számok és a nevek a forrásban szereplőkkel.
4. Van-e már róla hírünk? A meglévő címeink: [CÍMEK]

Eredmény: táblázat (tétel, ellenőrizve igen/nem, eltérés, javaslat:
mehet / frissítés / kihagyás). Ha egy forrást nem tudsz megnyitni,
azt írd oda, ne találgass.
```

Akkor is nézd meg te magad a forrást, ha az AI azt írja, hogy minden stimmel. Az AI néha olyan oldalra hivatkozik, amelyet valójában nem nyitott meg, vagy rossz bekezdést foglal össze.

## 5. Figyelés: hogy ne neked kelljen naponta keresni

- **Google Alerts:** kulcsszavakra és cégnevekre e-mail-értesítést kérhetsz. Érdemes `site:` szűrővel is beállítani, például egy cég hírszobájára.
- **RSS:** sok hírszoba és kiadási jegyzet RSS-csatornát is kínál. Egy RSS-olvasóban egy helyen láthatod őket, időrendben.
- **Ütemezett AI-feladatok:** a ChatGPT, a Gemini és a Claude fizetős csomagjaiban beállíthatsz olyan feladatot, amely minden reggel lefut, és összefoglalja az előző nap bejelentéseit a megadott forrásokból. Ebbe a feladatba is írd bele a fenti forrásszabályokat.
- **Listák a közösségi médiában:** a fontos cégek és vezetőik fiókjait egy listába gyűjtve sokszor hamarabb látod a bejelentést, mint a hírszobában.

## 6. Mi releváns a te olvasódnak?

Egy nemzetközi hír önmagában még nem téma egy magyar lapnak. Mielőtt megírod, tedd fel ezt a négy kérdést:

1. **Elérhető Magyarországon?** Sok szolgáltatás először csak az Egyesült Államokban indul. Ha nálunk nem érhető el, az is hír lehet, de akkor ez legyen benne az első bekezdésben.
2. **Működik magyarul?** Egy AI-funkciónál ez gyakran eldönti, érdekli-e a hazai olvasót.
3. **Kit érint itthon?** Felhasználókat, cégeket, egy szakmát, a szabályozást?
4. **Van benne új?** Egy már megírt történet új fejleményénél jobb a meglévő cikket frissíteni, mint újat írni.

## 7. Egy húszperces reggeli rutin

1. **5 perc:** átfutod az RSS-olvasót és az értesítéseket.
2. **5 perc:** lefuttatod a kutatási promptot az előző napra, a fontos cégekre és hatóságokra szűrve.
3. **5 perc:** a legígéretesebb három-négy tételnél megnyitod az elsődleges forrást, és ellenőrzöd a dátumot és a számokat.
4. **5 perc:** eldöntöd, mi megy: új cikk, meglévő frissítése, vagy kihagyás.

## Mire figyelj?

- **Az AI listája tipplista, nem forrás.** Minden tételt az elsődleges forrásban ellenőrizz, mielőtt írsz belőle.
- **Jelöld, ami másodkézből jön.** „A beszámolók szerint”, „a cég nem erősítette meg”: ez az olvasónak és neked is védelem.
- **A cég állítása nem tény.** Teljesítményadatnál, árnál, felhasználószámnál írd oda, hogy ez a cég közlése.
- **Saját szavaiddal írj.** A forrásból ne vegyél át mondatokat, és ne kövesd a közlemény felépítését. Ha idézel, az legyen rövid, és jelöld.
- **A megváltozott oldalakra is figyelj.** A cégek néha utólag módosítják a közleményeiket. Ha egy állításod egy adott változaton alapul, mentsd el az oldalt, vagy nézd meg egy webarchívumban.
- **A tényellenőrzéshez** a [tényellenőrzési terv cikkhez](/promptok/tenyellenorzesi-terv-cikkhez/) prompt, a kész szöveg átnézéséhez a [cikk szerkesztői átnézése](/promptok/cikk-szerkesztoi-atnezese/) ad kész szerkezetet. Az AI válaszainak általános ellenőrzéséről az [AI-válasz ellenőrzése](/utmutatok/ai-valasz-ellenorzese/) útmutató szól.
