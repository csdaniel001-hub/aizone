---
title: "Beszélgetés hangon az AI-jal: így gyakorolj be egy nehéz beszélgetést"
seo_title: "Hangalapú AI: nehéz beszélgetés begyakorlása"
summary: "Fizetésemelés kérése, kényes visszajelzés, egy kellemetlen telefon: így gyakorolhatod be hangosan az AI-jal, egyre nehezebb körökben, őszinte visszajelzéssel."
date: "2026-11-19"
updated: "2026-11-21"
minutes: 8
order: 20
related: [fizetesemeles-kerese, nehez-beszelgetes-elokeszitese, targyalas-elokeszitese, nehez-visszajelzes-elokeszitese]
---
Egy nehéz beszélgetést leírva mindenki jól megold. Hangosan kimondva derül ki, hol akadsz el, hol kezdesz magyarázkodni, és melyik kérdésnél fagysz le. A nagy AI-csevegők mobilalkalmazásában hangon is lehet beszélgetni, mint egy telefonhívásban, és erre a feladatra ez sokkal többet ér, mint a gépelés: az AI eljátssza a másik felet, annyiszor, ahányszor kell.

Az alábbiakban egy fizetésemelési beszélgetésen megyünk végig, de ugyanígy működik egy kényes visszajelzés, egy szolgáltatóval folytatott vita vagy egy kellemetlen családi beszélgetés is.

## Az eset

Réka három éve dolgozik egy logisztikai cégnél. Fél éve átvette egy kilépett kolléga feladatait is, a fizetése azóta nem változott. Jövő héten négyszemközt beszél a vezetőjével, és 12 százalékos emelést szeretne kérni. Tudja, hogy a cégnél „most nincs keret” a szokásos válasz.

## 1. Előbb gépelve: a szerep és a szabályok

Hangmódban nehéz hosszú utasítást adni, és a modell könnyebben elfelejti. Ezért a szerepet és a szabályokat írd le gépelve, és csak utána kapcsolj át hangra.

```prompt
Fizetésemelési beszélgetést szeretnék begyakorolni, hangon.
Te leszel a vezetőm. Ezt tudod rólam:
- három éve dolgozom itt, fél éve egy kilépett kolléga feladatait
  is én viszem,
- 12 százalékos emelést fogok kérni.

A vezetőm jellemzően ezekkel érvel: most nincs keret, várjunk az
év végi értékelésig, mások is szeretnének emelést.

Szabályok:
- Végig magyarul beszélj, rövid mondatokkal, ahogy egy vezető
  beszél, nem ahogy egy levél.
- Ne engedj könnyen. Csak akkor mozdulj, ha konkrét érvet hallasz.
- Ne dicsérj és ne segíts közben. Maradj a szerepben, amíg azt
  nem mondom, hogy „vége”.
- Utána lépj ki a szerepből, és adj őszinte visszajelzést.

Kezdd úgy, ahogy a vezetőm kezdené: „Na, miről szerettél volna
beszélni?”
```

A „ne engedj könnyen” sor a legfontosabb. Enélkül a modell a második mondatod után beleegyezik mindenbe, és a gyakorlás semmit sem ér.

## 2. Az első kör: hagyd, hogy rosszul menjen

Kapcsolj át hangmódba, és beszélgess végig. Az első kör szinte mindig döcögős, és pont ezért kell. Rékának így indult:

> Szóval csak arra gondoltam, hogy esetleg, ha lehetséges, talán beszélhetnénk egy kicsit a fizetésemről, mert úgy érzem, hogy az utóbbi időben elég sok minden…

Ez a mondat magyarul nagyon ismerős. Az „esetleg”, „ha lehetséges”, „talán” és a feltételes mód halmozása udvariasnak hangzik, de a másik fél azt hallja ki belőle, hogy te sem vagy biztos a dolgodban. Leírva ritkán vesszük észre, kimondva viszont azonnal.

## 3. A visszajelzés

Amikor azt mondod, „vége”, kérj visszajelzést. A legtöbb alkalmazás a beszélgetés után leírva is megmutatja, mi hangzott el, így a modell a saját mondataidra tud hivatkozni.

```prompt
Lépj ki a szerepből. Mondd meg őszintén:
1. Melyik három pontnál voltam a leggyengébb? Idézd, mit mondtam.
2. Hol magyarázkodtam vagy mentegetőztem fölöslegesen?
3. Melyik érvemre nem volt jó válaszom, és mit mondhattam volna?
4. Mi volt az, ami működött, és amit tartsak meg?
Ne dicsérj általánosságban, csak konkrétumokat mondj.
```

Réka visszajelzéséből ez derült ki: a kérését túl későn, a beszélgetés harmadik percében mondta ki; a „nincs keret” válaszra elkezdte magyarázni, hogy megérti a cég helyzetét; és a legerősebb érvét, a fél éve átvett feladatokat, csak mellékesen említette.

## 4. A második kör: nehezebben

Most kérd, hogy a vezető legyen keményebb, és próbáld ki a javított változatot:

```prompt
Kezdjük újra. Most légy türelmetlenebb: kevés időd van, és
másodszorra is mondd, hogy most nincs keret. Ha azt mondom,
hogy az év végi értékelés túl késő, kérdezz rá, miért.
```

Réka második köre már így indult:

> Fél éve viszem Péter feladatait is, a fizetésem azóta nem változott. Szeretném, ha ezt most rendeznénk: 12 százalékos emelést kérek.

Két mondat, a kérés az elején, mentegetőzés nélkül. A második „nincs keret” válaszra pedig már volt kész mondata: „Értem. Akkor beszéljük meg, mikor és milyen feltétellel lesz.”

## 5. Az utolsó kör: megállás nélkül

A harmadik körben ne állj meg, és ne kérj közben segítséget. Csináld végig úgy, ahogy élesben fogod. Ha ez már gördülékenyen megy, készen állsz. Ha valahol megint elakadtál, azt a részt gyakorold újra külön.

Három kör általában elég. Utána már nem a beszélgetést tanulod, hanem a forgatókönyvet, és élesben a vezetőd úgysem pont azt fogja mondani.

## Amire az AI nem képes

Érdemes tudni, hol a gyakorlás határa:

- **Nem látja az arcodat és a testtartásodat.** Hogy magabiztosan ülsz-e, nézel-e a másik szemébe, azt egy barát vagy egy tükör jobban megmondja.
- **A csendet rosszul kezeli.** Élesben sokszor az a legerősebb pillanat, amikor kimondod a kérést, és hallgatsz. Az AI ilyenkor vagy azonnal megszólal, vagy várni kezd. Ezt a részt gyakorold inkább egy ismerőssel.
- **Ő nem a vezetőd.** Csak azt tudja eljátszani, amit leírtál neki. Ha a vezetőd szokott valami váratlant mondani, írd bele a szerepbe.

## Hangmódban, magyarul

- **Ha angolra vált,** szólj rá, hogy maradjon a magyarnál, vagy írd bele a szerepleírásba, ahogy fent.
- **Számoknál és neveknél** a hangfelismerés tévedhet. Ha egy összeg fontos, mondd ki kétszer, vagy írd be utólag.
- **Ha túl hamar közbevág,** amikor csak levegőt veszel, beszélj egybefüggőbben, vagy nézd meg, van-e az alkalmazásban olyan mód, ahol te jelzed, mikor végeztél.

## Másra is jó a hang

- **Állásinterjú:** a teljes felkészülést az [állásinterjú-felkészülés AI-jal](/utmutatok/allasinterju-felkeszules-ai-val/) útmutató veszi végig, próbainterjúval együtt.
- **Nyelvtanulás:** a beszédgyakorlásról a [nyelvtanulás AI-jal](/utmutatok/nyelvtanulas-ai-val/) útmutató szól.
- **Diktálás:** ha csak gyorsabban szeretnél hosszú promptot írni, de írásban kérnéd a választ, az a diktálás, nem a hangmód. Erről a [diktálás ChatGPT-ben](/utmutatok/diktalas-chatgpt-ben/) útmutató szól.

## Mire figyelj?

- **A hangodat is feldolgozzák.** Nézd meg az alkalmazás adatvédelmi beállításaiban, mentik-e a hangfelvételeket, és kikapcsolható-e. Részletek: [Mit ne írj be egy AI-csevegőbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)
- **Kollégák nevét, céges számokat ne mondd be.** A gyakorláshoz elég annyi, hogy „a vezetőm” vagy „egy kolléga”.
- **Kérd ki az őszinte visszajelzést.** Alapból a legtöbb modell kedves és dicsérő. Ha fejlődni szeretnél, kérd, hogy a gyenge pontokat mondja meg, idézetekkel.
- **Vezetés közben ne gyakorolj.** Egy nehéz beszélgetés begyakorlása több figyelmet köt le, mint egy telefonhívás.
