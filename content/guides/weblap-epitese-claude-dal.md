---
title: "Weblap építése Claude-dal: az ötlettől az élő oldalig"
seo_title: "Weblap készítése Claude-dal: teljes útmutató"
summary: "Tervezés, első változat, feltöltés, saját .hu domain, és egy oldal, amit később Claude frissít helyetted. Lépésenként, példapromptokkal és valódi mintaoldallal."
date: "2026-11-17"
updated: "2026-11-18"
minutes: 15
order: 16
toc: true
related: [honlap-felepitese-es-menuje, kezdolap-szovege-vallalkozasnak, kapcsolat-oldal-es-urlap, honlap-atnezese-indulas-elott, szabalyfajl-a-kodolo-ai-nak, mentes-es-verziok-kezdoknek]
---
Ez az útmutató végigvisz a teljes úton: az ötlettől addig, hogy az oldalad a saját címeden bárkinek megnyílik, és ha szeretnéd, addig is, hogy utána egy mondattal frissíttesd Claude-dal. Programozni nem kell hozzá. A kódot Claude írja, neked a döntéseket kell meghoznod, és tudnod kell, mit kérj. A leírás a 2026. novemberi állapotot követi.

A példában egy kitalált vállalkozás, a gödöllői Bori Kertműhely kap bemutatkozó oldalt. A kész mintaoldalt [élőben is megnézheted](/assets/peldak/kertepites-mintaoldal.html), az [első, egyszerűbb változatával](/assets/peldak/kertepites-mintaoldal-elso.html) együtt.

## Melyik utat válaszd?

| | **Egyszerű út** | **Haladó út** |
|---|---|---|
| Mire jó | Egy- vagy néhányoldalas bemutatkozó oldal, portfólió, eseményoldal | Bővülő oldal hírekkel, bloggal, sok aloldallal |
| Miben dolgozol | Claude a böngészőben, chatben vagy a Design sablonnal | Claude Code és GitHub |
| Claude-csomag | Az ingyenes is elég | Pro vagy Max kell |
| Ha változik valami | Te töltöd fel újra a javított fájlt | Megírod Claude-nak, ő frissít és élesít |
| Időigény | Egy délután | Pár nap az első változatig |

Ha bizonytalan vagy, kezdd az egyszerű úttal. A kész oldalt később át tudod vinni a haladó útra. Az 1–11. lépés az egyszerű utat írja le, a haladó út a végén kap külön fejezetet.

## 1. Tervezz, mielőtt Claude-hoz fordulsz

A legtöbb gyenge AI-s weboldal ott csúszik el, hogy valaki beírja: „csinálj egy modern honlapot a cégemnek”. Claude ilyenkor mindent kitalál helyetted, és az eredmény szép lesz, de bárkié lehetne. Előbb ezt az öt kérdést válaszold meg:

1. **Kinek szól?** Például gödöllői és környékbeli családi házak tulajdonosainak.
2. **Mit csináljon a látogató a végén?** Egyetlen fő cél legyen, például hogy felhívjon.
3. **Milyen oldalak kellenek?** Egy kis vállalkozásnak gyakran elég egy hosszú kezdőlap, mellette impresszum és adatkezelési tájékoztató.
4. **Milyen tényeid vannak?** Szolgáltatások, árak, kiszolgált terület, elérhetőség, valódi vevői vélemények, saját fotók.
5. **Milyen hangulatú legyen?** Két-három jelző, és ha van, a színeid meg a logód.

Ha elakadsz, kérdeztesd ki magad. Ebben Claude jobb, mint bármelyik űrlap:

> Weboldalt szeretnék a vállalkozásomnak. Kérdezz ki egyenként, legfeljebb tíz kérdésben arról, amit a tervezéshez tudnod kell: kinek szól, mi a fő cél, milyen oldalak kellenek, milyen tényeim vannak. A végén foglald össze egy rövid tervben, és jelöld, mi hiányzik még.

## 2. Írasd meg a szövegeket

Előbb a szöveg, aztán a dizájn: a látogató a szöveg miatt marad, és kész szöveg köré a dizájnt is könnyebb építeni. A blokkonkénti kezdőlap-szöveghez, a szolgáltatásoldalhoz és a Rólunk oldalhoz a [Honlap egy hétvége alatt](/munkafolyamatok/honlap-egy-hetvege-alatt/) munkafolyamat ad kész promptokat. Bármelyiket használod, ezt a két mondatot mindig tedd a végére:

> Csak a megadott tényeket használd. Ahol adat hiányzik, írj szögletes zárójeles helyőrzőt, például [ÁR], ne találj ki semmit.

Enélkül Claude szívesen kitölti a hiányt hihető, de nem létező évszámokkal és vélemény-idézetekkel. Egy cég oldalán ez félrevezeti a látogatót, és bajba is sodorhat. A kész szöveg tükörfordításait a [Magyarosító](/magyarosito/) szűri ki.

## 3. Készíttesd el az első változatot

Két helyen dolgozhatsz, mindkettő működik az ingyenes csomagban is:

- **Chatben.** Kéred, és Claude a beszélgetés mellett megmutatja a kész oldalt. Ha ez nem jelenik meg, nézd meg a Beállítások > Képességek alatt, hogy be van-e kapcsolva a fájlok készítése és szerkesztése: az Anthropic súgója szerint enélkül nem készülnek artifactok.
- **A Design sablonnal.** Az Artifacts fülön a Design sablon vizuális vásznat ad, ahol az elemeket kézzel is igazíthatod. Ez akkor jó, ha a látványon sokat csiszolnál.

A Bori Kertműhely oldalának első változata ezzel a kéréssel készült. Írd át a részleteket a sajátodra:

> Készíts egyoldalas bemutatkozó weboldalt az alábbi szöveggel egy gödöllői kertépítő vállalkozásnak. Követelmények:
> - egyetlen index.html fájl, a CSS is benne legyen, külső keretrendszer nélkül
> - először mobilra tervezd, aztán asztali gépre
> - a html elem nyelve hu legyen, legyen oldalcím és meta description
> - a telefonszám és az e-mail-cím legyen kattintható
> - színek: mélyzöld és törtfehér, egy meleg kiemelőszínnel; hangulat: nyugodt, természetes, megbízható
> - a fotók helyére tegyél szürke helyőrzőt a kép leírásával
> - ne használj kitalált adatot, véleményt vagy logót
>
> A szöveg: [IDE MÁSOLD A KÉSZ SZÖVEGET]

Színekhez a [Színpaletta](/szinpaletta/), logóötlethez a [Logó-prompt](/logo-prompt/) eszköz segít.

## 4. Nézd meg az eredményt, és finomítsd

[![A Bori Kertműhely mintaoldala asztali gépen és telefonon: zöld fejléc nagy címsorral, narancs gombokkal és szürke fotóhelyőrzővel](/assets/utmutatok/weblap-mintaoldal.webp)](/assets/peldak/kertepites-mintaoldal-elso.html)

*A fenti kérésre Claude (Opus 5.5) egy menetben készítette el az oldalt, a szöveget is kitalált adatokból. Más modellel vagy más napon más lesz az eredmény, mert minden válasz egyedi. Kattints a képre az első változatért.*

Ami jól sikerült: a kért színek és hangulat, a kattintható elérhetőségek, a helyőrzők az árak, a fotók és a vélemények helyén. Kitalált véleményt nem írt bele, ahogy kértük. Egy hibát viszont találtunk: telefonon a fejléc a képernyő széléhez tapadt. Asztali gépen ez nem látszott, ezért kell minden oldalt mobilon is megnézni. A javításhoz egyetlen mondat elég volt:

> Telefonon a fejlécben a logó és a „Hívj most” gomb a képernyő széléhez tapad. Adj nekik ugyanakkora oldalsó térközt, mint a lenti tartalomnak. Mást ne változtass.

Ebben a mondatban benne van a finomítás három szabálya:

- **Egyszerre egy dolgot kérj.** Tíz módosításból egy üzenetben a tizedik biztosan elsikkad, és közben gyakran valami mást is szétszed.
- **Írd le konkrétan, amit látsz.** A „nem tetszik a teteje” kevés, a „telefonon a gomb a szélhez tapad” elég.
- **Mondd ki, mi maradjon.** A „mást ne változtass” fordulat meglepően sokat segít.

Ha zsákutcába kerülsz, és Claude körbe-körbe javít, kérd meg, hogy foglalja össze az oldal mostani állapotát egy bekezdésben, és azzal nyiss új beszélgetést. Erről bővebben a [Ha az első válasz nem jó](/utmutatok/ha-az-elso-valasz-nem-jo/) útmutató szól.

### Második kör: az egyszerűből látványos

Az első változat rendben van, de sablonos: ilyen oldalból ezer van. A különbséget nem több dísz adja, hanem egy-két elem, amely csak ehhez a vállalkozáshoz illik. Egy kertépítőnél ez az átalakulás, ezért a második kérés erre épült:

> Tedd látványosabbá az oldalt. A meglévő szövegen és a helyőrzőkön ne változtass.
> - A nyitó részbe rajzolj saját SVG-illusztrációt ugyanarról a kertről kétszer: elhanyagoltan és elkészülve. A kettő között legyen húzható elválasztó, amely billentyűzettel is működik.
> - Készíts „Mikor mit érdemes?” évszaknaptárt: a hónapokra kattintva jelenjen meg a teendő, és mindig az aktuális hónap legyen nyitva. A teendőket általános kertészeti tudásból írd, a cégről ne állíts semmi újat.
> - A szolgáltatások kapjanak saját rajzolt ikont, a három lépést kösse össze egy vonal.
> - Maradjon egyetlen fájl, külső betűtípus, kép és könyvtár nélkül. Tartsd tiszteletben a csökkentett mozgás beállítást.
> - Jelezd az illusztráció alatt, hogy rajz, nem valódi kert fotója.

[![A Bori Kertműhely mintaoldalának második változata asztali gépen és telefonon: sötétzöld nyitó rész, benne húzható előtte-utána kertrajz](/assets/utmutatok/weblap-mintaoldal-2.webp)](/assets/peldak/kertepites-mintaoldal.html)

*A második változatot Claude (Fable 5.2) készítette ebből a kérésből. A kertet nem fotó mutatja, hanem kódból rajzolt illusztráció, ezért az oldal továbbra is egyetlen fájl. Kattints a képre, és húzd el az elválasztót.*

Itt is akadt hiba: az illusztráció alatti magyarázó sor rácsúszott a következő szakaszra, és világos háttéren olvashatatlan lett. Megint egy konkrét mondat javította. Figyeld meg azt is, mi nem változott: az árak, az elérhetőségek és a vélemények helyén ugyanúgy helyőrző áll. A látvány nem ok arra, hogy kitalált adat kerüljön az oldalra, és egy valódi cégnél a rajz helyére a saját munkáidról készült előtte-utána fotók valók.

A képekhez: valós munkáidról legjobbak a saját fotók. Ha AI-képet használnál, előbb olvasd el, [mire figyelj a jogoknál és a jelölésnél](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/). A nagy fotókat tömörítsd, mert a lassú oldalt sokan bezárják, mielőtt betöltene.

## 5. Ellenőrizd indulás előtt

Mielőtt bárki meglátná, menj végig ezen a listán. Claude-ot is megkérheted, hogy nézze át a kész kódot:

- Nincs benne helyőrző, szögletes zárójel vagy „Lorem ipsum”.
- Minden szám, ár és név valós, és te adtad meg.
- A telefonszám és az e-mail-cím kattintásra a megfelelő alkalmazást nyitja meg.
- Minden képnek van szöveges leírása (alt).
- Az oldalcím és a leírás tömör, és pontosan azt ígéri, ami az oldalon van. Jó irányszám nagyjából 50–60 karakter a címre és 150–160 a leírásra, mert a találati listában a hosszabb szöveg levágódhat. Kötelező karakterkorlát viszont egyikre sincs: a Google a képernyőszélesség szerint vág, és a leírás helyett néha az oldal egy másik részletét mutatja.
- Telefonon semmi nem lóg ki oldalra, és minden gomb elég nagy az ujjnak.

Részletes, csoportosított változatért használd a [honlap átnézése indulás előtt](/promptok/honlap-atnezese-indulas-elott/) promptot.

**Űrlap kell?** Egy statikus oldalon az űrlap magától nem küld levelet, valakinek fogadnia kell az adatokat. Három megoldás közül választhatsz:

- **Nincs űrlap, csak kattintható telefon és e-mail.** Kis vállalkozásnak kezdésnek ez a legegyszerűbb, és adatkezelési gondot sem okoz.
- **Netlify Forms**, ha a Netlify-on tárolod az oldalt. A Netlify leírása szerint az űrlapot a feltöltéskor ismeri fel a HTML-ben. Kérd Claude-tól, hogy a form elem kapjon `data-netlify="true"` jelölést, és kapcsold be az űrlapfelismerést a Netlify felületén. Az aktuális ingyenes keretet a Netlify árlistáján nézd meg.
- **Külső űrlapszolgáltatás vagy a tárhelyed levélküldője.** Ezek bármilyen tárhellyel működnek. A szolgáltató megadja a címet, ahova az űrlap küldjön, Claude pedig beépíti.

Ha űrlapot használsz, adatkezelési tájékoztató is kell (lásd a következő pontot).

## 6. Jogi minimum magyar oldalhoz

*Ez a rész általános tájékoztatás, nem jogi tanácsadás. A saját helyzetedről kérdezz jogászt vagy könyvelőt.*

- **Impresszum.** Ha vállalkozásként üzemelteted az oldalt, az elektronikus kereskedelmi szolgáltatásokról szóló 2001. évi CVIII. törvény (Ekertv.) 4. §-a szerint közölnöd kell a szolgáltató alapadatait, többek között a nevet, a székhelyet, az elérhetőséget és a nyilvántartási adatokat. A tárhelyszolgáltató adatai is bele szoktak kerülni.
- **Adatkezelési tájékoztató.** Ha személyes adatot gyűjtesz, például űrlappal vagy látogatottságmérővel, a GDPR szerint tájékoztatnod kell a látogatót, mit, miért és meddig kezelsz.
- **Sütik.** Ha egy mérő- vagy hirdetési eszköz sütit tesz a látogató gépére, ahhoz előzetes hozzájárulás kell. A legegyszerűbb, ha induláskor nem teszel fel ilyet.

Claude segít a szövegek vázlatában, de a valós adatokat neked kell beírnod, és érdemes szakemberrel átnézetned. Hogy mit ne másolj be közben a chatbe, azt a [Mit ne írj be az AI-ba?](/utmutatok/mit-ne-irj-be-az-ai-ba/) útmutató foglalja össze.

## 7. Töltsd le a kész fájlokat

Fontos tudnod: amit Claude-ban megosztasz, az nem nyilvános weboldal. A súgó szerint a megosztott artifactok megnyitásához a látogatónak is Claude-fiók kell, és az ingyenes csomagban linkes megosztás sincs. Az oldalt le kell töltened, és máshol kell közzétenned.

- **Chatben készült oldal:** kérd, hogy a végleges változatot adja oda letölthető `index.html` fájlként. Ha több fájl van (képek, külön CSS), kérd egy .zip csomagba.
- **Design sablonnal készült oldal:** az Exportálás menüben választhatod az önálló HTML-fájlt vagy a .zip csomagot.

Nyisd meg a letöltött `index.html`-t a saját böngésződben. Ha ott minden jó, mehet tovább. A kezdőlap fájljának `index.html` legyen a neve, és a mappa legfelső szintjén legyen, mert a tárhelyek ezt nyitják meg alapból. **Ezt a mappát őrizd meg:** ez az oldalad mesterpéldánya, minden későbbi módosítás ebből indul.

## 8. Tedd fel az internetre

Három bevált lehetőség van. Mindhárom ad ingyenes HTTPS-t, vagyis a böngésző lakatot mutat majd a címsorban.

**A) Netlify Drop: a leggyorsabb.** A Netlify leírása szerint:

1. Nyisd meg az `app.netlify.com/drop` oldalt.
2. Húzd rá a mappát vagy a .zip fájlt.
3. Nyisd meg a kapott `netlify.app` végű címet.

Belépés nélkül is feltöltheted, de két dologra figyelj. Az így feltöltött oldalt a Netlify ideiglenes jelszóval védi, amíg regisztrációval át nem veszed, ezért **azonnal regisztrálj, és vedd át**. Az újabb fiókoknál az átvett oldal alapból privát is lehet, ilyenkor a beállításoknál kell nyilvánossá tenned. A Netlify azt javasolja, hogy a mappa 50 MB alatt maradjon. Az ingyenes csomag havi keretből gazdálkodik, és a beszámolók szerint minden élesítés is ebből fogy, ezért ne tölts fel minden apró javítás után.

**B) GitHub Pages: ingyenes és tartós.** Ez az út vezet tovább a haladó módszerhez is:

1. Regisztrálj a GitHubon, és hozz létre egy új, nyilvános tárolót (repository).
2. Az „Add file > Upload files” gombbal töltsd fel a fájlokat, köztük az `index.html`-t.
3. A tárolóban nyisd meg a Settings menüt, a bal oldali sávban a Pages pontot.
4. A „Build and deployment” résznél a Source legyen „Deploy from a branch”, az ág a `main`, a mappa a `/(root)`, majd Save.

Pár perc múlva az oldal megjelenik a `felhasznalonev.github.io/tarolonev` címen.

**C) Magyar tárhely: ha céges e-mail-cím is kell.** Ha a domainnel együtt `bori@domained.hu` típusú címet is szeretnél, a hazai tárhelycsomag gyakran a legkényelmesebb. A fájlokat a tárhely webes fájlkezelőjében vagy FTP-programmal töltöd fel, jellemzően a `public_html` mappába. A pontos helyet a szolgáltatód súgója írja meg.

## 9. Kösd be a saját domainedet

A `netlify.app` vagy `github.io` végű cím kipróbálásra jó, de egy vállalkozásnak saját domain kell.

**A .hu domain:** a domain.hu Domainregisztrációs Szabályzata szerint magánszemélyként (18 éves kortól) és cégként is igényelhetsz egy regisztrátornál, ami gyakran maga a tárhelyszolgáltató. A feltételesen bejegyzett domaint 8 napig nyilvánosan listázzák, és ha ezalatt nem érkezik kifogás, véglegesen a tiéd. Ezzel számolj az indulási dátumnál.

**A bekötés:** a domainkezelőd DNS-beállításaiban kell rekordokat felvenned. Ha a fájlokat magyar tárhelyre töltötted, ott gyakran nincs teendőd, mert a szolgáltató beállítja. A Netlify és a GitHub Pages hivatalos leírása szerint ezek az értékek kellenek:

| | **Netlify** | **GitHub Pages** |
|---|---|---|
| Fő domain (`domained.hu`) | ALIAS vagy ANAME rekord `apex-loadbalancer.netlify.com` értékkel, ha nincs ilyen, A rekord `75.2.60.5` értékkel | Négy A rekord: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `www` aldomain | CNAME rekord: `oldalneved.netlify.app` | CNAME rekord: `felhasznalonev.github.io` |
| Ezután | A Netlify felületén add hozzá a domaint az oldalhoz | A Settings > Pages menüben írd be a Custom domain mezőbe, mentsd, majd kapcsold be az Enforce HTTPS-t |

Ha elakadsz, másold be Claude-nak a domainkezelőd képernyőjének feliratait, és kérdezd meg, melyik mezőbe mi kerüljön. Jelszót és belépési kódot közben soha ne másolj be. Mindkét szolgáltató szerint egy DNS-módosítás akár egy napig is eltarthat, mire mindenhol érvényes, és a GitHubnál a HTTPS-kapcsoló is ennyi idő alatt válik elérhetővé.

## 10. Jelentkezz be a keresőkhöz

Az élő oldalt a Google nem feltétlenül veszi észre azonnal:

1. Regisztráld az oldalt a Google Search Console-ban és a Bing Webmaster Toolsban.
2. Kérj Claude-tól `sitemap.xml` és `robots.txt` fájlt, töltsd fel őket, és add meg a sitemap címét mindkét helyen.
3. Kérd a kezdőlap indexelését a Search Console-ban.

Ha azt is szeretnéd, hogy a ChatGPT, a Claude vagy a Perplexity válaszaiban forrásként szerepelj, olvasd tovább a [GEO webfejlesztőknek](/utmutatok/geo-ai-indexeles-webfejlesztoknek/) útmutatót.

## 11. Így módosítsd később

Az első igazi kérdés indulás után jön: változott egy ár, új szolgáltatás lett, nyári szünet van. Az egyszerű úton ez négy lépés:

1. Nyiss új beszélgetést, és csatold a mesterpéldányt (az `index.html`-t).
2. Írd meg a változást a finomítás szabályai szerint, például: „A gyepesítés ára legyen 3500 Ft/m². Mást ne változtass, és add vissza a teljes fájlt letölthetően.”
3. Nézd meg az új változatot telefonon és asztali gépen is, és cseréld le vele a mesterpéldányt.
4. Töltsd fel újra. A Netlify-on az oldal felületén a „Production deploys” részre húzd az új mappát, a GitHubon töltsd fel ugyanazzal a névvel a fájlt, a tárhelyen pedig írd felül a régit.

Ha ez hetente előfordul, vagy rendszeresen jön új tartalom, érdemes átállni a haladó útra, ahol ezt Claude végzi helyetted.

## Haladó út: oldal, amit Claude tart karban

A haladó út lényege nem a bonyolultabb kód, hanem a munkamegosztás. Egyszer, Claude Code-dal úgy építed fel az oldalt, hogy utána a tartalmat egy mondattal frissíttethesd: „tegyél fel egy hírt a tavaszi akcióról”, „cseréld ki az árlistát erre”. Claude átírja, lefuttatja az ellenőrzést, élesít, és pár perc múlva kint van. Akár telefonról is.

**Mi kell hozzá?**

- **Pro vagy Max előfizetés.** Az Anthropic súgója szerint ezekkel egy előfizetésből használod a Claude-ot és a Claude Code-ot. A legegyszerűbb a Claude asztali alkalmazás „Code” lapja, ahol semmit nem kell külön telepíteni. A böngészős változat a `claude.ai/code` címen érhető el.
- **GitHub-fiók.** Itt él a projekted, minden változtatás visszakereshető, és innen frissül magától az élő oldal.

### 1. Válaszd szét a tartalmat és a dizájnt

Kérd Claude Code-tól, hogy statikus oldalgenerátorral építse fel az oldalt (például Eleventyvel vagy Astróval), és a tartalom külön mappába kerüljön, egyszerű szöveges fájlokba (Markdown vagy YAML). Egy hír egy fájl, az árlista egy fájl. Így egy tartalomfrissítés soha nem nyúl a dizájnhoz, és a kódot sem töri el.

> Építs statikus weboldalt Eleventyvel a meglévő index.html alapján. A szövegek, a szolgáltatások, az árak és a hírek kerüljenek egy content mappába, külön Markdown vagy YAML fájlokba, a dizájn és a sablonok pedig külön. Írd le egy rövid README-ben, melyik tartalom melyik fájlban van.

### 2. Írj szabályfájlt

A projekt gyökerébe kerülő `CLAUDE.md` fájlt Claude Code minden munkamenet elején elolvassa. Ez az oldalad házirendje. A legfontosabb benne az, hogy mit tehet meg magától, és mihez kell a jóváhagyásod:

```
# Bori Kertműhely weboldal: szabályok

## Önállóan élesítheted
- új hír a content/hirek mappába
- árak, nyitvatartás, elérhetőség frissítése
- elírások javítása

## Csak jóváhagyásom után
- dizájn, színek, menü, sablonok, új oldaltípus

## Élesítés előtt mindig
npm run check
Csak 0 hiba esetén mehet ki bármi.

## Stílus
Magyarul, tegezve. Kitalált adat, ár vagy vélemény tilos.
```

Az első változatot a [szabályfájl a kódoló AI-nak](/promptok/szabalyfajl-a-kodolo-ai-nak/) prompt megírja helyetted.

### 3. Építs be ellenőrzést

Kérj egy kis ellenőrző szkriptet, amely élesítés előtt végignézi a törött linkeket, a hiányzó oldalcímeket és leírásokat, a helyőrzőket és az irányszámnál jóval hosszabb meta-szövegeket. Ha hibát talál, semmi nem megy ki. Ez a biztosíték arra, hogy egy félresikerült frissítés ne kerüljön a látogatók elé.

### 4. Automatizáld az élesítést

Kérd meg Claude Code-ot, hogy állítson be GitHub Actions munkafolyamatot, amely minden mentés (push) után felépíti az oldalt, lefuttatja az ellenőrzést, és feltölti a GitHub Pagesre vagy a tárhelyedre. A tárhely jelszava soha ne kerüljön a kódba vagy a chatbe: a GitHub titkos változóként (Secrets) tárolja, a beállításnál te írod be.

### 5. Így néz ki a napi használat

Ettől kezdve a frissítés egy beszélgetés. Megnyitod a Claude Code-ot az asztali alkalmazásban, a böngészőben vagy a telefonodon, és megírod:

> Tegyél fel egy hírt: április 1-jétől indul a tavaszi gyepszellőztetés, időpontot telefonon lehet foglalni. Utána ellenőrizz, és ha minden rendben, élesíts.

Claude megírja a hírt a megfelelő fájlba, lefuttatja az ellenőrzést, menti, és a GitHub Actions pár perc alatt kiteszi az élő oldalra. Ha a szabályfájl szerint valamihez a jóváhagyásod kell, megáll, és megkérdez.

### 6. Opcionális: ütemezett frissítés

Ha rendszeresen kell új tartalom (heti ajánlat, havi kertészeti tanács), ütemezett feladatot is beállíthatsz. A Claude Code dokumentációja szerint ezek a „routine-ok” az Anthropic felhőjében futnak, így a géped lehet kikapcsolva is. A Pro, Max, Team és Enterprise csomagokban érhetők el, ha a webes Claude Code be van kapcsolva, és a `claude.ai/code/routines` oldalon kezelheted őket. A funkció jelenleg kutatási előzetes.

Ütemezett tartalomnál két szabályt mindenképp írj a szabályfájlba: ha nincs olyan anyag, ami eléri a minőségi szintet, ne menjen ki semmi; és tényt csak ellenőrizhető forrásból írhat. Különben az automatizmus gyorsan töltelékkel tölti meg az oldalt. Az első hetekben nézd át, amit kitett.

### Így működik az AIZone.hu is

Ez nem elmélet: az AIZone.hu pontosan így épül. A tartalom külön mappában van, a szerkesztési szabályokat egy `CLAUDE.md` rögzíti (például hogy dizájn csak jóváhagyással változhat, és hogy hír csak a fejlesztő cég saját bejelentéséből készülhet), minden élesítés előtt automatikus ellenőrzés fut, a GitHub Actions pedig feltölti az oldalt egy magyar tárhelyre. A kódot Claude írja, de hogy mi kerül ki, azt mindig ember dönti el.

## Mennyibe kerül?

| Tétel | Egyszerű út | Haladó út |
|---|---|---|
| Claude | Az ingyenes csomag elég | Pro vagy Max előfizetés |
| Tárhely | Netlify vagy GitHub Pages ingyenes kerettel, vagy fizetős magyar tárhely | Ugyanez |
| Domain | A .hu domain éves díja, regisztrátoronként eltér | Ugyanez |
| Űrlap | Nincs, vagy Netlify Forms, illetve űrlapszolgáltatás ingyenes kerettel | Ugyanez |

Az egyszerű út tehát akár csak a domain díjába kerül. Az árak gyakran változnak, ezért indulás előtt mindig nézd meg a szolgáltatók aktuális árlistáját.

## Gyakori hibák

- **Túl általános első kérés.** A „csinálj egy szép honlapot” ugyanolyan oldalt ad, mint bárki másnak. A konkrétum teszi a tiéddé.
- **Kitalált tartalom bent marad.** Mindig nézd át, nem csúszott-e be hihető, de nem létező adat. Véleményt csak valós ügyféltől idézz, az ő engedélyével.
- **Csak asztali gépen nézted meg.** A mintaoldal hibája is csak telefonon látszott.
- **Elveszett a mesterpéldány.** Ha nincs meg a legutóbbi fájl, minden módosítás nulláról indul. Őrizd meg, vagy tedd GitHubra.
- **Az oldal nincs átvéve a Netlify-on.** Belépés nélküli feltöltés után azonnal vedd át, különben a látogatók jelszót kérő oldalt látnak.
