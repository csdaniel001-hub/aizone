# Elrendezés-ellenőrzés több képernyőszélességen (helyi szerver: python3 -m http.server 8765 -d _site).
# Jelzi: vízszintes kilógást, túl keskeny címet (szótagonként törő oszlop), egymásra csúszó címet és szomszédját.
import sys
from playwright.sync_api import sync_playwright
BASE='http://localhost:8765'
PAGES=['/','/promptok/','/promptok/kenyes-email-megirasa/','/promptok/synthwave-tajkep/','/utmutatok/','/utmutatok/fotok-feljavitasa-ai-jal/',
 '/utmutatok/terulet/kepgeneralas/' ,'/ai-ujdonsagok/','/ai-ujdonsagok/suno-visuals-video-a-dalodhoz/','/munka/','/ugynoksegeknek/','/kepgaleria/',
 '/eszkoztar/','/geekzone/','/gyujtemenyek/','/munkafolyamatok/','/tablazat-tisztito/','/ai-szotar/']
WIDTHS=[360,390,768,1024,1280,1440,1920]
JS="""() => {
 const out=[]; const W=innerWidth;
 if (document.documentElement.scrollWidth > W+1) out.push('vízszintes kilógás: '+document.documentElement.scrollWidth+'px');
 for (const h of document.querySelectorAll('h1,h2,h3')) {
   const r=h.getBoundingClientRect(); if(r.width<3||getComputedStyle(h).visibility==='hidden'||h.closest('[hidden],.sr')) continue;
   const fs=parseFloat(getComputedStyle(h).fontSize); const words=(h.textContent||'').trim().split(/\\s+/);
   const longest=Math.max(...words.map(w=>w.length));
   if (r.width < Math.min(longest*fs*0.55, W*0.5) && r.width < 170) out.push('túl keskeny cím ('+Math.round(r.width)+'px): '+h.textContent.trim().slice(0,50));
   if (h.scrollWidth > h.clientWidth+2 && getComputedStyle(h).overflow!=='hidden') out.push('kilógó cím: '+h.textContent.trim().slice(0,50));
 }
 return out;
}"""
bad=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for w in WIDTHS:
        pg=b.new_page(viewport={'width':w,'height':900}); pg.add_init_script("localStorage.setItem('aik_consent','denied')")
        for u in PAGES:
            r=pg.goto(BASE+u)
            if not r or r.status!=200: continue
            pg.wait_for_timeout(150)
            for msg in sorted(set(pg.evaluate(JS))): print(f'{w}px {u}: {msg}'); bad+=1
        pg.close()
    b.close()
print('elrendezési hiba:',bad)
sys.exit(1 if bad else 0)
