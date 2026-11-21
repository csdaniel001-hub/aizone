---
title: "Online értékesítés AI-jal haladóknak: az érdeklődőtől a lezárásig"
seo_title: "Online értékesítés AI-jal: haladó útmutató"
summary: "Érdeklődők rangsorolása, felkészülés hívásra, utánkövetés, kifogáskezelés, árajánlat és a pipeline elemzése AI-jal, adatvédelmi fegyelemmel."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 38
toc: true
related: [leadminosito-szempontrendszer, ajanlatkovetes-tobb-lepesben, kifogaskezelesi-kezikonyv, ertekesitesi-csovezetek-elemzese]
---
Az értékesítésben a legtöbben e-mail-írásra használják az AI-t. Ez is hasznos, de máshol nagyobb a nyereség: az érdeklődők rangsorolásában, a hívásokra való felkészülésben, a következetes utánkövetésben, és abban, hogy az értékesítési adatokból kiderüljön, hol vesznek el az üzletek. Ez az útmutató egy online értékesítési folyamat minden szakaszán végigmegy, cégeknek és magánszemélyeknek értékesítők számára egyaránt.

Egy dolgot már az elején rögzítsünk: az értékesítés tele van személyes adattal. Mielőtt bármit bemásolnál egy AI-ba, olvasd el a 8. részt.

## 1. Kivel foglalkozz most? Az érdeklődők minősítése

Az értékesítő ideje a legdrágább erőforrás. Egy jó minősítési szempontrendszer megmutatja, melyik érdeklődőt (leadet) kell még ma felhívni, és melyiket lehet automatikus gondozásra, például hírlevélsorozatra bízni. Léteznek ismert keretrendszerek is (az egyik legismertebb a BANT, amely a keretet, a döntési jogkört, az igényt és az időzítést vizsgálja), de jobb, ha a saját lezárt üzleteidből vezeted le a szempontokat.

```prompt
Itt van [SZÁM] lezárt üzletünk összefoglalója, személyes adatok nélkül: iparág, cégméret, honnan jött az érdeklődő, hogyan vettük fel vele először a kapcsolatot, mennyi idő alatt zárult, megnyertük vagy elvesztettük, és ha elvesztettük, miért.

[TÁBLÁZAT]

1. Milyen jellemzők különböztetik meg a megnyert üzleteket az elvesztettektől? Csak azt írd le, amit az adat ténylegesen mutat, és jelezd, ha egy összefüggés túl kevés eseten alapul.
2. Ebből javasolj pontozási szempontrendszert legfeljebb hat szemponttal és súlyozással.
3. Írd le, milyen pontszám fölött javasolsz azonnali személyes megkeresést, és mi legyen alatta.
```

A pontozást utána a CRM-ben vagy egy táblázatban te magad vezeted be, az AI csak a szempontok megtalálásában segít. Kész sablont ad a [leadminősítő szempontrendszer és pontozás](/promptok/leadminosito-szempontrendszer/) prompt.

## 2. Felkészülés egy hívásra tíz perc alatt

Egy jó első hívás azon múlik, mennyire érted az ügyfél helyzetét, mielőtt megszólal. Az AI-val nyilvános forrásokból gyorsan összeállíthatsz egy felkészülési lapot: a cég weboldalából, friss híreiből, álláshirdetéseiből (ezekből sokszor kiderül, mire készülnek) és a nyilvános beszámolóiból.

```prompt
Hívásra készülök a(z) [CÉG NEVE] céggel. Ezeket a nyilvános információkat gyűjtöttem össze: [WEBOLDAL SZÖVEGE, HÍREK, ÁLLÁSHIRDETÉSEK].

Ezt kínáljuk: [SAJÁT AJÁNLAT EGY BEKEZDÉSBEN].

Készíts egyoldalas felkészülési lapot:
1. Mivel foglalkozik a cég, és mi változik most náluk (növekedés, új piac, átszervezés)?
2. Milyen problémáik lehetnek, amelyekre a mi ajánlatunk megoldást ad? Mindegyiknél jelöld, melyik forrásból következtetsz rá.
3. Öt nyitott kérdés a hívásra, amely a helyzetüket tárja fel, és nem az ajánlatunkat erőlteti.
4. Két valószínű kifogás, és mindegyikre egy lehetséges válasz.

Amit az anyagból nem lehet tudni, azt jelöld feltételezésként.
```

Ha az AI-eszközöd tud keresni a weben, a forrásgyűjtést is rábízhatod, de ilyenkor minden állítást ellenőrizz a hivatkozott oldalon. Egy téves adat (egy régi vezető neve, egy rég lezárt projekt) többet árt a hívásnak, mintha semmit sem tudnál.

## 3. Utánkövetés: itt vész el a legtöbb üzlet

Sok üzlet csak többszöri megkeresés után zárul, mégis sokan egy-két levél után feladják. Az AI-val előre megírhatsz egy utánkövető levélsorozatot, amelynek minden eleme ad valami újat, és nem csak annyit kérdez, hogy „megkaptad-e az előzőt”.

```prompt
Írj öt lépésből álló utánkövető sorozatot egy ajánlathoz, amelyre nem jött válasz.

Helyzet: [MIT AJÁNLOTTUNK, KINEK, MIKOR]. A címzett munkaköre: [PÉLDÁUL PÉNZÜGYI VEZETŐ].

Szabályok:
- Minden üzenet adjon valami újat: egy hasonló ügyfél esetét, egy számítást, egy kérdést a helyzetükről, vagy egy egyszerűbb első lépést.
- Időzítés: a 2., 5., 10., 17. és 30. nap. Mindegyik mellé írd oda, milyen csatornán menjen (e-mail, telefon, LinkedIn).
- Üzenetenként legfeljebb 90 szó, a végén egyetlen kérdéssel vagy kéréssel.
- Az utolsó üzenet tisztességesen zárja le a szálat, de hagyja nyitva a lehetőséget.
- Ne használj nyomasztó vagy hamis sürgetést.
```

A sorozatot egyszer kell jól megírni, utána ügyfelenként csak a konkrétumokat cseréled. Kidolgozott változatot ad az [ajánlatkövetés több lépésben, elhalt ügyletre](/promptok/ajanlatkovetes-tobb-lepesben/) prompt.

## 4. Kifogáskezelés: kézikönyv a csapatnak

A kifogások szinte mindig ugyanazok: drága, most nem aktuális, már van megoldásunk, meg kell beszélnem a főnökömmel. A tapasztalt értékesítő tudja rájuk a választ, a kezdő nem. Az AI segít a csapat tudását egy kézikönyvbe gyűjteni.

1. Gyűjtsd össze a hívásjegyzetekből a kifogásokat, és azokat a válaszokat, amelyek után tovább haladt az üzlet.
2. Kérd meg az AI-t, hogy csoportosítsa őket, és minden kifogásnál írja le, mi lehet mögötte valójában. A „drága” például gyakran azt jelenti: nem látom, miért ér ennyit.
3. Minden kifogáshoz kérj tisztázó kérdést is, ne csak választ. A jó kifogáskezelés kérdéssel kezdődik.
4. Gyakorolj: kérd meg az AI-t, hogy játssza el a nehéz ügyfelet, és utána értékelje a válaszaidat.

```prompt
Játszd el egy [MUNKAKÖR] munkakörű ügyfél szerepét, aki érdeklődik a(z) [AJÁNLAT] iránt, de szkeptikus. A fő kifogása: [KIFOGÁS]. Légy valószerű, ne add be a derekad két mondat után.

Tíz váltás után lépj ki a szerepből, és értékeld a válaszaimat: mit csináltam jól, hol erőltettem az ajánlatot kérdezés helyett, és mit mondanál másképp.
```

Kész szerkezetet ad a [kifogáskezelési kézikönyv a csapatnak](/promptok/kifogaskezelesi-kezikonyv/) prompt, az árra vonatkozó ellenvetéshez pedig külön az [árkifogás kezelése](/promptok/arkifogas-kezelese/).

## 5. Árajánlat, amelyet a döntéshozó is megért

Az ajánlatot gyakran nem az olvassa, akivel tárgyaltál, hanem a főnöke, aki három percet szán rá. Ezért az első oldalnak önmagában is meg kell állnia:

- **A helyzetük,** úgy, ahogy a megbeszélésen ők maguk elmondták.
- **A javasolt megoldás** egy bekezdésben.
- **A várható eredmény,** lehetőleg számszerűen, és hogy honnan jön a szám.
- **A költség és a következő lépés.**

A részletes ajánlatból az AI megírja a vezetői összefoglalót, de a számokat mindig te ellenőrizd. Ha megtérülési számítás is szerepel benne, kérd lépésenként levezetve, hogy lásd a feltételezéseket, és az ügyfél is ellenőrizhesse őket. Pontosan erre készült az [árajánlat vezetői összefoglalója](/promptok/arajanlat-vezetoi-osszefoglaloja/) prompt.

## 6. Hívás után: a jegyzetből következő lépés

A hívás utáni öt perc dönti el, mi kerül be a CRM-be. Diktáld el a jegyzeteidet (erről a [diktálás ChatGPT-ben](/utmutatok/diktalas-chatgpt-ben/) útmutató szól), és kérj belőle rendezett összefoglalót:

```prompt
Ez a jegyzetem egy értékesítési hívásról: [JEGYZET, SZEMÉLYES ADATOK NÉLKÜL].

Készíts belőle:
1. Háromsoros összefoglalót a CRM-be.
2. Az ügyfél problémáit és céljait, az ő szavaival.
3. A döntési folyamatot: ki dönt, ki befolyásolja, mi az időzítés, és mekkora a keret, ha elhangzott.
4. A megbeszélt következő lépést dátummal, és hogy kinek a feladata.
5. Amit nem tudtunk meg, de tudnunk kellene, kérdésként a következő hívásra.
6. Egy rövid, közvetlen hangú köszönő és összefoglaló e-mailt az ügyfélnek.
```

## 7. Hol vesznek el az üzletek? A pipeline elemzése

Havonta egyszer töltsd le az értékesítési folyamatban lévő üzletek adatait, vagyis a pipeline-t (személyes adatok nélkül: szakasz, érték, forrás, hány napja áll az adott szakaszban), és nézd át az AI-val:

```prompt
Itt az értékesítési pipeline-unk exportja: [TÁBLÁZAT].

1. Melyik két szakasz között esik ki a legtöbb üzlet?
2. Mely üzletek állnak a szokásosnál jóval tovább egy szakaszban? Ezek kockázatosak.
3. Van-e különbség az érdeklődők forrásai között a lezárási arányban és az átfutási időben?
4. Ha a mostani arányok maradnak, mekkora lezárt érték várható a következő hónapban? Írd le a számítás menetét és a bizonytalanságát.
5. Három konkrét javaslat, fontossági sorrendben.

Ha valamilyen következtetéshez kevés az adat, mondd ki.
```

A számításokat lehetőleg úgy kérd, hogy az AI kódot futtatva számoljon, ne fejben. A nagy chatbotok többsége erre képes, ha táblázatot töltesz fel. Részletesebb sablont az [értékesítési csővezeték elemzése CRM-exportból](/promptok/ertekesitesi-csovezetek-elemzese/) prompt ad.

## 8. Adatvédelem: ami nem való promptba

- **Személyes adat:** nevet, e-mail-címet, telefonszámot, magánszemélyre utaló részletet ne másolj be ingyenes, személyes AI-fiókba. Használj helyette kódot („A ügyfél”, „12-es cég”).
- **Céges csomag:** ha a cégnél rendszeresen használjátok, céges előfizetéssel dolgozzatok, és nézzétek meg, mit vállal a szolgáltató az adatok tárolásáról és arról, hogy tanítja-e rajtuk a modelljeit.
- **Hívásrögzítés:** a hívás felvételéhez és az átirat AI-os feldolgozásához a résztvevőket tájékoztatni kell, és sok esetben a hozzájárulásuk is kell.
- **Az ügyfél bizalmas adatai:** amit az ügyfél titoktartás mellett osztott meg (árak, belső számok), az se kerüljön ellenőrizetlen eszközbe.

Ez nem jogi tanácsadás. Az adatvédelmi (GDPR) teendőidről kérd ki szakember véleményét.

## Mire figyelj?

- A minősítési szempontokat a saját lezárt üzleteidből vezesd le, ne átvett sablonból.
- Felkészüléskor minden webről származó állítást ellenőrizz, és jelöltesd a feltételezéseket.
- Az utánkövető üzenetek mindegyike adjon valami újat, és kerüld a hamis sürgetést.
- Árajánlatnál és előrejelzésnél kérj levezetést, és a számokat te ellenőrizd.
- Személyes adat helyett kódot használj, céges használatra pedig céges csomagot.
