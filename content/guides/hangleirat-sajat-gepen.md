---
title: "Hangfelvétel leírása a saját gépen Whisperrel: Buzz telepítése"
seo_title: "Hangfelvétel leírása saját gépen: Whisper és Buzz"
summary: "Interjú, megbeszélés vagy előadás magyar leirata internet nélkül, ingyen: így telepítsd a Buzzt, válassz Whisper-modellt, és mire figyelj a pontosságnál."
date: "2026-11-21"
updated: "2026-11-21"
minutes: 8
order: 60
related: [meeting-jegyzetbol-teendok, interju-elokeszitese-ujsagironak, telefonhivas-osszefoglalasa-crm-be]
---
Egy egyórás interjú vagy megbeszélés begépelése órákig tart. Az online leiratkészítő szolgáltatások ezt percek alatt megcsinálják, de a hangfelvételt fel kell tölteni hozzájuk. Egy bizalmas ügyfélbeszélgetésnél, egy HR-interjúnál vagy egy belső megbeszélésnél ez sokszor nem fér bele.

A megoldás a Whisper: az OpenAI nyílt beszédfelismerő modellje, amely a saját gépeden is fut, magyarul is ért, és internet nélkül készít leiratot. A legegyszerűbb grafikus program hozzá a Buzz, amely ingyenes és nyílt forrású.

## Mi kell hozzá?

- **Windows, Mac vagy Linux.** A Buzz mindhárom rendszeren fut.
- **Videokártya nem kötelező.** A kisebb Whisper-modellek processzoron is elfutnak. A nagyobbakhoz és a gyorsabb leirathoz jól jön a videokártya, de a Buzz a dokumentációja szerint a beépített grafikus vezérlőket is tudja használni.
- **Néhány GB szabad hely** a modelleknek.
- **Jó minőségű felvétel.** Ez számít a legtöbbet a pontosságban, minden más csak utána jön.

## 1. A Buzz telepítése

1. Töltsd le a Buzzt a hivatalos oldaláról vagy a fejlesztő GitHub-oldalának kiadásai közül. A sima, ingyenes változatot keresd (a Buzz Classic néven is szerepelhet). Macre külön, natív kiadás is készül az App Store-ban.
2. **Windowson** csomagold ki és indítsd el a programot. **Macen** nyisd meg a letöltött DMG fájlt, vagy ha használod a Homebrew-t, telepítheted így is: `brew install --cask buzz`.
3. Indítsd el a programot.

## 2. Az első leirat

1. A Buzzban válaszd a fájl importálását, és add meg a hang- vagy videofájlt (MP3, M4A, WAV, MP4 és a többi szokásos formátum).
2. **Modelltípus:** a Buzz többféle Whisper-motort kínál (például Whisper, Whisper.cpp, Faster Whisper). Kezdésnek maradj az alapértelmezettnél.
3. **Modellméret:** a kicsitől (tiny) a nagyig (large) választhatsz. Minél nagyobb, annál pontosabb, de annál lassabb, és több memória kell hozzá. Magyar szöveghez a nagyobb modellek ajánlottak, a legkisebbek magyarul sokat hibáznak.
4. **Nyelv:** állítsd be kézzel, hogy magyar. Az automatikus nyelvfelismerés rövid vagy vegyes nyelvű felvételnél tévedhet.
5. **Feladat:** leirat (transcribe). A fordítás (translate) a Whisperben angolra fordít, ez most nem kell.
6. Indítsd el. Az első futásnál a program letölti a választott modellt.
7. Ha kész, a leiratot exportálhatod sima szövegként (TXT), vagy feliratfájlként (SRT, VTT), időbélyegekkel.

Egy tipp a modell kiválasztásához: kezdd egy 2-3 perces részlettel. Próbáld ki egy közepes és egy nagy modellel, és hasonlítsd össze, melyik pontossága elég neked, és mennyi ideig tartott. Így nem egy egyórás felvételen derül ki, hogy rossz beállítást választottál.

## 3. Mennyire pontos?

A Whisper magyarul is jól használható, de nem tökéletes. Ezekre számíts:

- **Nevek és szakszavak.** A tulajdonneveket, cégneveket, rövidítéseket gyakran elírja. Ezeket mindig ellenőrizd.
- **Számok és dátumok.** Összegeknél, telefonszámoknál, dátumoknál nézd vissza a felvételt.
- **Egymás szavába vágás.** Ha többen beszélnek egyszerre, a leirat összekeveredik.
- **Beszélők.** A sima leirat nem mindig jelöli, ki mit mondott. Ha ez fontos, a leiratban kézzel jelöld a beszélőváltásokat, vagy nézd meg, hogy az általad használt beállítás tud-e beszélőket szétválasztani.
- **Háttérzaj.** Kávéházi zaj, visszhangos terem, telefonos minőség: mind rontja a pontosságot.

Jobb felvételhez: a mikrofon legyen közel a beszélőhöz, csendes helyen rögzíts, és ha lehet, mindenkinek legyen saját mikrofonja.

## 4. A leiratból jegyzőkönyv, szintén a gépen

A nyers leirat önmagában hosszú és nehezen olvasható. Ha a gépeden fut egy helyi szöveges modell is (lásd az [LM Studio telepítése](/utmutatok/lm-studio-telepitese/) útmutatót), az összefoglalás is a gépen maradhat. Másold be a leiratot, és kérj belőle összefoglalót, döntéseket és teendőket. Ehhez a [megbeszélés jegyzetéből teendők](/promptok/meeting-jegyzetbol-teendok/) prompt ad kész szerkezetet.

Hosszú, egyórás leiratnál figyelj a kontextusra: lehet, hogy a helyi modell nem látja egyszerre az egészet. Ilyenkor szakaszonként kérj összefoglalót, és a végén a részekből egy közöset. A kontextusról a [gépigényről szóló útmutató](/utmutatok/lokalis-ai-gepigeny/) szól.

## Mire figyelj?

- **A felvételhez a résztvevők hozzájárulása kell.** Megbeszélést, interjút vagy telefonhívást csak úgy rögzíts, hogy erről mindenki tud, és beleegyezett. Ez nem jogi tanácsadás.
- **A leiratot mindig nézd át.** Különösen a neveket, számokat és mindent, amit idézni fogsz.
- **Ne bízz az automatikus nyelvfelismerésben.** Állítsd be kézzel a magyart.
- **A helyi leirat akkor marad helyi, ha a többi lépés is az.** Ha a kész leiratot utána egy felhős AI-ba másolod összefoglalásra, az adat ott már elhagyja a gépet.
