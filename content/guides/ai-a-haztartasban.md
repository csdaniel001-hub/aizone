---
title: "AI a háztartásban: heti menü, bevásárlás, házimunka-beosztás, rezsi"
seo_title: "AI a háztartásban: menü, bevásárlás, beosztás"
summary: "Heti menü, amelyből nem marad félbehagyott zeller a hűtőben, és házimunka-beosztás, amin nem vesztek össze: két valós példa lépésről lépésre."
date: "2026-11-19"
updated: "2026-11-21"
minutes: 8
order: 25
related: [heti-menu-es-bevasarlolista, recept-abbol-ami-otthon-van, hazimunka-beosztas, kozos-haztartas-koltsegmegosztasa]
---
A háztartásban két dolog viszi el a legtöbb fejtörést: mit együnk a héten, és ki csinálja meg, ami otthon kell. Mindkettőre kérhetsz egy mondattal tervet az AI-tól, és mindkettőre kapsz is valamit, ami szépen néz ki, de a gyakorlatban nem működik. Az alábbi két példán megnézzük, miért, és mit kell másképp kérni.

## Heti menü, amiből nem marad szemét

### A helyzet

Háromfős család: két felnőtt és egy 9 éves gyerek. Hétköznap legfeljebb fél óra jut a főzésre, kedden és csütörtökön az edzés miatt csak este hétkor esznek. A gyerek nem eszi a gombát. Hétvégén van idő főzni.

### Amit a legtöbben kérnek, és amit kapnak

> Írj heti menüt egy háromfős családnak.

A válasz hét különböző vacsora, mindegyikhez más alapanyag. A bevásárlólista harminc-negyven tétel, köztük egy szál zeller, fél csokor petrezselyem és egy doboz tejföl, amiből két kanál kell. Péntekre a hűtő tele van félbehagyott dolgokkal.

Ha a modell angol nyelvű receptekből dolgozik, más is előjön: csészében mér, írót „buttermilknek” hív, vagy olyan sajtot kér, amit a sarki boltban nem találsz. Hétköznapra pedig gyakran 45-60 perces ételeket tesz, mert senki nem mondta neki, hogy kevesebb idő van.

### A jobb kérés

A trükk: ne hét ételt kérj, hanem két-három főzést, amelyek több napra elég ételt adnak, és amelyeknek az alapanyagai átfedik egymást.

```prompt
Heti vacsoramenüt kérek egy háromfős családnak (két felnőtt,
egy 9 éves gyerek).

- Hétköznap legfeljebb 30 perc főzés, kedden és csütörtökön
  15 perc, mert későn érünk haza.
- Vasárnap és szerda este főzhetek többet, ezekből maradjon
  másnapra is.
- A gyerek nem eszi a gombát.
- November van, szezonális alapanyagokból dolgozz.
- Az alapanyagok fedjék egymást: ami egyik ételből megmarad,
  kerüljön bele egy másikba.

A végén:
1. Összesített bevásárlólista grammban vagy darabban (ne csészében),
   a bolt részlegei szerint csoportosítva.
2. Külön sorold fel, mi az, amiből várhatóan marad a hét végére.
Itthon van: rizs, liszt, hagyma, fokhagyma, olaj, fűszerek, tojás.
```

### Ilyesmit kapsz

> **Vasárnap:** sült csirke sült krumplival és céklasalátával. Süss dupla adag krumplit.
> **Hétfő:** csirkés tortilla a maradék húsból, salátával.
> **Kedd (15 perc):** rakott krumpli a vasárnapi főtt krumpliból, tojással, tejföllel.
> **Szerda:** lencsefőzelék dupla adagban, mellé fasírt.
> **Csütörtök (15 perc):** a maradék lencsefőzelék, mellé tükörtojás.
> **Péntek:** sütőtökkrémleves pirított magokkal, a tejföl maradéka a tetejére.

Itt a tejföl háromszor is előkerül, a csirke két napot ad, és a két legrövidebb estére melegíteni való vár. A lista ettől harminc helyett tizenöt-húsz tétel.

### Utolsó lépés: kérdezd meg, mi marad

```prompt
Nézd át ezt a bevásárlólistát. Mi az, amiből a hét végére
várhatóan marad (félbehagyott csomag, fél csokor zöldség)?
Javasolj egy hétvégi ételt, amibe ezek belefőzhetők.
```

Ezzel a péntek esti „mit főzzünk abból, ami van” kérdés már előre meg van oldva. Ha mégis félig üres hűtő elé kerülsz, a [recept abból, ami otthon van](/promptok/recept-abbol-ami-otthon-van/) prompt segít, a kidolgozott heti tervhez pedig a [heti menü és bevásárlólista](/promptok/heti-menu-es-bevasarlolista/) promptot használd.

Az árakkal légy óvatos: az AI által becsült végösszeg csak tájékoztató, a modell nem ismeri a heti akciókat és a mostani boltokat.

## Házimunka-beosztás, ami tényleg igazságos

### A helyzet

Ugyanez a család. Az egyik felnőtt hétfőtől csütörtökig sokáig dolgozik, a másik kétszer egy héten otthonról. Az egyikük utálja a vasalást, a másik a fürdőszoba-takarítást. A gyerek szívesen segít, ha nem unalmas.

### Mi a gond az első változattal?

Ha csak annyit kérsz, hogy „ossza el igazságosan a házimunkát”, a modell általában darabra osztja el: mindenkinek öt feladat jut. Csakhogy a „heti egyszer virágot locsol” és a „minden este mosogat” nem ugyanannyi. Darabra igazságos, időre nagyon nem.

### A jobb kérés

```prompt
Házimunka-beosztást kérek három főre.

Feladatok, becsült heti idővel:
- mosogatás, konyha rendben tartása: kb. 3,5 óra
- mosás, teregetés, hajtogatás: kb. 2 óra
- vasalás: kb. 1 óra
- porszívózás, felmosás: kb. 1,5 óra
- fürdőszoba: kb. 1 óra
- bevásárlás: kb. 1,5 óra
- szemét, szelektív: kb. 0,5 óra
- virágok, asztalterítés: kb. 0,5 óra

Anna: hétfőtől csütörtökig 19 óráig dolgozik, hétvégén ráér. Utálja a vasalást.
Péter: kedden és pénteken otthonról dolgozik. Utálja a fürdőszobát.
Bence (9 éves): segít, ha változatos, legfeljebb napi 15 perc.

Kérlek, időre egyensúlyozd ki a két felnőtt terhét, ne darabra.
A gyerek feladatai legyenek a korához illők. Készíts belőle
egy táblázatot, és mondd meg, mennyi idő jut így egy-egy felnőttre.
```

Ebből már olyan beosztás születik, ahol látszik a számítás. A becsült idők persze nem lesznek pontosak, de nem is kell, hogy azok legyenek: amint leírjátok őket, kiderül, hogy a mosogatás egymagában több, mint a takarítás és a fürdőszoba együtt. Sok vita ennél a felismerésnél ér véget.

Ha a beosztás egy hét után valakinek nem működik, ne kezdjétek elölről. Írd vissza, mi nem vált be („Annának szerdán mégsem fér bele a mosás”), és kérj módosítást. A kidolgozott változat a [házimunka-beosztás](/promptok/hazimunka-beosztas/) prompt, a gyerekeknek pedig a [házimunka-szerencsekerék](/promptok/hazimunka-szerencsekerek/) teszi játékossá.

## Pénz és papírmunka

A háztartás harmadik nagy témája a pénz. Ehhez külön promptok vannak, mert itt más a műfaj:

- **Havi kiadások:** a [havi költségvetés átnézése](/promptok/havi-koltsegvetes-atnezese/) segít megtalálni, hova folyik el a pénz.
- **Közös kassza:** lakótársaknál vagy pároknál a [közös háztartás költségmegosztása](/promptok/kozos-haztartas-koltsegmegosztasa/) javasol arányos felosztást.
- **Fűtésszezon:** a [téli rezsicsökkentési terv](/promptok/rezsi-csokkentesi-terv-telre/) a saját lakásodra szabott, olcsó lépéseket ad.
- **Szolgáltatói levelek, hivatalok:** a [hivatalos ügyintézés AI-jal](/utmutatok/hivatalos-ugyintezes-ai-val/) útmutató részletesen végigveszi, hogyan érts meg egy levelet, és hogyan válaszolj rá.

## Mire figyelj?

- **Allergia és diéta:** ha valakinek ételallergiája vagy orvosi diétája van, minden receptet magad ellenőrizz. Az AI hibázhat az összetevőkben, és nem tud mindent, ami egy késztermékben van.
- **Pénzügy:** a megtakarítási ötletek általánosak. Szerződésmódosítás vagy hitel előtt kérdezz meg szakembert. Ez az útmutató nem pénzügyi tanácsadás.
- **Adatok:** számlaszámot, ügyfélazonosítót, lakcímet ne írj be. Részletek: [Mit ne írj be egy AI-csevegőbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)
- **A terv nem szentírás.** Ha szerdán mégsem főzöl, a menü attól még nem dőlt össze. Írd meg az AI-nak, és kérj módosítást a hét hátralevő részére.
