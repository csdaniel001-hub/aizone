---
title: "AI fotósoknak: munkafolyamat a megrendeléstől a képek átadásáig"
seo_title: "AI fotósoknak: profi munkafolyamat"
summary: "Képlista a megrendelésből, képkritika, saját stílus leírása, stock-kulcsszavak, ügyfélkommunikáció és árazás AI-jal, és hol a határ a generatív javításnál."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 14
order: 40
toc: true
related: [nehez-ugyfelhelyzet-kommunikacioja, velemenykeres-elegedett-ugyfeltol, fizetesi-emlekezteto-ugyfelnek, nemet-mondani-az-ugyfelnek]
---
A fotósok jó része két okból tart az AI-tól: elveszi-e a munkát, és meghamisítja-e a képet. Ez az útmutató egyikről sem szól. Arról szól, hogyan veheti le az AI a fotózás körüli munka nagy részét, a megrendelés értelmezésétől az ügyfélkommunikáción és a kulcsszavakon át az árazásig, hogy több időd maradjon fotózni.

A képszerkesztő programok saját AI-funkciói (zajszűrés, maszkolás, válogatás) gyorsan változnak, ezért itt nem egy-egy program gombjairól lesz szó, hanem olyan munkafolyamatról, amely bármelyik csevegő AI-jal (ChatGPT, Claude, Gemini) működik.

## 1. A megrendelésből képlista

Az ügyfél ritkán mondja meg pontosan, mire van szüksége. A „szeretnénk pár jó képet a weboldalra” mögött lehet csapatfotó, termékkép, hangulatkép és egy fekvő fejléckép, amelyre szöveg is kerül. Az AI segít a homályos megrendelésből (briefből) konkrét képlistát készíteni, és megmutatja, mit kell még megkérdezned.

```prompt
Ez az ügyfél megrendelése egy fotózásra: [AHOGY AZ ÜGYFÉL ÍRTA].
A fotózás típusa: [PÉLDÁUL CÉGES PORTRÉ, TERMÉK, RENDEZVÉNY]. Helyszín: [HELYSZÍN]. Időtartam: [ÓRA].

1. Írd le, mire lesznek valószínűleg a képek (weboldal, közösségi média, nyomtatott anyag), és ez milyen képarányt, tájolást és szöveghelyet igényel.
2. Készíts képlistát táblázatban: kép, leírás, képarány, kötelező vagy választható, becsült idő.
3. Sorold fel azokat a kérdéseket, amelyeket a fotózás előtt még tisztáznom kell az ügyféllel (például arculati színek, ki szerepel a képeken, kell-e modellnyilatkozat, hol jelennek meg a képek).
4. Írj egy rövid, barátságos e-mailt az ügyfélnek ezekkel a kérdésekkel.
```

A felhasználás helye nemcsak technikai kérdés: a felhasználási díj is függ attól, hol és mennyi ideig használják a képeket, ezért ezt az árajánlat előtt tisztázd.

## 2. Képkritika: második vélemény a válogatáshoz

A képeket is értelmező csevegők meg tudnak nézni egy feltöltött fotót, és érdemi visszajelzést adnak a kompozícióról, a fényről, az élességről és a színekről. Egy tapasztalt fotós szemét nem helyettesítik, de két helyzetben különösen hasznosak: ha egyedül dolgozol, és nincs kitől véleményt kérni, és ha egy sorozatból kell kiválasztani a legerősebb képeket.

```prompt
Fotós vagyok, ezt a képet [CÉL, PÉLDÁUL PORTFÓLIÓBA VAGY ÜGYFÉLNEK] szánom. Adj őszinte, szakmai kritikát, felesleges dicséret nélkül.

Nézd meg a kompozíciót, a fény irányát és minőségét, az élességet és a mélységélességet, a színeket és a fehéregyensúlyt, a háttér zavaró elemeit, és hogy a kép megfelel-e a célnak.
A végén írd le a három legfontosabb javítanivalót fontossági sorrendben, és hogy ezek utómunkával javíthatók-e, vagy újra kellene fotózni.
```

Sorozatnál tölts fel egyszerre öt-hat képet, és kérd, hogy rangsorolja őket egy adott célra, indoklással. Az indoklás a fontos: ha nem értesz vele egyet, abból is tanulsz, mert meg kell fogalmaznod, miért.

**Korlát:** a szolgáltató a feltöltött képet rendszerint kisebb felbontásban látja, ezért a finom élességhibát vagy a zajt nem mindig veszi észre. A 100%-os nagyításban végzett ellenőrzést ne bízd rá.

## 3. A saját stílusod leírása

Ha következetes stílusban dolgozol, érdemes egyszer pontosan leírni, milyen a színvilágod, a kontrasztod, a bőrtónusaid és a fényeid. Ez három dologra jó: átadhatod egy asszisztensnek vagy retusőrnek, egységesebb lesz tőle a portfóliód, és az ügyfeleknek is el tudod magyarázni, mire számíthatnak.

```prompt
Feltöltöttem nyolc képet a portfóliómból, amelyek a legjobban mutatják a stílusomat.

Írd le a közös jellemzőiket szakmai nyelven: színvilág és jellegzetes színeltolások, a kontraszt és a tónusgörbe jellege, telítettség, a bőrtónusok kezelése, a fény jellege, visszatérő kompozíciós megoldások.
Ebből készíts:
1. Egy rövid, ügyfeleknek szóló leírást a stílusomról (3-4 mondat, közérthetően).
2. Egy retusőrnek szóló, pontokba szedett utómunka-útmutatót.
```

## 4. Cím, leírás és kulcsszavak stockfotókhoz

A stockügynökségeknek beküldött képekhez cím, leírás és kulcsszavak kellenek, és ez képenként perceket vesz el. Az AI a feltöltött kép alapján gyorsan javaslatot tesz, de két dologra figyelj: kulcsszó csak olyasmi legyen, ami tényleg látszik a képen, és tartsd be az ügynökség szabályait (a kulcsszavak megengedett száma, márkanevek tilalma, felismerhető személyeknél modellnyilatkozat).

```prompt
Stockügynökségnek küldök be fotókat. A feltöltött képekhez képenként írj:
- egy rövid címet (legfeljebb 70 karakter, angolul),
- egy leírást (1-2 mondat, angolul),
- 25-35 angol kulcsszót fontossági sorrendben: előbb a fő téma, aztán a környezet, a hangulat és a technikai jellemzők.

Szabályok: csak azt írd le, ami a képen ténylegesen látszik. Ne használj márkanevet vagy védjegyet, és felismerhető helyszínt se nevezz meg, ha nem vagy biztos benne. Ne találj ki helyszínt vagy személyt.
```

Ugyanez a módszer a saját weboldaladon is működik. A képek helyettesítő szövege (alt szöveg) a látássérült látogatóknak és a keresőknek is fontos, mégis ritkán írja meg valaki rendesen.

## 5. Ügyfélkommunikáció, amely időt spórol

A fotós munka jelentős része levelezés. Néhány sablon, amelyet érdemes egyszer megírni az AI-val, és utána csak a konkrétumokat cserélni benne:

- **Fotózás előtti tájékoztató:** mit hozzon az ügyfél, mit vegyen fel, mire számítson, hogyan zajlik a fotózás.
- **Átadó levél:** hol éri el a képeket, meddig, és milyen felhasználási jogot kap hozzájuk.
- **Többletkérések:** amikor az ügyfél a megbeszéltnél több retusált képet vagy plusz munkát kér. A [nemet mondani az ügyfélnek](/promptok/nemet-mondani-az-ugyfelnek/) prompt segít úgy fogalmazni, hogy a jó kapcsolat megmaradjon.
- **Fizetési emlékeztető:** határozott, de udvarias. Kész szerkezetet ad hozzá a [fizetési emlékeztető és felszólítás ügyfélnek](/promptok/fizetesi-emlekezteto-ugyfelnek/) prompt.
- **Véleménykérés:** egy jó vélemény hozhatja a következő megrendelést. Erre jó a [véleménykérés elégedett ügyféltől](/promptok/velemenykeres-elegedett-ugyfeltol/) prompt.

## 6. Árazás: számold ki, mennyit kell kérned

Sok fotós a konkurencia áraihoz igazodik, és csak az év végén derül ki, hogy a sok munka mellett alig marad valami. Az AI-val gyorsan összeállíthatsz egy árkalkulációt:

```prompt
Segíts kiszámolni, mennyit kell kérnem egy fotózásért.

Éves költségeim: a felszerelés értékcsökkenése [FT], szoftver-előfizetések [FT], biztosítás [FT], marketing [FT], egyéb [FT]. Adók és járulékok: [VÁLLALKOZÁSI FORMA, HA TUDOD].
Évente nagyjából [SZÁM] fotózást vállalok. Egy fotózás átlagosan [ÓRA] óra fotózásból és [ÓRA] óra előkészítésből, utómunkából és levelezésből áll.
A havi nettó jövedelemcélom: [FT].

Számold ki lépésenként, mennyi legyen egy átlagos fotózás ára ahhoz, hogy elérjem a célomat. Mutasd meg a számítást, és írd le, mely feltételezések bizonytalanok.
```

Az adókat és a járulékokat a vállalkozási formád határozza meg, ezért az AI-tól kapott becslést egyeztesd a könyvelőddel. Ez nem pénzügyi vagy adótanácsadás.

## 7. Generatív javítás: hol a határ?

A képszerkesztők generatív funkciói (zavaró elem eltávolítása, a háttér kiterjesztése) rengeteg időt spórolnak. A kérdés az, mikor csal a fotós, és mikor csak a munkáját végzi.

- **Megrendelésre készült képeknél:** egy zavaró villanyoszlop eltávolítása retusálás. Egy hiányzó ember beillesztése a csoportképre viszont már olyasmi, amiről az ügyfélnek tudnia kell.
- **Dokumentarista képeknél, sajtófotóknál:** itt a kép tartalmát érintő generatív módosítás általában nem elfogadott. A megrendelő vagy a szerkesztőség szabálya az irányadó.
- **Pályázatoknál:** sok fotópályázat kifejezetten tiltja a generatív elemeket tartalmazó képeket, vagy külön kategóriába sorolja őket. Mindig olvasd el a kiírást.
- **Stockügynökségeknél:** a legtöbb ügynökség külön szabályozza, és jelöltetni kéri a generatív AI-jal készült vagy módosított képeket.

Egy egyszerű szabály: ha a módosítás megváltoztatja azt, ami a kép készítésekor történt, mondd el annak, aki a képet használja.

## Mire figyelj?

- A megrendelés tisztázásakor kérdezd meg a felhasználás helyét is, mert a felhasználási díj függ tőle.
- A képkritika segít, de a 100%-os nagyításban végzett ellenőrzést és a végső döntést ne bízd az AI-ra.
- Kulcsszóként csak azt add meg, ami a képen látszik, és tartsd be az ügynökség szabályait.
- Az árkalkulációt egyeztesd a könyvelőddel, mert ez nem pénzügyi vagy adótanácsadás.
- Ügyfélképet, felismerhető személyről készült fotót csak olyan eszközbe tölts fel, amelynek adatkezelésében megbízol, és ha kell, kérd az érintett hozzájárulását.
- Ha a generatív módosítás a kép tartalmát érinti, mondd el a megrendelőnek.
