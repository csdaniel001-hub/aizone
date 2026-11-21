---
title: "Letölthetővé tette legnagyobb modelljét a Mistral"
seo_title: 'Mistral Large 4: nyílt súlyú európai AI-modell'
date: '2026-10-29'
vendor: Mistral
summary: "A francia Mistral letölthetővé tette legnagyobb modelljét. A Large 4 saját szerveren is futtatható, ami azoknak fontos, akik nem adnák ki az adataikat."
availability: 'Fejlesztőknek és szervezeteknek: a Mistral API-n, a Mistral Studióban és több felhőszolgáltatónál, illetve letölthető súlyokkal saját infrastruktúrán. A modellkártya szerint az EU összes hivatalos nyelvén, így magyarul is ért. A Le Chat fogyasztói felületet a bejelentés nem említi.'
related:
- biztonsagi-audit-fenyegetesmodellel
- elesites-elotti-biztonsagi-atnezes
- ismeretlen-kod-megertese
updated: '2026-11-21'
features:
- name: Két lépésben jelent meg
  text: A Mistral október elején fizetős előzetesként mutatta be, a letölthető súlyok október 29-én követték. A cég szerint a letölthető változat az előzetes óta tovább tanult.
- name: Óriási méret
  text: A modellkártya szerint kb. 1000 milliárd paraméteres modell, amelyből egyszerre kb. 52 milliárd dolgozik. Szöveget és képet értelmez, szöveggel válaszol, a kontextusa 1 millió token. Házi beceneve „Le Chonk”.
- name: Szerverre, nem laptopra
  text: A modellkártya mintái egy nyolc videokártyás szervert feltételeznek. Egy kisebb, tömörített változat is van, de az is a legújabb adatközponti kártyákra készült.
- name: Kódolásra és kiberbiztonságra
  text: A cég a programozást és a sebezhetőségek felkutatását, javítását emeli ki, vagyis a védekező biztonsági munkát. Saját mérései szerint a nyílt modellek közül kódolásban az élen jár.
- name: Licenc
  text: A Mistral saját, módosított MIT-licence alatt üzleti célra is használható. Kivétel, ha valaki a modellt szolgáltatásként árulná másoknak, ahhoz külön szerződés kell a Mistrallal.
sources:
- title: Mistral Large 4 (Le Chonk) is now open weight (Mistral AI)
  url: https://mistral.ai/news/mistral-large-4-oss/
- title: Mistral-Large-4-1T-A52B modellkártya (Hugging Face)
  url: https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B
---
Letölthetővé tette eddigi legnagyobb modelljét október 29-én a francia Mistral. A Large 4 a cég bejelentése szerint saját szerveren is futtatható, ami azoknak a szervezeteknek fontos, amelyek nem akarják külső szolgáltatóra bízni az adataikat.

## Kinek fontos?

Hétköznapi felhasználóként közvetlenül semmit: egy ekkora modellt nem lehet laptopon futtatni, a modellkártya mintái egy nyolc videokártyás szerverrel számolnak. A hír azoknak szól, akiknek az adat helye számít. Egy kórház, egy bank, egy hivatal vagy egy ügyvédi iroda sokszor azért nem használ AI-t, mert a dokumentumai nem hagyhatják el a saját rendszerét. Egy letölthető modell ezt a korlátot oldja fel.

Az is számít, hogy a fejlesztő európai. A Mistral szerint a modellt a nulláról, európai infrastruktúrán tanították, és a modellkártya azt írja, hogy az Európai Unió összes hivatalos nyelvén ért, így magyarul is. Ezt a magyar felhasználók szempontjából érdemes saját feladatokon kipróbálni, mielőtt bárki komoly munkát építene rá.

## Mire készült?

A cég két területet emel ki: a programozást, ahol saját mérései szerint a nyílt modellek között az élen jár, és a kiberbiztonságot, vagyis a szoftverek hibáinak felkutatását és javítását. Ezek a Mistral saját eredményei, független ellenőrzésük még nincs. A bejelentés szerint a kifejezetten biztonsági célra hangolt változathoz egyelőre csak kiválasztott vállalati partnerek férnek hozzá, szerződéses feltételekkel.

## Mit jelent a „nyílt súlyú”?

Azt, hogy a betanított modell letölthető és futtatható. Nem jelenti automatikusan azt, hogy bármire szabadon használható: a feltételeket a licenc szabja meg. A Large 4 a Mistral saját, módosított MIT-licence alatt üzleti célra is használható, kivéve, ha valaki a modellt szolgáltatásként árulná másoknak. Ahhoz külön szerződés kell.

Ha a saját gépeden futtatnál nyílt modellt, a kisebb, laptopra és otthoni gépre szánt modellcsaládokról a [Lokális AI rovatunk](/utmutatok/lokalis-ai/) szól.

## Mire figyelj?

- **A teljesítményadatok a cég saját mérései.** Amíg független tesztek nem erősítik meg, fenntartással kezeld őket.
- **Céges használat előtt olvasd el a licencet.** Különösen akkor, ha a modellre építve szolgáltatást nyújtanál másoknak.
- **Fejlesztőként** a biztonsági átnézéshez bármelyik modellel használható a [biztonsági audit fenyegetésmodellel](/promptok/biztonsagi-audit-fenyegetesmodellel/) és az [élesítés előtti biztonsági átnézés](/promptok/elesites-elotti-biztonsagi-atnezes/) prompt.
