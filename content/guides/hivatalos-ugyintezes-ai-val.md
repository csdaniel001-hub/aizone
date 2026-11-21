---
title: "Hivatalos ügyintézés AI-jal: levelek, határozatok, nyomtatványok"
seo_title: "Hivatalos ügyintézés AI-jal: levél, határozat, kérelem"
summary: "Érthetetlen hivatalos levél, panasz egy szolgáltatónak, kérelem a hivatalnak? Így segít az AI megérteni és megírni, és ezekre ne használd."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 6
order: 47
related: [hivatalos-level-kozertheten, panaszlevel-szolgaltatonak, szerzodes-ertelmezese-kozerthetoen]
---
A hivatalos levelek nyelve sokszor nehezebb, mint maga az ügy. Egy határozat, egy szolgáltatói értesítés vagy egy biztosítói levél tele van hivatkozással és szakkifejezéssel, és könnyű elsiklani azon az egy mondaton, ami valójában számít: a határidőn. Az AI ebben jó tolmács. Közérthetővé teszi a szöveget, kigyűjti a teendőket, és segít megírni a választ.

Arra viszont nem jó, hogy eldöntse helyetted, mi a jogod. Ez az útmutató megmutatja, mire használd, és hol kell megállnod.

*Ez az útmutató nem jogi tanácsadás. Ha egy ügyben pénz, határidő vagy jogvesztés a tét, kérj segítséget szakembertől.*

## 1. Előbb távolítsd el a személyes adatokat

Mielőtt bármit bemásolnál, töröld vagy cseréld le a szövegben:

- a neved, a lakcímed, a születési adataidat,
- az adóazonosító jeledet, a TAJ-számodat, a személyi igazolvány számát,
- a bankszámlaszámot, az ügyfél- és szerződésszámokat,
- más érintettek nevét.

Cseréld őket általános jelölésre, például [NÉV] vagy [ÜGYSZÁM]. Az AI-nak ezekre nincs szüksége ahhoz, hogy megértse a levelet.

## 2. Kérd közérthetően, a teendőkkel

A legtöbbet ez a lépés ad. Másold be a levelet, és kérd, hogy mondja el egyszerűen, mi áll benne, és mi a dolgod.

```prompt
Itt egy hivatalos levél, amit kaptam. A személyes adatokat kicseréltem.
[LEVÉL SZÖVEGE]

Kérem:
1. Mondd el egyszerű szavakkal, 5-6 mondatban, miről szól.
2. Gyűjtsd ki külön: mi a teendőm, mi a határidő, és mi történik, ha nem teszek semmit.
3. Ha a levél jogszabályra hivatkozik, mondd meg, melyikre, de ne értelmezd helyettem, mit jelent az én ügyemben.
4. Mi az, ami a levélből nem egyértelmű, és érdemes rákérdeznem?

Ha egy határidő vagy összeg nem egyértelmű, ne számold ki, hanem jelezd.
```

A határidőt mindig ellenőrizd magad az eredeti levélben. A határidő számítása (például a kézbesítés napjától vagy másnaptól indul-e) a vonatkozó szabálytól függ, és ezen könnyű egy napot tévedni.

## 3. Írasd meg a válasz vázlatát

Ha válaszolnod kell, panaszt teszel, vagy kérelmet adsz be, az AI jó első vázlatot ír. Mondd meg neki, mit szeretnél elérni, és mik a tények.

```prompt
Írj egy rövid, udvarias, de határozott levelet [KINEK, például a szolgáltatómnak].
A helyzet: [MI TÖRTÉNT, időpontokkal]
Amit szeretnék elérni: [CÉL]
A bizonyítékaim: [MI VAN NÁLAM, például számla, fotó, e-mail]

A levél legyen tárgyszerű, ne legyen benne düh vagy fenyegetés. A tényeket időrendben írd le, és a végén egyértelműen mondd meg, mit kérek, és milyen határidővel.
Jogszabályra csak akkor hivatkozz, ha biztos vagy benne. Ha nem, inkább hagyd ki.
```

A kész vázlatot olvasd át figyelmesen. Minden tény legyen igaz és pontos, minden dátum egyezzen a nálad lévő iratokkal. A jogszabályi hivatkozásokat ellenőrizd a hatályos szövegben (a Nemzeti Jogszabálytárban), mert a modell néha nem létező vagy már módosított paragrafust idéz.

## 4. Kérj segítséget a nyomtatványokhoz

Egy hivatalos űrlap kitöltésénél az AI elmagyarázhatja, mit kérdez egy-egy mező, és milyen adatot kell oda írni. Írd le vagy másold be a mező nevét és a hozzá tartozó magyarázatot, és kérdezd meg, mit jelent.

Az adatokat viszont ne vele töltesd ki, hanem írd be te. Így biztos lehetsz benne, hogy minden szám és név a sajátod, és nem került semmi személyes adat a beszélgetésbe.

## 5. Készülj fel egy telefonra vagy személyes ügyintézésre

Ha fel kell hívnod egy ügyfélszolgálatot vagy be kell menned egy hivatalba, kérj egy rövid listát:

- mit kérdezz meg,
- milyen iratokat vigyél,
- mit írj fel a beszélgetés közben (az ügyintéző neve, az időpont, amit mondott, egy esetleges ügyszám).

Egy jól előkészített beszélgetés rövidebb, és kevesebb az esélye, hogy másodszor is menned kell.

## Mire figyelj?

- **Nem jogi tanácsadás.** Az AI elmagyarázza, mi áll a levélben, de nem tudja megmondani, mi a jogod a te konkrét ügyedben. Ehhez ügyvéd, jogsegélyszolgálat vagy a fogyasztóvédelmi tanácsadás kell.
- **A határidő a tiéd.** Mindig az eredeti levélből olvasd ki, és ha bizonytalan vagy, inkább korábban lépj.
- **Ellenőrizd a hivatkozásokat.** A jogszabályok változnak, a modell tudása pedig elavult lehet.
- **Személyes adat soha.** Azonosítók, számlaszámok és mások adatai ne kerüljenek a beszélgetésbe.

## Amikor ne használd

Ha egy ügyben bírósági eljárás, munkahelyi elbocsátás, hagyaték vagy nagyobb összeg a tét, az AI legfeljebb arra jó, hogy felkészülj a szakemberrel való beszélgetésre: összeszedd a kérdéseidet és az iratokat. A döntést és a beadványt bízd szakemberre.
