---
title: "Hosszú dokumentum összefoglalása AI-jal: 5 lépés a hibák csökkentésére"
seo_title: "Hosszú dokumentum összefoglalása AI-jal"
summary: "Egy albérleti szerződésen megmutatjuk, mit hagy ki egy sima összefoglaló, és hogyan kérj idézettel ellenőrizhető, hiánylistás kivonatot egy hosszú iratból."
date: "2026-11-16"
updated: "2026-11-21"
minutes: 8
order: 13
related: [hosszu-dokumentum-osszefoglalasa, szerzodes-ertelmezese-kozerthetoen, alberlet-megtekintese-kerdesek, email-lanc-osszefoglalasa]
---
Egy hosszú dokumentumról az AI percek alatt átlátható kivonatot ír. Ez óriási segítség, és egyben a legnagyobb csapda is: az összefoglaló akkor is meggyőzően hangzik, ha kihagy egy fontos kivételt, vagy olyat állít, ami nincs is a szövegben. Hogy ez hogyan történik, azt egy konkrét példán a legkönnyebb megmutatni.

## Az eset: albérleti szerződés aláírás előtt

Kaptál egy 14 oldalas bérleti szerződést, holnap kellene aláírnod. Feltöltöd a PDF-et, és ezt írod:

> Foglald össze ezt a szerződést.

### Amit kapsz

> A szerződés egy budapesti lakás bérletére szól, egy évre. A havi bérleti díj 260 000 Ft, a kaució kéthavi díj. A rezsit a bérlő fizeti. A felek a szerződést felmondhatják. Háziállat tartása a bérbeadó engedélyével lehetséges.

Rendben lévőnek tűnik. Most nézzük meg, mi áll valójában a szerződésben:

- **A felmondás:** a szerződés határozott idejű, és csak a bérbeadó mondhatja fel súlyos szerződésszegés esetén. Ha te korábban költözöl ki, három havi bérleti díjat kell fizetned. Az összefoglaló „felmondhatják” szava ezt teljesen elfedi.
- **A kaució:** a szerződés szerint a kiköltözéskor a tisztasági festés díját automatikusan levonják belőle. Erről az összefoglaló nem szól.
- **A rezsi:** a szerződés szerint a közös költséget a bérbeadó fizeti, a bérlő csak a fogyasztás alapú díjakat. A „rezsit a bérlő fizeti” mondat ebben a formában nem igaz, a modell egy általános mintát vetített rá a szövegre.

Egyik hiba sem látszik az összefoglalóból. Pont ez a gond: a sima kivonat az átlagos szerződést írja le, nem a tiédet.

## A jobb kérés

Három dolgot kell megmondanod: mire kell az összefoglaló, hogy minden állítást a szövegből igazoljon, és hogy a hiányokat is keresse.

```prompt
Holnap alá kell írnom ezt a bérleti szerződést, bérlőként.
Segíts eldönteni, mit vállalok vele.

1. Sorold fel, mit vállalok: fizetések, határidők, kötelezettségek.
2. Hogyan léphetek ki, és mibe kerül, ha korábban költözöm el.
3. Mi történik a kaucióval, és mit vonhatnak le belőle.
4. Minden állítás után add meg a pont számát, és idézd szó szerint
   a vonatkozó mondatot.
5. Ha valamit nem a szerződés mond, hanem általános szabály vagy
   következtetés, jelöld külön: [NEM A SZERZŐDÉSBŐL].
6. A végén sorold fel, mire nem tér ki a szerződés, amire egy
   bérleti szerződésben számítani lehetne.
```

### Ilyesmit kapsz

> **Korábbi kiköltözés:** a szerződés határozott idejű, a bérlő általi felmondásról nem rendelkezik. Ha a bérlő a határidő előtt kiköltözik, három havi bérleti díjnak megfelelő összeget fizet. (7.2. pont: „Amennyiben a Bérlő a bérleti jogviszony lejárta előtt a lakást elhagyja, …”)
> **Kaució:** a kiköltözéskor a tisztasági festés díja levonásra kerül. (9.4. pont: „…”)
> **Közös költség:** a bérbeadót terheli. (5.1. pont: „…”)
> **Felújítási kötelezettség:** [NEM A SZERZŐDÉSBŐL] Általános szabály szerint a bérlő a szokásos használatból eredő kopásért nem felel, de ezt a szerződés nem rögzíti.
>
> **Amire nem tér ki:** ki fizeti a háztartási gépek javítását; van-e leltár a bútorokról; mikor és hogyan jöhet be a bérbeadó a lakásba.

Ebből már látod, hol kell alkudnod (a három havi díj), mit kell írásba adatnod (leltár, gépek javítása), és melyik állítást kell egy szakemberrel tisztáznod (a kopás).

### Miért fontos a [NEM A SZERZŐDÉSBŐL] jelölés?

A magyar jogi szövegek tele vannak olyan fordulatokkal, mint „ellenkező megállapodás hiányában” vagy „a Ptk. rendelkezései szerint”. Ilyenkor a modell szívesen kiegészíti a szöveget azzal, amit általában tud a törvényről. Ez néha hasznos, de keveredik azzal, amit a te szerződésed mond. A jelöléssel szétválasztod a kettőt. Hogy az általános szabály nálad hogyan érvényesül, azt jogász tudja megmondani.

## A számokat a végén mindig te nézd meg

Az összegek, a dátumok és a határidők azok, amelyeknél egy elírás a legtöbbe kerül, és a modell itt is tévedhet. Írd ki magadnak egy rövid listába, mindegyik mellé a pont számát, és pipáld ki az eredetiben:

| Mi? | Összefoglaló szerint | Pont | Ellenőrizve |
|---|---|---|---|
| Havi bérleti díj | 260 000 Ft | 4.1. | ✓ |
| Kaució | kéthavi díj | 9.1. | ✓ |
| Fizetési határidő | minden hónap 5. napja | 4.3. | ✓ |
| Korai kiköltözés díja | három havi díj | 7.2. | ✓ |

Öt perc, és biztos lehetsz benne, hogy a számok stimmelnek.

## Ha a modell nem olvasta végig

Nagyon hosszú vagy rossz minőségű dokumentumnál előfordul, hogy a modell csak egy részét dolgozza fel, és ezt nem mindig mondja meg. Néhány jel és megoldás:

- **Gyors próba:** kérdezd meg, mi a dokumentum utolsó pontja, és mi áll benne. Ha nem tudja, vagy mást mond, mint ami ott van, nem olvasta végig.
- **Szkennelt PDF:** ha a dokumentum fotóból vagy szkennelésből készült, és nem tudod kijelölni benne a szöveget, a modell rosszabbul olvassa. Számoknál ez különösen veszélyes. Ilyenkor kérd meg, hogy előbb írja ki szó szerint az egyik oldalt, és nézd meg, mennyire pontos.
- **Táblázatok:** a PDF-be ágyazott táblázatoknál az oszlopok összecsúszhatnak. Ha a lényeg táblázatban van, inkább másold ki Excelbe, vagy kérdezz rá soronként.
- **Túl hosszú szöveg:** bontsd fejezetekre, kérj mindegyikről összefoglalót ugyanazzal a kéréssel, majd a részekből egy végsőt. Lassabb, de a dokumentum közepe sem sikkad el.

## Kié a dokumentum?

Mielőtt bármit feltöltesz, gondold végig, szabad-e. A saját bérleti szerződésed a tiéd. Egy ügyfél szerződése, egy belső céges anyag vagy mások személyes adatait tartalmazó irat viszont nem. Ha kétséges, töröld belőle a neveket, címeket és azonosítókat, vagy kérdezd meg, megoszthatod-e. Részletek: [Mit ne írj be egy AI-csevegőbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)

Kész kérések: a [hosszú dokumentum összefoglalása](/promptok/hosszu-dokumentum-osszefoglalasa/) és a [szerződés vagy ÁSZF közérthetően](/promptok/szerzodes-ertelmezese-kozerthetoen/) prompt már idézetet és hiánylistát is kér, lakáskeresésnél pedig az [albérlet megtekintésére](/promptok/alberlet-megtekintese-kerdesek/) írt kérdéslista jön jól.

## Mire figyelj?

- **A sima összefoglaló az átlagos dokumentumot írja le, nem a tiédet.** Mindig mondd meg, mire kell, és kérj idézetet.
- **Idézet nélkül ne higgy el semmit.** Ha egy állításhoz nem tud szó szerinti mondatot adni, az gyanús.
- **A hiányok legalább olyan fontosak, mint a leírtak.** Mindig kérdezz rá, mire nem tér ki a szöveg.
- **Nagy tétnél szakember dönt.** Lakásvásárlás, hitel, munkaszerződés vagy orvosi lelet esetén az AI összefoglalója arra jó, hogy felkészülten kérdezz. Ez az útmutató nem jogi tanácsadás.
