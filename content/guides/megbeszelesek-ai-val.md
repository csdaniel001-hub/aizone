---
title: "Rövidebb, hasznosabb megbeszélések AI-jal: előtte, közben, utána"
seo_title: "Megbeszélések AI-jal: napirend, jegyzet, teendők"
summary: "A legtöbb megbeszélés azért hosszú, mert előtte senki nem készül, utána senki nem írja le, mi lett. Így segít az AI a napirendtől a teendőlistáig."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 5
order: 49
related: [napirend-es-elozetes-anyag-meetinghez, meeting-jegyzetbol-teendok, ugyfeltalalkozo-utani-osszefoglalo]
---
Egy megbeszélés értéke ritkán azon múlik, ami alatta történik. Azon múlik, hogy előtte tudja-e mindenki, mit kell eldönteni, és hogy utána leírja-e valaki, mi lett a döntés és ki mit vállalt. Ez a két rész az, amit a legtöbben kihagynak, mert időigényes. Az AI pont ebben segít: a napirendet és az összefoglalót percek alatt megírja, ha megadod hozzá a nyersanyagot.

## Előtte: a cél egy mondatban

Mielőtt bármit kérnél, írd le magadnak egy mondatban: mit kell eldönteni vagy elérni ezen a megbeszélésen? Ha ezt nem tudod megfogalmazni, lehet, hogy nem is kell megbeszélés, elég egy e-mail.

Ha megvan a cél, kérj napirendet úgy, hogy minden pontnál látszódjon, mi a típusa.

```prompt
Megbeszélést szervezek. A cél: [CÉL EGY MONDATBAN].
Résztvevők: [KIK, milyen szerepben]. Időtartam: [PERC].
Témák, amik szóba jöhetnek: [TÉMÁK]

Készíts napirendet időre bontva. Minden pontnál jelöld, hogy tájékoztatás, megbeszélés vagy döntés, és ki viszi.
Mondd meg, mi az, ami e-mailben is elintézhető, és kivehető a megbeszélésből.
Ha a cél és az időtartam nem fér össze, jelezd.
```

A „mi vehető ki” kérdés gyakran a leghasznosabb: a tájékoztató pontokat érdemes előre, írásban kiküldeni, és a megbeszélésen csak a kérdésekre és a döntésre szánni időt.

## Előtte: rövid előzetes anyag

Ha döntést kell hozni, a résztvevőknek előtte látniuk kell a lehetőségeket. Kérd meg az AI-t, hogy a jegyzeteidből vagy egy hosszabb anyagból készítsen egyoldalas összefoglalót: mik a lehetőségek, mi szól mellettük és ellenük, mi a javaslatod. Ez sokkal többet ér, mint egy húszdiás prezentáció, amit a megbeszélés elején kell végignézni.

## Közben: jegyzetelj nyersen

A megbeszélés alatt ne próbálj szép jegyzetet írni. Elég, ha nyersen, rövidítésekkel leírod a döntéseket, a vállalásokat és a nyitott kérdéseket. Ha valaki vállal valamit, írd mellé a nevét. Ha egy határidő elhangzik, írd le.

Ha a megbeszélést egy erre képes eszköz rögzíti vagy átiratot készít róla, az is jó nyersanyag, de csak akkor, ha erről mindenki tud és hozzájárult. Az átirat mellett is érdemes kézzel jegyzetelni a döntéseket, mert egy hosszú átiratból nehezebb kiszűrni, mi számít.

## Utána: összefoglaló még aznap

A megbeszélés utáni összefoglaló a legfontosabb dokumentum. A nyers jegyzetből az AI pár perc alatt egységes, áttekinthető összefoglalót ír.

```prompt
Itt a nyers jegyzetem egy megbeszélésről: [JEGYZET]

Írj belőle rövid összefoglalót a résztvevőknek:
- Döntések, külön.
- Teendők táblázatban: mit, ki, meddig.
- Nyitott kérdések, és ki felel értük.
- A következő megbeszélés időpontja, ha szóba került.

Csak azt írd le, ami a jegyzetben szerepel. Ha egy teendőnek nincs felelőse vagy határideje, jelöld, hogy tisztázni kell.
Legfeljebb 200 szó legyen.
```

A „ha nincs felelőse, jelöld” szabály a legfontosabb. A jegyzetekből gyakran kimarad, ki vállalta a feladatot, és az AI hajlamos lehet ezt kitölteni. A kiküldés előtt nézd át az összefoglalót: minden döntés és vállalás tényleg elhangzott?

## Ha visszatérő megbeszélés

Heti csapatmegbeszélésnél vagy egyéni beszélgetéseknél érdemes egy sablont használni. Az előző heti összefoglaló teendőiből kiindulva kérd meg az AI-t, hogy készítse elő a következő alkalmat: mi készült el, mi csúszott, mit kell megbeszélni. Így a megbeszélés nem a nulláról indul, és a teendők nem vesznek el két alkalom között.

## Mire figyelj?

- **Bizalmas tartalmat ne másolj be** olyan eszközbe, amit a munkahelyed nem engedélyez erre. A nevek helyett szerepköröket is használhatsz.
- **Felvételhez és átirathoz hozzájárulás kell.** Mindenkinek tudnia kell, ha a megbeszélést rögzítik vagy átirat készül róla.
- **Az összefoglalót te küldöd ki.** Ellenőrizd, mert a résztvevők a te nevedben olvassák, és ez lesz a hivatkozási alap.
- **Ne legyen hosszabb, mint a megbeszélés.** Egy jó összefoglaló egy képernyőn elfér.

## Egy egyszerű szabály

Ha nincs cél, ne legyen megbeszélés. Ha van, legyen előtte napirend és utána összefoglaló. Mindkettő pár perc az AI-jal, és ettől lesz a megbeszélés rövidebb és hasznosabb.
