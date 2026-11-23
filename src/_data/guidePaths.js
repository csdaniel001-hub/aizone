// Tudásterületek és olvasási útvonalak az útmutatókhoz.
// Minden útmutató pontosan egy terület "guides" listájában szerepel (ez az elsődleges helye, a sorrend az útvonal).
// Az "also" listában más területről átvett, rokon cikkek állnak: a blokkban megjelennek, de az útvonalba nem számítanak bele.
// page: true esetén a terület saját aloldalt kap: /utmutatok/<slug>/ (csak 5+ cikkes, keresett témánál érdemes).
export default [
  {
    slug: 'promptiras-alapok',
    title: 'Promptírás és AI-alapok',
    short: 'Az első beszélgetéstől a jó promptig: ezzel kezdd, ha most ismerkedsz az AI-jal.',
    page: true,
    seoTitle: 'Promptírás és AI-alapok: útmutatók kezdőknek',
    description: 'Hogyan kérdezz jól egy AI-t? Tizenegy magyar útmutató: az első beszélgetés, a ChatGPT, Gemini, Claude, Copilot és Midjourney használata, a jó prompt és a gyakori hibák.',
    intro: `A legtöbb csalódás az AI-jal nem a gépen múlik, hanem a kérdésen. Ugyanaz a chat egy homályos kérésre általános, semmitmondó választ ad, egy jól megírt promptra viszont használható, a te helyzetedre szabott eredményt.

Ez az útvonal tizenegy útmutatóból áll. Az első a teljesen kezdőknek szól, utána öt rövid útmutató mutatja be a legismertebb eszközöket (ChatGPT, Gemini, Claude, Copilot, Midjourney): csomagok, fontos beállítások, első feladatok. A többi lépésenként építi fel, hogyan írj jó promptot, mit tegyél, ha az első válasz nem jó, és hogyan válaszd ki a feladatodhoz illő AI-t. Mindegyik végén kipróbálható promptokat találsz.`,
    faq: [
      { q: 'Mi az a prompt?', a: 'A prompt az a szöveg, amit az AI-nak írsz: a kérdés vagy a feladat leírása. Minél pontosabban írod le, mit szeretnél, kinek szól és milyen formában kéred, annál jobb választ kapsz.' },
      { q: 'Kell programozni tudni a promptíráshoz?', a: 'Nem. A promptot hétköznapi magyar mondatokkal írod. A jó prompt nem technikai tudáson múlik, hanem azon, hogy mennyire pontosan írod le a helyzetedet és a célodat.' },
      { q: 'Melyik útmutatóval kezdjem?', a: 'Ha még sosem használtál AI-chatet, a gyorstalpalóval. Ha már próbáltad, de nem voltál elégedett az eredménnyel, a jó prompt hat eleméről szóló útmutatóval.' },
    ],
    guides: ['ai-gyorstalpalo-kezdoknek', 'chatgpt-hasznalata', 'gemini-hasznalata', 'claude-hasznalata', 'copilot-hasznalata', 'midjourney-hasznalata', 'jo-prompt-irasa', 'gyakori-prompthibak', 'ha-az-elso-valasz-nem-jo', 'magyarul-vagy-angolul', 'melyik-ai-t-valasszam'],
  },
  {
    slug: 'megbizhatosag',
    title: 'Megbízhatóság és adatvédelem',
    short: 'Mikor tévedhet az AI, mit ne írj be neki, és hogyan lehet felismerni a gépi szöveget.',
    guides: ['ai-valasz-ellenorzese', 'oszinte-visszajelzes-ai-tol', 'mit-ne-irj-be-az-ai-ba', 'ai-vizjel-es-ai-detektorok', 'ai-csalasok-felismerese', 'ai-agent-biztonsagosan'],
  },
  {
    slug: 'kepgeneralas',
    title: 'Képgenerálás',
    short: 'A jó képprompttól az egységes sorozaton át a felhasználási jogokig.',
    page: true,
    seoTitle: 'AI képgenerálás: útmutatók lépésről lépésre',
    description: 'AI képgenerálás magyarul, sorrendben: képprompt, profi munkafolyamat, fotorealisztikus képek, egységes sorozat, saját fotó átalakítása és javítása, jogok.',
    intro: `Egy szép AI-képet ma bárki tud készíteni. Olyat, amilyet előre elképzeltél, és amely egy sorozatban, egy hirdetésben vagy egy könyvben is megállja a helyét, már kevesebben. A különbség nem a képgenerátoron múlik, hanem azon, hogyan írod le a képet, és milyen sorrendben dolgozol.

Ez az útvonal tizenegy útmutatóból áll. Az első a képprompt felépítését mutatja meg: téma, kamera, fény, stílus, a második azt, mit kapsz ingyen. A következők a teljes munkafolyamatot, a fotószerű marketingképeket, a következetes képsorozatot és a visszatérő szereplőt, egy kipróbált stílus lépéseit, a saját fotó átalakítását, a régi vagy gyenge fotók feljavítását, végül a logókészítést a vektorizálástól a védjegyig veszik sorra. Az utolsó arról szól, mire használhatod a kész képet, és mikor kell jelölnöd, hogy AI készítette.`,
    faq: [
      { q: 'Magyarul vagy angolul írjam a képpromptot?', a: 'A legtöbb képgenerátor angolul pontosabb, főleg a stílus, a fény és a kamera leírásánál. A magyar is működik, de összetett kérésnél érdemes angolra fordítani. A Magyarul vagy angolul promptolj? útmutató részletesen összeveti a kettőt.' },
      { q: 'Hogyan lesz ugyanaz a szereplő minden képen?', a: 'Előbb egy karakterlapot kell készíteni a szereplőről több nézetből, és azt referenciaként használni minden további képhez, szóról szóra azonos leírással. Az egységes képsorozat útmutató lépésenként mutatja be.' },
      { q: 'Felhasználhatom üzleti célra az AI-jal készült képet?', a: 'Ez a képgenerátor felhasználási feltételein és a felhasználás módján múlik, és egyes platformok jelölést is előírnak. Az AI-képek a marketingben útmutató összefoglalja a szabályokat. Ez nem jogi tanácsadás.' },
    ],
    guides: ['kepgeneralo-prompt-felepitese', 'ingyenes-ai-kepgeneralas', 'profi-kepgeneralas-munkafolyamat', 'fotorealisztikus-marketingkepek-ai-val', 'egyseges-kepsorozat-ai-val', 'ai-influencer-letrehozasa', 'gta-stilusu-kepek-ai-val', 'sajat-foto-atalakitasa-ai-val', 'fotok-feljavitasa-ai-jal', 'logo-keszitese-ai-jal', 'ai-kepek-a-marketingben-jogok-jeloles'],
  },
  {
    slug: 'munka-es-tanulas',
    title: 'Munka és tanulás',
    short: 'Dokumentumok, táblázatok, önéletrajz és tanulás: az AI a mindennapi munkában.',
    guides: ['hosszu-dokumentum-feldolgozasa', 'ai-a-tanulasban', 'szakdolgozat-ai-jal-szabalyosan', 'hosszu-tananyag-megtanulasa-ai-jal', 'excel-keplet-kerese-ai-tol', 'tablazat-elemzese-ai-val', 'prezentacio-ai-val', 'e-mailek-ai-val', 'ai-a-kisvallalkozasban', 'claude-in-chrome-bovitmeny', 'dashboard-epitese-ai-val', 'havi-riport-ai-val', 'projekttervezes-ai-val', 'edzestervezes-ai-val', 'oneletrajz-irasa-ai-val', 'beszelgetes-hangon-az-ai-val', 'diktalas-chatgpt-ben', 'allasinterju-felkeszules-ai-val', 'nyelvtanulas-ai-val', 'sajat-promptkonyvtar-epitese', 'megbeszelesek-ai-val'],
  },
  {
    slug: 'epits-ai-jal',
    title: 'Építs AI-jal',
    short: 'Nagyobb projektek Claude-dal: weboldal, keresőbarát felépítés, saját mesekönyv.',
    guides: ['weblap-epitese-claude-dal', 'wordpress-sablon-keszitese-ai-val', 'geo-ai-indexeles-webfejlesztoknek', 'mesekonyv-irasa-claude-dal'],
  },
  {
    slug: 'lokalis-ai',
    title: 'Lokális AI',
    short: 'AI a saját gépeden, internet nélkül: gépigény, telepítés, modellek, képek, kód, videó és hangleirat.',
    page: true,
    seoTitle: 'Lokális AI: AI-modellek futtatása a saját gépen',
    description: 'Hogyan futtass AI-t a saját gépeden? Kilenc magyar útmutató: gépigény, LM Studio, Ollama, modellek, képgenerálás, programozás, videó és hangleirat.',
    intro: `A ChatGPT, a Claude és a Gemini a fejlesztő cég szerverein fut, és amit beírsz, az elmegy hozzájuk. A lokális AI ennek a fordítottja: letöltesz egy nyílt modellt, és a saját gépeden futtatod, internet nélkül is. Ez érzékeny iratoknál, tömeges feladatoknál és korlátlan képgenerálásnál nagy előny, cserébe erősebb gép kell hozzá, és a minőség nem éri el a legjobb felhős modellekét.

Ez az útvonal kilenc útmutatóból áll. Az első kettő segít eldönteni, megéri-e neked, és mi fut el a gépeden. Utána jön a telepítés kezdőknek (LM Studio) és haladóknak (Ollama), a modellcsaládok rangsor nélküli bemutatása, végül a képgenerálás, a programozás, a videókészítés és a hangfelvételek leírása, mindegyik lépésről lépésre.`,
    faq: [
      { q: 'Mi az a lokális AI?', a: 'Olyan AI-modell, amely a saját számítógépeden fut, nem egy cég szerverén. Letöltesz egy nyílt modellt, és egy ingyenes programmal (például LM Studióval vagy Ollamával) futtatod. Amit beírsz, az a gépeden marad.' },
      { q: 'Milyen gép kell hozzá?', a: 'A legtöbb a memórián múlik: a modellnek bele kell férnie a videokártya memóriájába (VRAM), Apple chipes Macen a közös memóriába. 8 GB-tal kisebb modellek futnak, 16-24 GB-tal már komolyan használható modellek is. A gépigényről szóló útmutató memóriánként mutat példákat.' },
      { q: 'Olyan jó, mint a ChatGPT?', a: 'Nem egészen. Egy otthoni gépen futó modell a legjobb felhős modelleknél jellemzően gyengébb, főleg összetett feladatokban és magyarul. Egyszerűbb és ismétlődő feladatokra viszont sokszor elég, és az adat közben nem hagyja el a gépet.' },
    ],
    guides: ['lokalis-ai-mire-jo', 'lokalis-ai-gepigeny', 'lm-studio-telepitese', 'ollama-telepitese', 'lokalis-modellek-attekintese', 'kepgeneralas-sajat-gepen', 'programozas-lokalis-ai-val', 'video-generalas-sajat-gepen', 'hangleirat-sajat-gepen'],
  },
  {
    slug: 'szakmak-halado',
    title: 'Szakmák haladó szinten',
    short: 'Profi munkafolyamatok kódoláshoz, marketinghez, PPC-hez, értékesítéshez, SaaS-hez, logisztikához és fotósoknak.',
    guides: ['halado-kodolas-ai-val', 'marketingkampany-ai-val-profiknak', 'online-ertekesites-ai-val-halado', 'logisztika-ai-val', 'fotosoknak-ai-munkafolyamat', 'saas-termek-ai-val', 'ppc-kampany-ai-val', 'customer-journey-ai-val', 'marketingcsapat-ai-agentekbol', 'hirkereses-ujsagiroknak-ai-val'],
  },
  {
    slug: 'csalad-es-mindennapok',
    title: 'Család és mindennapok',
    short: 'Az AI otthon: gyerekekkel, vásárláskor és a közös alkotásban.',
    guides: ['ai-a-csaladban-gyerekekkel', 'ai-a-haztartasban', 'utazas-tervezese-ai-val', 'szemelyes-szovegek-ai-val', 'unnepi-vasarlas-ai-val', 'hivatalos-ugyintezes-ai-val', 'rendezvenyszervezes-ai-val'],
    also: ['mesekonyv-irasa-claude-dal'],
  },
];
