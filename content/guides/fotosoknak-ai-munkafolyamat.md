---
title: "AI fotósoknak: brieftől a leadásig, a fotóid meghamisítása nélkül"
seo_title: "AI fotósoknak: profi munkafolyamat"
summary: "Felvételi lista ügyfélbriefből, képkritika, stílusleírás, kulcsszavazás, ügyfélkommunikáció és árazás AI-jal, a generatív javítás etikájával."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 14
order: 40
toc: true
related: [nehez-ugyfelhelyzet-kommunikacioja, velemenykeres-elegedett-ugyfeltol, fizetesi-emlekezteto-ugyfelnek, nemet-mondani-az-ugyfelnek]
---
A fotósok jó része két okból tart az AI-tól: elveszi-e a munkát, és meghamisítja-e a képet. Ez az útmutató egyikről sem szól. Arról szól, hogyan veheti le az AI a fotózás körüli munka nagyját, a brief értelmezésétől az ügyfélkommunikáción és a kulcsszavazáson át az árazásig, hogy több időd maradjon fotózni.

A képszerkesztő programok saját AI-funkciói (zajszűrés, maszkolás, kiválogatás) gyorsan változnak, ezért itt nem egy-egy program gombjairól lesz szó, hanem olyan munkafolyamatról, amely bármelyik csevegő AI-jal (ChatGPT, Claude, Gemini) működik.

## 1. Briefből felvételi lista

Az ügyfél ritkán mondja meg pontosan, mire van szüksége. „Szeretnénk pár jó képet a weboldalra” mögött lehet csapatfotó, termékkép, hangulatkép és egy fejléc, ami fekvő, és szöveget kell elbírnia. Az AI segít a homályos briefből konkrét felvételi listát csinálni, és rávilágít arra, amit még meg kell kérdezned.

```prompt
Ez az ügyfél briefje egy fotózáshoz: [BRIEF, AHOGY AZ ÜGYFÉL ÍRTA].
A fotózás típusa: [PÉLDÁUL CÉGES PORTRÉ, TERMÉK, RENDEZVÉNY]. Helyszín: [HELYSZÍN]. Idő: [ÓRA].

1. Írd le, mire lesznek valószínűleg a képek (weboldal, közösségi média, nyomtatás), és ez milyen képarányt, tájolást, szöveghelyet igényel.
2. Készíts felvételi listát táblázatban: kép, leírás, képarány, kötelező vagy opcionális, becsült idő.
3. Sorold fel azokat a kérdéseket, amelyeket a fotózás előtt még tisztáznom kell az ügyféllel (például arculati színek, ki szerepel, kell-e modellhozzájárulás, hol jelennek meg a képek).
4. Írj egy rövid, barátságos e-mailt az ügyfélnek ezekkel a kérdésekkel.
```

A felhasználás helye nem csak technikai kérdés: a licencdíj is függ attól, hol és mennyi ideig használják a képet, ezért ezt az árajánlat előtt tisztázd.

## 2. Képkritika: egy másik szem a válogatáshoz

A multimodális csevegők meg tudnak nézni egy feltöltött fotót, és érdemi visszajelzést adnak kompozícióról, fényről, élességről, színről. Nem helyettesítik egy tapasztalt fotós szemét, de két helyzetben különösen hasznosak: ha egyedül dolgozol és nincs kitől véleményt kérni, és ha egy sorozatból kell kiválasztani a legerősebb képeket.

```prompt
Fotós vagyok, ezt a képet [CÉL, PÉLDÁUL PORTFÓLIÓBA VAGY ÜGYFÉLNEK] szánom. Adj őszinte, szakmai kritikát, ne dicsérj feleslegesen.

Nézd meg: kompozíció, fény iránya és minősége, élesség és mélységélesség, színek és fehéregyensúly, háttér zavaró elemei, és hogy a kép megfelel-e a célnak.
A végén írd le a három legfontosabb javítanivalót, sorrendben, és hogy ezek utómunkával javíthatók-e, vagy újra kellene fotózni.
```

Sorozatnál tölts fel öt-hat képet egyszerre, és kérd, hogy rangsorolja őket egy adott célra, indoklással. Az indoklás a fontos: ha nem értesz egyet vele, abból is tanulsz, mert kimondod, miért.

**Korlát:** a feltöltött képet a szolgáltató rendszerint kisebb felbontásban látja, ezért finom élességhibát vagy zajt nem mindig vesz észre. A 100%-os nagyítást ne bízd rá.

## 3. Saját stílusod leírása

Ha következetes stílusban dolgozol, érdemes egyszer pontosan leírni: milyen a színvilágod, a kontrasztod, a bőrtónusaid, a fényeid. Ez három dologra jó: egy asszisztensnek vagy retusőrnek átadhatod, egységes portfólióhoz igazodhatsz, és ügyfélnek is el tudod magyarázni, mit kap.

```prompt
Feltöltöttem nyolc képet a portfóliómból, amelyek a stílusomat a legjobban mutatják.

Írd le a közös jellemzőiket szakmai nyelven: színvilág és színárnyalat-eltolások, kontraszt és tónusgörbe jellege, telítettség, bőrtónusok kezelése, fény jellege, jellemző kompozíciós megoldások.
Ebből készíts:
1. Egy rövid, ügyfélnek szóló leírást a stílusomról (3-4 mondat, közérthetően).
2. Egy retusőrnek szóló, pontokba szedett utómunka-útmutatót.
```

## 4. Kulcsszavazás és képaláírás stockfotóhoz

A stockügynökségeknek leadott képekhez cím, leírás és kulcsszavak kellenek, és ez képenként percekbe telik. Az AI a feltöltött képből gyorsan javaslatot tesz, de két dologra figyelj: a kulcsszó csak olyasmit írjon le, ami tényleg a képen van, és tartsd be az ügynökség szabályait (kulcsszavak száma, márkanevek tilalma, felismerhető személyekhez modellhozzájárulás).

```prompt
Stockügynökségnek adok le fotókat. A feltöltött képekhez képenként írj:
- egy címet (legfeljebb 70 karakter, angolul),
- egy leírást (1-2 mondat, angolul),
- 25-35 kulcsszót angolul, fontossági sorrendben: előbb a fő téma, aztán a környezet, a hangulat, a technikai jellemzők.

Szabályok: csak azt írd le, ami a képen ténylegesen látszik. Ne használj márkanevet, védjegyet, felismerhető helyszínt, ha nem vagy biztos benne. Ne találj ki helyszínt vagy személyt.
```

Ugyanez a módszer a saját weboldaladnál is működik: a képek alternatív szövege (alt) a látássérült látogatóknak és a keresőknek is fontos, és ritkán ír valaki jót.

## 5. Ügyfélkommunikáció, ami időt spórol

A fotós munka jelentős része levelezés. Néhány sablon, amelyet egyszer érdemes megírni az AI-val, és utána csak a konkrétumokat cserélni:

- **Fotózás előtti tájékoztató:** mit hozzon, mit vegyen fel, mire számítson, hogyan zajlik a nap.
- **Leadási levél:** hol éri el a képeket, meddig, milyen felhasználási jog jár hozzájuk.
- **Plusz kérések kezelése:** amikor az ügyfél a megállapodottnál több retusált képet vagy extra munkát kér. A [nemet mondani az ügyfélnek](/promptok/nemet-mondani-az-ugyfelnek/) prompt segít úgy mondani, hogy a kapcsolat megmaradjon.
- **Fizetési emlékeztető:** határozott, de udvarias. Ehhez a [fizetési emlékeztető ügyfélnek](/promptok/fizetesi-emlekezteto-ugyfelnek/) prompt ad kész szerkezetet.
- **Vélemény kérése elégedett ügyféltől:** a jó vélemény a következő megrendelés, erre a [véleménykérés elégedett ügyféltől](/promptok/velemenykeres-elegedett-ugyfeltol/) prompt jó.

## 6. Árazás: számold ki, mennyit kell kérned

Sok fotós a konkurencia árához igazodik, és csak év végén derül ki, hogy a sok munka mellett alig marad valami. Az AI-val gyorsan felépíthetsz egy árkalkulációt:

```prompt
Segíts kiszámolni, mennyit kell kérnem egy fotózásért.

Költségeim évente: felszerelés értékcsökkenése [FT], szoftver-előfizetések [FT], biztosítás [FT], marketing [FT], egyéb [FT]. Adók és járulékok: [VÁLLALKOZÁSI FORMA, HA TUDOD].
Évente nagyjából [SZÁM] fotózást vállalok, egy fotózás átlagosan [ÓRA] óra fotózás + [ÓRA] óra előkészítés, utómunka és levelezés.
Havi nettó jövedelemcélom: [FT].

Számold ki lépésenként, mennyi legyen egy átlagos fotózás ára, hogy kijöjjön a célom. Mutasd meg a számítást, és írd le, mely feltételezések bizonytalanok.
```

Az adókat és járulékokat a vállalkozási formád határozza meg. Az AI-tól kapott becslést könyvelővel egyeztesd. Ez nem pénzügyi vagy adótanácsadás.

## 7. Generatív javítás: hol a határ?

A képszerkesztők generatív funkciói (zavaró elem eltávolítása, háttér kiterjesztése) óriási időt spórolnak. A kérdés az, mikor csal a fotós, és mikor csak dolgozik.

- **Ügyfélmunkánál:** egy kóbor villanyoszlop eltávolítása retus. Egy hiányzó ember beillesztése a csoportképre már olyasmi, amiről az ügyfélnek tudnia kell.
- **Dokumentarista munkánál, sajtófotónál:** itt a tartalmat érintő generatív módosítás általában nem elfogadott. A megrendelő vagy a médium szabálya az irányadó.
- **Pályázatoknál:** sok fotópályázat kifejezetten tiltja vagy külön kategóriába sorolja a generatív elemeket tartalmazó képeket. Mindig olvasd el a kiírást.
- **Stockügynökségeknél:** a legtöbb ügynökség külön szabályozza és jelöltetni kéri a generatív AI-jal készült vagy módosított képeket.

Egy egyszerű szabály: ha a módosítás megváltoztatja, mi történt a kép készítésekor, mondd el annak, aki a képet használja.

## Mire figyelj?

- A brief tisztázásánál kérdezd meg a felhasználás helyét is, mert a licencdíj függ tőle.
- A képkritika segít, de a 100%-os nagyítást és a végső döntést ne bízd az AI-ra.
- Kulcsszóként csak azt írd le, ami a képen van, és tartsd be az ügynökség szabályait.
- Az árkalkulációt egyeztesd könyvelővel, mert ez nem pénzügyi vagy adótanácsadás.
- Ügyfélképet, felismerhető személy fotóját csak olyan eszközbe töltsd fel, amelynek adatkezelésében megbízol, és ha kell, kérd az érintett hozzájárulását.
- A generatív módosítást, ha a kép tartalmát érinti, mondd el a megrendelőnek.
