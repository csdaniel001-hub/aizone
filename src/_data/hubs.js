// Kiemelt rovatok a bal sáv tetején és a főoldalon: a visszatérő feladatokhoz gyűjtik egy helyre az eszközöket és a tartalmat.
export default [
  {
    slug: 'munka', title: 'Munka', icon: 'briefcase',
    h1: 'Munka', h1dim: 'kevesebb ismétlődő feladattal',
    lead: 'Eszközök és kész promptok a hétköznapi irodai munkához: levelek, táblázatok, összefoglalók, prezentációk. Ami eddig fél órát vett el, annak itt pár perc a vége.',
    teaser: 'Körlevél Excelből, rendbe tett táblázat, határidő munkanapokban, két változat összevetése.',
    kits: ['korlevel', 'tablazat-tisztito', 'munkanap-kalkulator', 'szoveg-osszehasonlito', 'magyarosito', 'szoveg-tisztito'],
    cats: ['irodai-munka', 'excel', 'prezentaciok', 'vezetes'],
    workflows: ['excel-riport', 'prezentacio-a-nullarol', 'sales-ajanlat'],
    guides: ['hosszu-dokumentum-feldolgozasa', 'excel-keplet-kerese-ai-tol', 'mit-ne-irj-be-az-ai-ba'],
    collections: ['irodai-dolgozoknak', 'vezetoknek', 'vallalkozoknak'],
  },
  {
    slug: 'tanulas', title: 'Tanulás', icon: 'cap',
    h1: 'Tanulás', h1dim: 'okosabban, nem többet',
    lead: 'Eszközök és kész promptok diákoknak és felnőtt tanulóknak: jegyzetből tanulókártya, érthető magyarázat, vizsgafelkészülés lépésről lépésre. Az AI itt nem helyetted tanul, hanem gyorsabban eljuttat oda, hogy tudd.',
    teaser: 'Jegyzetből azonnal tanulókártya és kvíz, napokra bontott vizsgaterv, fókuszidőzítő.',
    kits: ['tanulokartyak', 'vizsgaterv', 'fokusz-idozito'],
    cats: ['tanulas'],
    workflows: ['vizsgafelkeszules'],
    guides: ['ai-a-tanulasban', 'hosszu-dokumentum-feldolgozasa', 'ai-valasz-ellenorzese'],
    collections: ['diakoknak', 'tanaroknak'],
  },
];
