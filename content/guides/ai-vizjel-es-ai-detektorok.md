---
title: "Látszik-e, hogy AI írta? Vízjelek és AI-detektorok érthetően"
seo_title: "Felismerhető-e az AI-szöveg? Vízjel és AI-detektor"
summary: "Mit lát a tanár, a szerkesztő vagy a főnök egy AI-jal írt szövegen? Hogyan működik a láthatatlan vízjel, mennyire megbízhatók az AI-detektorok, és mit tegyél, ha tévesen gyanúsítanak."
date: "2026-11-16"
updated: "2026-11-16"
minutes: 6
order: 6.5
related: [sajat-szoveg-javitasa, visszajelzes-sajat-esszere, fogalmazas-vazlat, cikk-szerkesztoi-atnezese]
---
Egyre többen kérdezik: ha az AI segített megírni valamit, az kiderül? A rövid válasz: egyre gyakrabban igen, de nem úgy, ahogy a legtöbben gondolják. Két külön dologról van szó, amelyeket érdemes szétválasztani: a **vízjelről**, amelyet az AI gyártója tesz a szövegbe, és az **AI-detektorról**, amely kívülről próbálja megtippelni, ki írta.

## A vízjel: a gyártó jelölése

A szöveges vízjel nem rejtett karakter és nem láthatatlan betű. A modell a szavak megválasztásánál sok helyen több egyformán jó lehetőség közül dönt; a vízjel ezeket a döntéseket egy titkos kulcs szerint, alig észrevehetően eltolja. Egy olvasó ebből semmit nem lát, de akinél a kulcs van, statisztikai alapon nagy valószínűséggel fel tudja ismerni a mintázatot.

Az Anthropic 2026 augusztusában jelentette be, hogy a Claude új modelljei így jelölik a szöveget, november 3-án pedig három korábbi modellre is kiterjesztette a jelölést. A cég közlése szerint a módszer a Google DeepMind SynthID-Text eljárásának egy változata, a vízjel nem tartalmaz azonosító adatot, és nem köthető személyhez vagy beszélgetéshez. Az indok az uniós AI-rendelet, amely a gyártóktól gépileg felismerhető jelölést vár el. Részletek a hírben: [Claude: láthatatlan vízjel a régebbi modellekben is](/ai-ujdonsagok/claude-szoveges-vizjel-regebbi-modellek/).

Amit a vízjelről érdemes tudni:

- **A másolást túléli.** Mivel a szavakban van, nem a formázásban, a szöveg átmásolása nem törli.
- **Az átírástól gyengül.** Minél többet változtatsz a szövegen, annál kevesebb marad a mintázatból.
- **Rövid szövegnél hiányozhat.** Néhány mondatból nem lehet megbízhatóan kimutatni.
- **Nem perdöntő bizonyíték.** A gyártó maga is jelzi, hogy nem annak szánja.
- **Nem mindenki tudja ellenőrizni.** A felismeréshez a gyártó kulcsa vagy eszköze kell.

A képeknél és videóknál hasonló a helyzet: a nagy képgenerátorok láthatatlan jelölést és metaadatot tesznek a fájlba. Erről az [AI-képek jogi tudnivalóiról](/utmutatok/ai-kepek-a-marketingben-jogok-jeloles/) szóló útmutató ír.

## Az AI-detektor: kívülről tippel

Az AI-detektorok (amilyeneket iskolák és szerkesztőségek használnak) nem a vízjelet olvassák. A szöveg stílusából következtetnek: mennyire kiszámíthatók a mondatok, mennyire egyenletes a ritmus. Ez két irányban is téved:

- **Tévesen AI-nak jelölhet emberi szöveget.** Különösen a szabályos, tankönyvszerű fogalmazást, és azokét, akik nem az anyanyelvükön írnak.
- **Átengedhet AI-szöveget.** Egy kis átfogalmazás után a legtöbb detektor bizonytalanná válik.

Ezért egy detektor „87% AI” eredménye nem mérés, hanem becslés. Önmagában nem elég ahhoz, hogy valakit csalással vádoljanak.

## Mit tegyél, ha AI-jal dolgozol?

1. **Tisztázd a szabályokat.** Iskolában, egyetemen, munkahelyen kérdezd meg, mire szabad AI-t használni. Sok helyen az ötletelés és a nyelvi javítás megengedett, a kész szöveg beadása nem.
2. **Mondd meg, mire használtad.** Egy mondat a dolgozat végén („a vázlathoz és a nyelvi ellenőrzéshez AI-t használtam”) megelőzi a legtöbb vitát.
3. **Te írj, az AI segítsen.** Kérj tőle vázlatot, kérdéseket, visszajelzést a saját szövegedre. A [saját szöveg javítása](/promptok/sajat-szoveg-javitasa/) és a [visszajelzés saját esszére](/promptok/visszajelzes-sajat-esszere/) prompt erre való.
4. **Őrizd meg a munkafolyamat nyomait.** Vázlatok, jegyzetek, korábbi változatok: ha kérdés merül fel, ezek mutatják meg, hogy a munka a tiéd.

## És ha tévesen gyanúsítanak?

- Kérdezd meg, mire alapozzák: detektorra, vízjel-ellenőrzésre vagy benyomásra.
- Mutasd meg a vázlataidat és a dokumentum verzióelőzményeit.
- Ajánld fel, hogy szóban elmagyarázod a szöveg gondolatmenetét. Aki maga írta, az tud róla beszélni.
- Hivatkozz arra, hogy a detektorok készítői maguk is jelzik: az eredmény nem bizonyíték.

## Amit nem érdemes

Vízjeltörlő és „humanizáló” eszközökkel próbálkozni. Megbízhatatlanok, rontják a szöveget, és a lényegen nem változtatnak: ha valahol tilos kész AI-szöveget beadni, az attól még tilos, hogy nem mutatható ki. A mi [AI-szöveg tisztítónk](/szoveg-tisztito/) sem erre való: a csillagokat és a formázási jeleket tünteti el, a vízjelhez nem nyúl.

## Röviden

A vízjel a gyártó jelölése a szóválasztásban, a detektor kívülről tippel a stílusból. Egyik sem tévedhetetlen, és egyik sem helyettesíti az egyenes beszédet. Ha tisztázod a szabályokat, megmondod, mire használtad az AI-t, és a szöveget tényleg te írod, nincs mitől tartanod.
