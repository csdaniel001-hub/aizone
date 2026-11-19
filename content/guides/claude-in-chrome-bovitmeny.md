---
title: "Claude a Chrome-ban: így dolgozik helyetted a böngésződben"
seo_title: "Claude Chrome bővítmény: telepítés és használat"
summary: "A Claude in Chrome bővítménnyel a Claude olvas, kattint és űrlapot tölt ki a böngésződben. Mire jó, hogyan telepítsd, és hogyan használd biztonságosan?"
date: "2026-11-19"
updated: "2026-11-19"
minutes: 6
order: 27
related: [hosszu-dokumentum-osszefoglalasa, megeri-e-az-akcio, gyanus-uzenet-ellenorzese]
---
A legtöbb AI-csevegővel úgy dolgozol, hogy bemásolsz valamit, és visszakapsz egy szöveget. A **Claude in Chrome** bővítmény ennél tovább megy: a Claude a böngésződ oldalsávjában ül, látja az éppen megnyitott oldalt, és ha kéred, **kattint, gépel, navigál és űrlapot tölt ki** helyetted. Te közben nézed, és bármikor közbeléphetsz.

Az AIZone-on is így dolgozunk vele: a Claude a böngészőben generál mintaképeket a képgeneráló eszközökben, és ellenőrzi az oldalunk egyes részeit. Ebből az útmutatóból kiderül, mire jó, hogyan állítsd be, és mire figyelj.

## Mire jó a gyakorlatban?

- **Összehasonlítás több fülön.** Három webshopban nyitva van ugyanaz a porszívó: „Hasonlítsd össze az árat, a szállítási időt és a garanciát egy táblázatban.”
- **Hosszú oldal kivonata.** Egy hosszú cikk, szabályzat vagy termékleírás lényege pár pontban, anélkül hogy bármit bemásolnál.
- **Ismétlődő kattintgatás.** Egy webes felületen ugyanazt a tíz lépést kell végigcsinálni minden héten. A bővítményben egy munkafolyamat felvehető és visszajátszható, egy mentett utasítás pedig ütemezve is futtatható (naponta, hetente, havonta).
- **Űrlapok, amelyek nem érzékenyek.** Egy jelentkezési lap kitöltése a megadott adatokból, egy rendezvény regisztrációja, egy közös dokumentumba írt vázlat.
- **Fejlesztőknek:** a Claude Code-dal együtt a Claude meg tudja nyitni a készülő weboldalt, végigkattintja, és a hibaüzeneteket is elolvassa a konzolban.

## Mi kell hozzá?

- **Fizetős Claude-előfizetés.** A bővítmény a Pro, Max, Team és Enterprise csomagokhoz érhető el, az ingyenes csomaghoz a súgó nem említi.
- **Google Chrome asztali gépen.** A súgó szerint más Chromium-alapú böngészőkben (Edge, Brave, Opera) és mobilon nem támogatott.
- **Céges fióknál** a rendszergazda engedélyezheti vagy tilthatja, és megadhatja, mely oldalakon használható. Ha nem tudod telepíteni, őt kérdezd.

## Telepítés lépésről lépésre

1. Nyisd meg a Chrome-ot, és a Chrome Web Store-ban keresd meg a **Claude** bővítményt. A kiadó az Anthropic legyen, más, hasonló nevű bővítményt ne telepíts.
2. Kattints a **Hozzáadás a Chrome-hoz** (Add to Chrome) gombra.
3. Jelentkezz be a Claude-fiókoddal.
4. Tűzd ki a bővítményt: a puzzle ikonra kattintva a Claude melletti gombostűvel. Így mindig ott lesz az eszköztáron.
5. Fogadd el a kért engedélyeket. Ezek kellenek ahhoz, hogy a Claude lássa az oldalt és dolgozni tudjon rajta.

Ezután a Claude ikonra kattintva nyílik meg az oldalsáv, és böngészés közben is nyitva marad.

## Az első feladat

Kezdd egy egyszerű, kockázatmentes feladattal egy megbízható oldalon. Nyiss meg egy hosszú cikket, és írd az oldalsávba:

„Foglald össze ezt a cikket 5 pontban, és írd mellé, melyik állítás mögött van konkrét adat vagy forrás.”

Ha ez megy, jöhet egy cselekvős feladat, például: „Nyisd meg ezt a három terméket külön fülön, és készíts táblázatot az árukról, a méretükről és a vásárlói értékelések számáról.” A Claude a munkához megnyitott füleket egy külön fülcsoportba gyűjti, így látod, mivel dolgozik.

## Mennyit dönthet egyedül?

A beviteli mező melletti menüben három mód közül választhatsz:

- **Kézi jóváhagyás (Manually approve):** minden lépés előtt megkérdez, és te engedélyezed vagy elutasítod. Kezdésnek és ismeretlen oldalakon ezt ajánljuk.
- **Automatikus jóváhagyás (Automatically approve):** a Claude folyamatosan dolgozik, minden lépést biztonsági szempontból ellenőriz, a kockázatosakat leállítja, és ha kell, rákérdez.
- **Jóváhagyás nélkül (Skip all approvals):** nem áll meg és semmi nem ellenőrzi a lépéseit. Ezt csak akkor használd, ha pontosan tudod, mit csinálsz.

Egyes oldalakon külön engedélyt kér: engedélyezheted egyszer, mindig az adott oldalon, vagy elutasíthatod. Fájlletöltés, érzékeny adat beírása vagy hozzáférés megadása előtt akkor is rákérdez, ha az oldalt mindig engedélyezted. A megadott engedélyeket a bővítmény beállításaiban bármikor visszavonhatod.

## Biztonság: erre figyelj

A böngészőben dolgozó AI-nak van egy sajátos kockázata. Egy weboldalba, e-mailbe vagy dokumentumba rejtett utasítás (ezt hívják **prompt injectionnek**) megpróbálhatja rávenni a Claude-ot, hogy olyat tegyen, amit nem kértél. Az Anthropic biztonsági szűrőket használ ellene, de maga is azt írja, hogy a kockázat nem nulla. Ezért:

- **Külön Chrome-profil.** A legbiztonságosabb, ha a Claude egy olyan böngészőprofilban dolgozik, ahol nem vagy belépve a bankodba, az ügyfélkapuba vagy az orvosi fiókjaidba.
- **Érzékeny oldalakon ne használd.** Banki és befektetési felületen, jogi vagy egészségügyi adatoknál, céges bizalmas rendszerekben és mások személyes adatainál a súgó is azt javasolja, hogy maradj távol.
- **Minden látható adat bekerülhet.** A Claude képernyőképet készít a fülekről, amelyeken dolgozik. Bizalmas dokumentum mellett ne nyisd meg az oldalsávot.
- **Figyeld, mit csinál.** Ha váratlan oldalra megy, nem a feladathoz tartozó dolgokról kezd beszélni, vagy jelszót, kártyaadatot kér, állítsd le, és jelezd a csevegőben a visszajelzés gombbal.
- **A felelősség a tiéd.** Amit a Claude a nevedben elküld, megvásárol vagy módosít, azért te felelsz. Fizetés, küldés és törlés előtt mindig nézd át.

Vannak dolgok, amiket a Claude a böngészőben eleve nem csinál: nem kereskedik tőzsdén, nem oldja meg helyetted a robotellenőrző (CAPTCHA) feladványokat, és pénzügyi oldalak megnyitása előtt engedélyt kér.

## Hasznos tippek

- **Legyél konkrét.** „Keresd meg” helyett: „Az első öt találatból válaszd ki a 20 ezer forint alattiakat, és írd ki a nevüket, az árukat és a linket.”
- **Mentsd el, amit gyakran kérsz.** Egy gyakran használt utasítás elmenthető, és a csevegőben perjellel („/”) indítható.
- **Folytasd máshol.** Az oldalsávban indított munka a Claude előzményei közé kerül, és a weben, az asztali alkalmazásban vagy a telefonon is folytathatod.
- **Hagyd dolgozni.** Ha átváltasz egy másik fülre, a Claude a háttérben folytatja, amíg a Chrome nyitva van.

## Mire figyelj?

- **A bővítmény béta.** A funkciók és a menüpontok neve sűrűn változik. Ha valami másképp néz ki, mint itt, a [Claude súgójában](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome) a friss leírást találod.
- **Nem helyettesíti az ellenőrzést.** A Claude által összegyűjtött árakat, adatokat döntés előtt nézd meg az eredeti oldalon is. Erről szól az [AI válaszának ellenőrzése](/utmutatok/ai-valasz-ellenorzese/) útmutató.
- **Személyes adatot ne adj meg feleslegesen.** Ami nem kell a feladathoz, azt ne írd be. Részletek: [Mit ne írj be egy AI-csevegőbe?](/utmutatok/mit-ne-irj-be-az-ai-ba/)
