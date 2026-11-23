---
seo_title: "Mi a finomhangolás? Mikor kell, és mikor elég a prompt"
summary: "A finomhangolás egy kész modell továbbtanítása saját példákon. Mikor éri meg, és miért elég a legtöbb hétköznapi feladathoz egy jó prompt."
updated: "2026-11-23"
---
## Egyszerűen

Finomhangolásnál egy már betanított modellt további, saját példákon tanítanak tovább, hogy egy szűkebb feladatot vagy stílust jobban tudjon. Például egy cég több ezer korábbi ügyfélszolgálati válaszán hangol egy modellt, hogy az a cég hangján és szabályai szerint válaszoljon.

## Mikor éri meg?

- nagyon sok (százas, ezres nagyságrendű) jó példád van,
- ugyanazt a szűk feladatot kell rengetegszer, egységesen elvégezni,
- a prompt és a mintapéldák már nem elég pontosak.

Ez jellemzően fejlesztői munka, a modell gazdájának fejlesztői felületén vagy saját gépen futó modelleken.

## Mikor elég a prompt?

A hétköznapi és kisvállalkozói feladatok túlnyomó többségéhez. Egy jól megírt állandó utasítás ([system prompt](/ai-szotar/system-prompt/)), két-három minta ([few-shot prompting](/ai-szotar/few-shot-prompting/)) és a háttéranyagok feltöltése egy projektbe ugyanazt a hatást éri el, sokkal olcsóbban.

## Példa

Ha azt szeretnéd, hogy a chatbot a webshopod stílusában írjon termékleírást, nem kell finomhangolás. Elég egy projekt, amelybe feltöltesz tíz jó termékleírást és egy rövid stílusútmutatót.

## Kapcsolódó

- [Saját promptkönyvtár építése](/utmutatok/sajat-promptkonyvtar-epitese/)
- [Helyi AI: modellek a saját gépeden](/utmutatok/lokalis-modellek-attekintese/)
