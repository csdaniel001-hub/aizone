---
title: "Állásinterjúra készülés AI-jal: a hirdetéstől a próbainterjúig"
seo_title: "Állásinterjúra készülés AI-jal, lépésről lépésre"
summary: "Hogyan készülj állásinterjúra AI-jal úgy, hogy ne bemagolt válaszokkal ülj le? A hirdetés elemzésétől a próbainterjúig, hat lépésben."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 6
order: 44
related: [allashirdetes-elemzese, star-valaszok-viselkedesi-kerdesekre, allasinterju-probainterju]
---
Egy interjún nem az nyer, akinek a legszebb válaszai vannak, hanem az, aki a saját tapasztalatairól magabiztosan és konkrétan tud beszélni. Az AI ebben jó edzőtárs: kikérdez, rákérdez a hiányokra, és nem fárad el a harmadik próbakör után sem. Amit nem tud: kitalálni helyetted, mi történt veled. Ha erre kéred, olyan válaszokat kapsz, amelyek az első továbbkérdezésnél szétesnek.

Ez az útmutató hat lépésben vezet végig a felkészülésen. Egy-egy lépéshez kész prompt is tartozik, ezeket a saját adataiddal töltsd ki.

## 1. Értsd meg, mit keresnek valójában

A hirdetés első olvasásra feladatlistának tűnik, de a sorok között ott van, mire lesz kíváncsi az interjúztató. Másold be a teljes hirdetést, és kérd, hogy bontsa szét.

```prompt
Itt egy álláshirdetés. Segíts felkészülni az interjúra.

[HIRDETÉS SZÖVEGE]

1. Sorold fel a 4-5 legfontosabb elvárást, fontossági sorrendben, és írd le, mi alapján gondolod, hogy az fontos.
2. Melyik elvárásra jöhet valószínűleg viselkedési kérdés („Mesélj egy helyzetről, amikor...”)?
3. Mi az, ami a hirdetésből nem derül ki, és érdemes rákérdeznem?

Ne találgass a cégről olyat, ami nincs a hirdetésben.
```

A válaszból egy rövid lista lesz, amire a következő lépések épülnek. A cégről a saját honlapjáról és a nyilvános anyagaiból tájékozódj, ne a modell emlékeiből: a cégekről szóló információi könnyen elavultak vagy pontatlanok.

## 2. Gyűjtsd össze a saját történeteidet

Mielőtt bármilyen válasz születne, írj le nyersen 6-8 helyzetet a munkádból. Nem kell szépen. Egy-két mondat elég mindegyikről: mi történt, mit csináltál, mi lett a vége.

Jó, ha van köztük:

- egy siker, amire büszke vagy,
- egy nehéz helyzet, amit megoldottál,
- egy hiba, amiből tanultál,
- egy konfliktus egy kollégával vagy ügyféllel,
- egy helyzet, amikor határidő szorított.

Ez a lista a felkészülés alapja. Minden válaszod ezekből fog épülni, ezért ezt a munkát nem lehet átadni az AI-nak.

## 3. Építs szerkezetet a válaszokhoz

A viselkedési kérdésekre a legbiztosabb szerkezet a STAR: helyzet (situation), feladat (task), amit te csináltál (action), eredmény (result). Kérd meg a modellt, hogy a történeteidből ilyen vázlatot készítsen, és ahol hiányzik egy elem, kérdezzen rá.

```prompt
Itt van néhány helyzet a munkámból, nyersen:
[TÖRTÉNETEK]

Az állás legfontosabb elvárásai: [ELVÁRÁSOK]

Párosíts minden elváráshoz egy történetet, és építs belőle STAR-vázlatot (helyzet, feladat, amit én csináltam, eredmény).
Ahol hiányzik az eredmény vagy a saját szerepem, ne töltsd ki, hanem kérdezz rá.
Egyes szám első személyben írj, üres frázisok nélkül.
```

A legértékesebb a kérdések része. Egy „mi lett a vége?” vagy „pontosan te mit csináltál, és mit a csapat?” kérdés pont azt hozza elő, amit az interjúztató is meg fog kérdezni.

## 4. Ne tanuld be, mondd el

A kész vázlatot ne tanuld meg szó szerint. Az interjúztató hallja, ha valaki felmond egy szöveget, és egy váratlan továbbkérdezés könnyen kizökkent. Jegyezd meg inkább a szerkezetet és a két-három kulcspontot, és mondd el hangosan a saját szavaiddal.

Ebben a diktálás sokat segít: mondd el a választ a telefonodnak, és kérd meg a modellt, hogy jelezze, mi maradt ki, és hol lett túl hosszú.

```prompt
Most elmondom a válaszomat erre a kérdésre: [KÉRDÉS]

[A VÁLASZOD SZÖVEGE]

Értékeld így:
- Benne van-e a helyzet, a saját szerepem és az eredmény?
- Hol volt túl hosszú vagy homályos?
- Milyen továbbkérdezésre számíthatok?
Ne írd át a választ, csak jelezd a hiányokat.
```

## 5. Tarts próbainterjút

Ha megvannak a történetek, kérd meg a modellt, hogy játssza az interjúztatót. A legfontosabb szabály: egyszerre egy kérdést tegyen fel, várja meg a választ, és csak utána adjon visszajelzést.

```prompt
Légy interjúztató egy [POZÍCIÓ] állásra, a fenti hirdetés alapján.
Tegyél fel egyszerre egy kérdést, és várd meg a válaszomat.
Minden válaszom után adj rövid visszajelzést (mi volt jó, mi hiányzott), és tegyél fel egy továbbkérdezést, ahogy egy valódi interjún tennék.
Öt kérdés után foglald össze, miben vagyok erős, és mit gyakoroljak még.
Ne dicsérj túl: ha egy válasz gyenge, mondd meg.
```

Érdemes egy második kört is tartani, ahol szigorúbb interjúztatót kérsz, aki gyakrabban kérdez vissza. A hangmódban ugyanez szóban is működik, ami közelebb áll egy valódi interjúhoz.

## 6. Készíts te is kérdéseket

Az interjú végén szinte mindig elhangzik: „Van kérdésed?” Erre a „nincs” a legrosszabb válasz. Kérd meg a modellt, hogy a hirdetés és az eddig összegyűjtött nyitott pontok alapján javasoljon 8-10 kérdést, és válaszd ki közülük azt a hármat, amire tényleg kíváncsi vagy. A kérdéseid sokat elárulnak arról, mennyire gondoltad végig, mi vár rád.

## Mire figyelj?

- **Ne írj be bizalmas adatot.** A jelenlegi vagy korábbi munkáltatód belső számait, ügyfélneveit és a kollégáid nevét hagyd ki, vagy cseréld általánosra.
- **Ne fogadj el kitalált eredményt.** Ha a modell „30%-os javulást” ír egy olyan történetbe, ahol nem mértél semmit, töröld. Az interjún rá fognak kérdezni.
- **A cégről ne a modellből tájékozódj.** A cég honlapja, friss hírei és nyilvános beszámolói pontosabbak.
- **A bérkérdésre külön készülj.** Erre a bértárgyalásról szóló prompt ad keretet, és a piaci adatokat független forrásból nézd meg.

## Az utolsó este

Az interjú előtti estén már ne gyakorolj új válaszokat. Fusd át a történeteidet, a három kérdésedet, és nézd meg, hogyan jutsz el a helyszínre vagy hol lesz az online hívás. A felkészülés lényege megvan: a saját tapasztalataidat rendezted el úgy, hogy bármelyik kérdésre tudj miből építkezni.
