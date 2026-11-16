// Our own free tools (not the AI products under /eszkozok/). Shown in the menu, on /eszkoztar/, on the home page,
// and as a hint on the prompts listed in `prompts`. `isNew` puts the "új" badge next to it in the menu.

// Gyakori kérdések az eszközoldalak alján (a keresésekben gyakori kérdésekre válaszol, FAQPage adattal).
const FAQ = {
  'hatter-generator': [
    ['Ingyenes a háttérgenerátor?', 'Igen, regisztráció nélkül, korlátlanul használhatod. A kép a böngésződben készül, nem kerül fel sehova.'],
    ['Milyen méretű hátteret tudok letölteni?', 'Választhatsz kész méretek közül (telefon, asztali gép, közösségi média, prezentáció), vagy megadhatsz saját méretet, egészen 4K-ig. A letöltés PNG-ben történik.'],
    ['Mi az a low poly háttér?', 'Apró háromszögekből álló, sokszögű minta, amely a színátmenetet lapokra bontja. Modern, technológiai hatású, prezentációk és weboldalak kedvelt háttere.'],
    ['Használhatom a képeket üzleti célra?', 'Igen, az itt készített hátteret szabadon felhasználhatod saját és üzleti anyagaidban is, forrásmegjelölés nélkül.'],
  ],
  'karakter-epito': [
    ['Ingyenes a karaktergenerátor?', 'Igen, regisztráció nélkül használhatod. Az eszköz nem rajzol: kész leírást és képgeneráló promptot ad, amit a ChatGPT-be, a Geminibe vagy a Midjourneybe másolhatsz.'],
    ['Milyen karaktert tudok vele készíteni?', 'Fantasy, sci-fi, modern, történelmi és mesés világba illő szereplőt, fajjal, szereppel, külsővel, öltözékkel és rajzstílussal. Egy gombbal véletlen karaktert is kérhetsz.'],
    ['Hogyan lesz minden képen ugyanolyan a karakterem?', 'Másold be a karakterleírást szóról szóra minden promptba, és az első jól sikerült képet add meg referenciaként. Részletesen az egységes képsorozatról szóló útmutató írja le.'],
  ],
  'szoveg-tisztito': [
    ['Miért van tele csillaggal a ChatGPT-ből kimásolt szöveg?', 'Az AI-k a választ markdown jelöléssel írják: a csillag félkövért, a kettőskereszt címsort jelent. A csevegőablak ezt formázva mutatja, de bemásoláskor sokszor a jelek maradnak meg.'],
    ['Hogyan másoljam a ChatGPT válaszát Wordbe formázva?', 'Illeszd be a szöveget a tisztítóba, válaszd a formázott módot, és másold ki. Wordbe és e-mailbe így valódi félkövér, címsor, lista és táblázat kerül.'],
    ['Claude- és Gemini-szöveggel is működik?', 'Igen, minden olyan szöveggel, amely markdown jelölést használ, akár a Claude, a Gemini, a Copilot vagy más AI válaszából másoltad.'],
    ['Elküldi valahova a szövegemet?', 'Nem. A tisztítás a böngésződben történik, a szöveg nem megy fel szerverre.'],
  ],
  'suno-stilus': [
    ['Mit írjak a Suno Style mezőjébe?', 'Rövid, angol nyelvű leírást a műfajról, a tempóról, a hangulatról, a hangszerekről és az énekről. A stílusépítő ezt kattintással rakja össze, neked csak be kell másolnod.'],
    ['Magyarul vagy angolul írjam a Suno promptot?', 'A stílusleírás angolul működik a legjobban, a dalszöveg viszont lehet magyar. A stílusépítő alatt tippeket is találsz a magyar dalszöveghez.'],
    ['Ingyenes a Suno stílusépítő?', 'Igen, regisztráció nélkül használhatod. Magát a dalt a Suno készíti el, annak a saját feltételei vonatkoznak rá.'],
  ],
  'logo-prompt': [
    ['Kész logót kapok az eszközzel?', 'Nem, kész képgeneráló promptot kapsz, amelyből a ChatGPT, a Gemini vagy a Midjourney logóötleteket rajzol. A végleges logót érdemes vektorosan újrarajzoltatni egy grafikussal vagy szerkesztőben.'],
    ['Melyik AI-jal készítsek logót?', 'Ötleteléshez bármelyik képgenerátor jó. Ha szöveg is van a logóban, a csevegőbe épített generátorok (ChatGPT, Gemini) általában pontosabban írják ki a betűket.'],
    ['Levédethetem az AI-jal készült logót?', 'A pusztán AI-jal generált kép szerzői jogi védelme bizonytalan, és véletlenül hasonlíthat létező logóra. Védjegybejelentés előtt kérj szakértői tanácsot. Ez nem jogi tanács.'],
  ],
  'szinpaletta': [
    ['Hogyan válasszak színpalettát?', 'Indulj ki egy fő színből, és válassz hozzá harmóniát: analóg a nyugodt, komplementer a kontrasztos, triád a játékos hatáshoz. A szóköz megnyomására új palettát kapsz, a tetsző színeket rögzítheted.'],
    ['Milyen formátumban kapom a színkódokat?', 'HEX színkódként, és egy kattintással másolhatod CSS-változóként, listaként vagy képgeneráló promptba illeszthető szövegként.'],
    ['Mit jelent a kontrasztjelzés?', 'Megmutatja, hogy fehér vagy fekete szöveg olvasható-e az adott színen a WCAG akadálymentességi ajánlás szerint.'],
  ],
  'qr-kod-generator': [
    ['Lejár a QR-kód, amit itt készítek?', 'Nem. A kód közvetlenül a megadott linket vagy szöveget tartalmazza, nincs mögötte átirányító szolgáltatás, ezért addig működik, amíg maga a link él.'],
    ['Ingyenes a QR-kód generátor?', 'Igen, regisztráció, vízjel és darabszámkorlát nélkül. A kódot üzleti célra is szabadon használhatod.'],
    ['Milyen formátumban tölthetem le?', 'PNG-ben 512 és 4096 képpont közötti szélességben, átlátszó háttérrel is, és SVG-ben, amely nyomtatáshoz bármekkorára nagyítható.'],
    ['Biztonságos megadni a Wi-Fi jelszavamat?', 'A kód a böngésződben készül, a beírt adat nem megy fel szerverre. A kész kódot viszont bárki beolvashatja, aki látja, ezért csak oda tedd ki, ahol a vendégeidnek szánod.'],
    ['Tehetek logót a QR-kód közepére?', 'Saját kép feltöltésére nincs lehetőség, mert az eszköz semmit nem tölt fel. Választhatsz viszont tizenkét beépített ikon közül, vagy beírhatsz legfeljebb négy karaktert, például a márkád kezdőbetűit.'],
    ['Miért nem olvassa be a telefon a színes kódot?', 'Többnyire a kevés kontraszt miatt. A kód legyen sötét, a háttér világos, és nyomtatás előtt mindig próbáld ki két különböző telefonnal.'],
  ],
  'prompt-epito': [
    ['Mitől lesz jó egy ChatGPT prompt?', 'Attól, hogy benne van a feladat, a háttér (kinek, mire kell), a kért forma és a hangnem. A prompt építő ezeket kérdezi végig, és kész szöveget rak össze belőlük.'],
    ['Claude-hoz és Geminihez is jó a prompt?', 'Igen, a felépítés minden nagy csevegő AI-nál működik.'],
    ['Ingyenes?', 'Igen, regisztráció nélkül használhatod, és semmit nem tárolunk abból, amit beírsz.'],
  ],
  'prompt-ellenorzo': [
    ['Mit néz az ellenőrző?', 'A kitöltetlen mezőket, a hiányzó hátteret és formátumot, az egymásnak ellentmondó kéréseket és a bent felejtett személyes adatot, például e-mail-címet vagy telefonszámot.'],
    ['Elküldi valahova a promptomat?', 'Nem. Az ellenőrzés a böngésződben történik, a szöveg nem megy fel szerverre.'],
  ],
};

export default [
  { slug: 'hatter-generator', line: '15 minta, csempézhető is', short: 'Háttér, minta', title: 'Háttér- és mintagenerátor', icon: 'shapes', isNew: true,
    text: 'Low poly, hullámos, hálózatos és még tizenkét modern minta a saját színeidben, 4K-ig, csempézhető textúraként is. Letölthető PNG, AI nélkül.',
    hint: 'Ha mintás háttér kell, AI nélkül is elkészítheted, a saját színeiddel.',
    prompts: ['hatterkep-telefonra', 'kozossegi-poszt-hatterkep', 'plakat-hatter-szoveghellyel', 'ismetlodo-minta', 'blogcikk-boritokep', 'synthwave-tajkep'] },
  { slug: 'karakter-epito', line: 'Karakter kattintással', short: 'Karakter', title: 'Karakterépítő', icon: 'user', isNew: true,
    text: 'Kattintással rakod össze a karaktert, és kész képpromptot meg karakterlapot kapsz névvel, céllal, titokkal.',
    hint: 'Kattintással is összerakhatod a karaktert, gépelés nélkül, karakterlappal együtt.',
    prompts: ['karakter-illusztracio', 'karakterlap-tobb-nezetbol', 'karakter-hattertortenete', 'sotet-fantasy-karakter', 'cyberpunk-karakterportre', 'rajzfilmes-avatar', 'regenyszereplo-kidolgozasa', 'szerepjatek-kaland-egy-estere', 'portre-kitalalt-szemelyrol'] },
  { slug: 'szoveg-tisztito', line: 'Csillagok nélkül, Wordbe', short: 'Szövegtisztító', title: 'AI-szöveg tisztító', icon: 'eraser', isNew: true,
    text: 'Csillagok, kettőskeresztek és hivatkozásjelek nélkül, magyar idézőjellel és gondolatjellel: az AI válasza Wordbe és e-mailbe készen.',
    hint: 'Ha a választ Wordbe vagy e-mailbe másolnád, az AI-szöveg tisztító eltünteti belőle a csillagokat és a kettőskereszteket.',
    prompts: [], cats: ['irodai-munka', 'ujsagiras', 'allaskereses'] },
  { slug: 'suno-stilus', line: 'Stílusleírás kattintással', short: 'Suno stílus', title: 'Suno stílusépítő', icon: 'music', isNew: true,
    text: 'Műfaj, korszak, hangulat, tempó, hangszerek és ének kattintással, kész angol stílusleírás a Suno Style mezőjébe.',
    hint: 'A stílusleírást kattintással is összerakhatod, angolul, ahogy a Suno érti.',
    prompts: [], cats: ['zene'] },
  { slug: 'logo-prompt', line: 'Logóötlet AI-val', short: 'Logóprompt', title: 'Logóprompt', icon: 'spark', isNew: true,
    text: 'Iparág, logótípus, stílus, színek és hangulat kattintással, kész prompt egy eredeti, kicsiben is működő logóhoz.',
    hint: 'A logó leírását kattintással is összerakhatod, kész képgeneráló prompttal.',
    prompts: ['logootletek-vazlat'] },
  { slug: 'szinpaletta', line: '5 illő szín egy kattintással', short: 'Színpaletta', title: 'Színpaletta-generátor', icon: 'palette', isNew: true,
    text: 'Öt egymáshoz illő szín egy kattintással, színkódokkal és olvashatósági jelzéssel, és belőlük rögtön háttér is készülhet.',
    hint: 'Ha nincs még színed, a színpaletta-generátor ad öt egymáshoz illőt, színkódokkal.',
    prompts: ['logootletek-vazlat', 'ikonkeszlet-egyseges-stilusban', 'kozossegi-poszt-hatterkep', 'plakat-hatter-szoveghellyel'] },
  { slug: 'qr-kod-generator', line: 'Stílusok, ikon, keret, nem jár le', short: 'QR-kód', title: 'QR-kód generátor', icon: 'qr', isNew: true,
    text: 'QR-kód linkhez, Wi-Fihez, névjegyhez, WhatsApphoz: kész stílusok, színátmenet, középső ikon, keret felirattal. PNG és SVG, nem jár le, nincs vízjel.', prompts: [] },
  { slug: 'prompt-epito', line: 'Saját prompt lépésenként', short: 'Prompt építő', title: 'Prompt építő', icon: 'wand',
    text: 'Feladat, háttér, forma, hangnem: lépésenként összerakja a saját promptodat, ha a könyvtárban nincs pont olyan.', prompts: [] },
  { slug: 'prompt-ellenorzo', line: 'Átnézés elküldés előtt', short: 'Ellenőrző', title: 'Promptellenőrző', icon: 'check',
    text: 'Beillesztett prompt átnézése elküldés előtt: üres mezők, hiányzó háttér, ellentmondó kérések, bent felejtett személyes adat.', prompts: [] },
].map((k) => ({ ...k, url: `/${k.slug}/`, faq: FAQ[k.slug] || [] }));
