---
title: "Online értékesítés AI-jal haladóknak: leadtől a lezárásig"
seo_title: "Online értékesítés AI-jal: haladó útmutató"
summary: "Leadminősítés, felkészülés hívásra, követő üzenetsor, kifogáskezelés, árajánlat és csővezeték-elemzés AI-jal, adatvédelmi fegyelemmel."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 15
order: 38
toc: true
related: [leadminosito-szempontrendszer, ajanlatkovetes-tobb-lepesben, kifogaskezelesi-kezikonyv, ertekesitesi-csovezetek-elemzese]
---
Az értékesítésben az AI-t a legtöbben e-mail-íróként használják. Ez hasznos, de a nagyobb nyereség máshol van: a leadek rangsorolásában, a hívásra való felkészülésben, a követés fegyelmében és abban, hogy a csővezeték adataiból kiderüljön, hol vesznek el az üzletek. Ez az útmutató egy online értékesítési folyamat minden szakaszán végigmegy, B2B és B2C helyzetekben egyaránt.

Egy dolgot az elején érdemes rögzíteni: az értékesítés tele van személyes adattal. Mielőtt bármit bemásolnál egy AI-ba, olvasd el a 8. részt.

## 1. Leadminősítés: kivel érdemes most foglalkozni?

A legdrágább erőforrás az értékesítő ideje. Egy jó minősítési szempontrendszer megmondja, melyik leadre kell ma rátelefonálni, és melyiket lehet automatikus ápolásra hagyni. Ismert keretrendszerek is léteznek erre (például BANT: költségkeret, döntési jogkör, igény, időzítés), de jobb, ha a saját lezárt üzleteidből építed fel a szempontokat.

```prompt
Itt van [SZÁM] lezárt üzletünk összefoglalója személyes adatok nélkül: iparág, cégméret, honnan jött a lead, első kapcsolatfelvétel módja, mennyi idő alatt zárult, nyertük vagy elvesztettük, és ha elvesztettük, miért.

[TÁBLÁZAT]

1. Milyen jellemzők különböztetik meg a megnyert üzleteket az elvesztettektől? Csak azt írd, amit az adat ténylegesen mutat, és jelezd, ha egy mintázat túl kevés eseten alapul.
2. Ebből javasolj egy pontozási szempontrendszert legfeljebb hat szemponttal, súlyozással.
3. Írd le, milyen pontszám fölött javasolsz azonnali személyes kapcsolatfelvételt, és alatta mit.
```

A pontozást aztán a CRM-ben vagy egy táblázatban magad vezeted be, az AI csak a szempontokat segít megtalálni. Kész szempontrendszer-sablont ad a [leadminősítő szempontrendszer](/promptok/leadminosito-szempontrendszer/) prompt.

## 2. Felkészülés egy hívásra tíz perc alatt

Egy jó első hívás azon múlik, mennyire érted az ügyfél helyzetét, mielőtt megszólal. Az AI-val gyorsan összerakhatsz egy felkészülési lapot nyilvános forrásokból: a cég weboldala, friss hírei, álláshirdetései (ezekből sokszor kiderül, mire készülnek), éves beszámolója.

```prompt
Hívásra készülök a(z) [CÉG NEVE] céggel. Itt vannak a nyilvános információk, amelyeket összegyűjtöttem: [WEBOLDAL SZÖVEGE, HÍREK, ÁLLÁSHIRDETÉSEK].

Mi ezt kínáljuk: [SAJÁT AJÁNLAT EGY BEKEZDÉSBEN].

Készíts egyoldalas felkészülési lapot:
1. Mivel foglalkozik a cég, és mi változik náluk most (növekedés, új piac, átszervezés)?
2. Milyen problémáik lehetnek, amelyekre a mi ajánlatunk választ ad? Mindegyiknél jelöld, melyik forrásból következtetsz rá.
3. Öt nyitott kérdés a hívásra, amelyek a helyzetüket tárják fel, nem az ajánlatunkat tolják.
4. Két valószínű kifogás és egy-egy lehetséges válasz.

Ami az anyagból nem derül ki, azt jelöld feltételezésként.
```

Ha az AI-eszközöd tud weben keresni, a forrásgyűjtést is rábízhatod, de ilyenkor minden állítást ellenőrizz a hivatkozott oldalon. Hívás előtt egy rossz adat (régi vezető, rég lezárt projekt) többet árt, mint ha nem tudnál semmit.

## 3. Követés: a legtöbb üzlet itt vész el

A lezárások jelentős része nem az első, hanem a sokadik kapcsolatfelvétel után jön, mégis sokan egy-két levél után feladják. Az AI-val előre megírhatsz egy követő üzenetsort, amelynek minden eleme új értéket ad, nem csak azt kérdezi, hogy „láttad-e az előzőt”.

```prompt
Írj öt lépésből álló követő üzenetsort egy ajánlat után, amire nem jött válasz.

Helyzet: [MIT AJÁNLOTTUNK, KINEK, MIKOR]. A címzett szerepköre: [PÉLDÁUL PÉNZÜGYI VEZETŐ].

Szabályok:
- Minden üzenet adjon valami újat: egy releváns esetet, egy számítást, egy kérdést a helyzetükről, egy egyszerűbb első lépést.
- Időzítés: 2., 5., 10., 17. és 30. nap. Írd mindegyik mellé, milyen csatornán menjen (e-mail, telefon, LinkedIn).
- Legfeljebb 90 szó üzenetenként, egyetlen kérdéssel vagy kéréssel a végén.
- Az utolsó üzenet tisztességesen zárja le a szálat, és hagyjon nyitva egy ajtót.
- Ne használj nyomasztó vagy hamis sürgetést.
```

A szekvenciát egyszer kell jól megírni, aztán ügyfelenként csak a konkrétumokat cseréled. Az [ajánlatkövetés több lépésben](/promptok/ajanlatkovetes-tobb-lepesben/) prompt egy kidolgozott változatot ad.

## 4. Kifogáskezelés: kézikönyv a csapatnak

A kifogások szinte mindig ugyanazok: drága, nem most, már van megoldásunk, meg kell beszélnem a főnökömmel. A tapasztalt értékesítő tudja rájuk a választ, a kezdő nem. Az AI segít a csapat tudását egy kézikönyvbe gyűjteni.

1. Gyűjtsd össze a hívásjegyzetekből a kifogásokat és azokat a válaszokat, amelyek után tovább ment az üzlet.
2. Kérd meg az AI-t, hogy csoportosítsa őket, és minden kifogásnál írja le, mi lehet mögötte valójában (az „drága” gyakran azt jelenti: nem látom, miért ér ennyit).
3. Minden kifogáshoz kérj tisztázó kérdést, nem csak választ. A jó kifogáskezelés kérdéssel kezdődik.
4. Gyakorold: kérd meg az AI-t, hogy játssza el a nehéz ügyfelet, és értékelje utána a válaszaidat.

```prompt
Játszd el egy [SZEREPKÖR] ügyfelet, aki érdeklődik a(z) [AJÁNLAT] iránt, de szkeptikus. A fő kifogása: [KIFOGÁS]. Légy reális, ne add meg magad két mondat után.

Tíz váltás után lépj ki a szerepből, és értékeld a válaszaimat: mit csináltam jól, hol toltam az ajánlatot kérdezés helyett, és mit mondanál másképp.
```

Kész struktúrát a [kifogáskezelési kézikönyv](/promptok/kifogaskezelesi-kezikonyv/) prompt ad, az árkifogásra pedig külön az [árkifogás kezelése](/promptok/arkifogas-kezelese/).

## 5. Árajánlat, amit a döntéshozó is megért

Az ajánlatot gyakran nem az olvassa, akivel tárgyaltál, hanem a főnöke, aki három percet szán rá. Ezért az első oldalnak önmagában is meg kell állnia:

- **A helyzetük** az ő szavaikkal, ahogy a megbeszélésen elmondták.
- **A javasolt megoldás** egy bekezdésben.
- **Az eredmény,** lehetőleg számszerűen, és honnan jön a szám.
- **A költség és a következő lépés.**

Az AI-tól kérhetsz vezetői összefoglalót a részletes ajánlatból, de a számokat mindig te ellenőrizd. A megtérülési számítást (ha szerepel) kérd lépésenként levezetve, hogy lásd a feltételezéseket, és hogy az ügyfél is ellenőrizni tudja. A [vezetői összefoglaló árajánlatból](/promptok/arajanlat-vezetoi-osszefoglaloja/) prompt pontosan erre készült.

## 6. Hívás után: jegyzetből következő lépés

A hívás utáni öt perc dönti el, mi kerül a CRM-be. Diktáld el a jegyzeteidet (erről a [diktálás ChatGPT-ben](/utmutatok/diktalas-chatgpt-ben/) útmutató szól), és kérj belőle strukturált összefoglalót:

```prompt
Itt a jegyzetem egy értékesítési hívásról: [JEGYZET, SZEMÉLYES ADATOK NÉLKÜL].

Készíts belőle:
1. Háromsoros összefoglalót a CRM-be.
2. Az ügyfél problémáit és céljait, az ő szavaival.
3. A döntési folyamatot: ki dönt, ki befolyásol, mi az időzítés, mi a költségkeret, ha elhangzott.
4. A megállapodott következő lépést dátummal, és hogy kié a feladat.
5. Amit nem tudtunk meg, de kellene, és a következő hívásra kérdésként.
6. Egy rövid, közvetlen hangú köszönő és összefoglaló e-mailt az ügyfélnek.
```

## 7. Csővezeték-elemzés: hol vesznek el az üzletek?

Havonta egyszer töltsd le a csővezeték adatait (személyes adat nélkül: szakasz, érték, forrás, mennyi napja áll az adott szakaszban), és nézd meg az AI-val:

```prompt
Itt van az értékesítési csővezetékünk exportja: [TÁBLÁZAT].

1. Melyik szakaszok között a legnagyobb a lemorzsolódás?
2. Mely üzletek állnak a szokásosnál jóval tovább egy szakaszban? Ezek kockázatosak.
3. Van-e különbség a leadforrások között a lezárási arányban és az átfutási időben?
4. Ha a jelenlegi arányok maradnak, mekkora lezárt érték várható a következő hónapban? Írd le a számítás menetét és a bizonytalanságát.
5. Három konkrét javaslat, sorrendben.

Ahol az adat kevés a következtetéshez, mondd ki.
```

A számításokat lehetőleg úgy kérd, hogy az AI kódot futtatva számoljon, ne fejben. A legtöbb nagy csevegő erre képes, ha táblázatot töltesz fel. Részletesebb sablont az [értékesítési csővezeték elemzése](/promptok/ertekesitesi-csovezetek-elemzese/) prompt ad.

## 8. Adatvédelem: ami nem promptba való

- **Személyes adat:** nevet, e-mail-címet, telefonszámot, magánszemélyre utaló részletet ne másolj be ingyenes, személyes AI-fiókba. Cseréld kódra („Ügyfél A”, „Cég 12”).
- **Céges csomag:** ha a cégnél rendszeresen használjátok, céges előfizetést használjatok, és nézzétek meg, mit vállal a szolgáltató az adatok tárolásáról és a modelltanításról.
- **Hívásfelvétel:** hívás rögzítéséhez és átiratának AI-feldolgozásához a résztvevők tájékoztatása, sok esetben hozzájárulása kell.
- **Ügyfél bizalmas adatai:** amit az ügyfél titoktartás mellett osztott meg (árak, belső számok), az se kerüljön ellenőrizetlen eszközbe.

Ez nem jogi tanácsadás. A GDPR szerinti teendőidről kérd ki adatvédelmi szakember véleményét.

## Mire figyelj?

- A minősítési szempontokat a saját lezárt üzleteidből vezesd le, ne átvett sablonból.
- Felkészülésnél minden webről jött állítást ellenőrizz, és jelöltesd a feltételezéseket.
- A követő üzenetek mindegyike adjon új értéket, és kerüld a hamis sürgetést.
- Árajánlatnál és előrejelzésnél kérj levezetést, és a számokat te ellenőrizd.
- Személyes adat helyett kódot használj, és céges használathoz céges csomagot.
