// A Geekzone rovat csoportjai: a promptkönyvtár meglévő elemeiből válogat, a sorrend itt szerkeszthető.
export default [
  { id: 'gaming', title: 'Gaming', text: 'Játékajánló, build, frissítések és közösség. A számokat mindig te adod, mert a játékok gyorsabban változnak, mint az AI tudása.',
    prompts: ['jatekajanlo-az-izlesed-alapjan', 'felhalmozott-jatekok-sorrendje', 'patch-jegyzek-ertelmezese', 'karakterbuild-tervezese', 'elakadtam-a-jatekban-spoiler-nelkul', 'klan-toborzo-hirdetes', 'gamer-pc-osszeallitasa-keretbol', 'stream-es-videocim-jatekos-tartalomhoz'] },
  { id: 'asztal', title: 'Asztali játék és szerepjáték', text: 'Mesélőknek és játékesteket szervezőknek: kaland egy estére, szereplők, világ, és szabálymagyarázat öt percben.',
    prompts: ['szerepjatek-kaland-egy-estere', 'npc-k-egy-helyszinre', 'karakter-hattertortenete', 'tarsasjatek-szabaly-ot-percben', 'vilagepites-szabalyokkal-es-kovetkezmenyekkel', 'sajat-jatekotlet-egyoldalas-terve'] },
  { id: 'anime', title: 'Anime és rajongói élet', text: 'Mit nézz legközelebb, hogyan készülj el a jelmezzel, és hogyan ne maradj le semmiről a rendezvényen.',
    prompts: ['anime-ajanlo-harom-kedvencbol', 'cosplay-terv-koltsegkeretbol', 'rendezveny-nap-megtervezese', 'gyujtemeny-nyilvantartasa', 'japan-kifejezesek-anime-mellett'] },
  { id: 'kepek', title: 'Képstílusok saját karakterrel', text: 'Retró anime, cyberpunk, sötét fantasy, synthwave. Minden képprompt saját, kitalált szereplőre készült.',
    prompts: ['retro-anime-jelenet', 'cyberpunk-karakterportre', 'sotet-fantasy-karakter', 'synthwave-tajkep', 'cyberpunk-varoskep-alakkal', 'karakterlap-tobb-nezetbol', 'rajzfilmes-avatar', 'karakter-illusztracio'] },
];
