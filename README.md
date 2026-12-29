# AKAI APC Key 25 (MIDI Keys) — odovzdávací systém s AI hodnotením

Statická webová aplikácia (`index.html`) + Vercel serverless funkcie v `api/`, ktoré bezpečne volajú
Anthropic API, ukladajú hodnotenie do databázy a poskytujú učiteľovi tabuľku známok. API kľúč sa nikdy
neposiela do prehliadača — žije len na serveri ako premenná prostredia. Rovnaká architektúra ako
OBS Lab a Insta360 Lab (kód triedy, osobný PIN, tímy aj samostatná práca, Google Drive odkaz, ručné
známky, CSV export, ústne preskúšanie).

## Štruktúra projektu

```
.
├── index.html                # celá aplikácia (frontend, 10 cvičení, tutoriály)
├── MIDI_Keys_Ucebnica.pdf    # učebnica (35 strán), cvičenia odkazujú na konkrétne strany
├── img/                      # 32 ilustrácií z učebnice (mkNN-K.png / .jpg)
├── api/
│   ├── evaluate.js           # overí PIN a odovzdanie, SÁM zloží prompt, zavolá Anthropic API, uloží výsledok
│   ├── config.js             # verejne: zoznam žiakov triedy podľa KÓDU TRIEDY
│   ├── teacher.js            # chránené heslom: tabuľka, triedy, PIN-y, ústne preskúšanie, ručné známky
│   ├── _prompt.js            # systémový prompt + bezpečnostné pravidlá — len na serveri
│   ├── _exercises.js         # zadania, kritériá a referenčné údaje cvičení — len na serveri
│   ├── _pin.js               # osobný PIN žiaka (hash so soľou, zámok po 5 chybách na 5 minút)
│   ├── _similar.js           # porovnávanie obrázkov a komentárov v triede (🔁, len upozornenie)
│   ├── _oral.js              # tri otázky na ústne preskúšanie z vlastnej práce žiaka
│   ├── _guard.js             # detekcia pokusov o manipuláciu, limity, anonymný hash IP
│   └── _db.js                # pomocná vrstva nad Upstash Redis (PROJECT = "midikeys")
├── test/                     # automatické testy (npm test)
├── package.json, package-lock.json
├── .gitignore
└── README.md
```

## Cvičenia a kritériá

Kritériá sa líšia podľa cvičenia (každé má spolu 100 b.). Sú v poli `criteria` v `index.html` aj v
`api/_exercises.js` — pri úprave zadania ich zmeň na **oboch** miestach.

| Cv. | Téma | Režim | Kritériá (body) | Str. v PDF |
|---|---|---|---|---|
| 1 | Prvé zapojenie a MIDI komunikácia | samostatne | USB 25, MIDI Settings 25, Ableton vs FL Studio 25, test 25 | 3 |
| 2 | Hra na klávesoch — stupnica C dur | samostatne | tóny 35, smer 25, tempo 25, bez chýb 15 | 7 |
| 3 | Akordy na klávesnici | samostatne | tóny 40, súzvuk 30, držanie 20, bez chýb 10 | 10 |
| 4 | Pady ako bicie nástroje (Drum Mode / FPC) | samostatne | kick 30, snare 30, hi-hat 20, tempo 20 | 13 |
| 5 | Clip Launch — pady ako spúšťače klipov | tím / solo | priradenie 35, poradie 35, oneskorenie 15, tímová spolupráca 15 | 19 |
| 6 | Ovládače — hlasitosť, panoráma a MIDI CC | samostatne | hlasitosť 35, panoráma 25, plynulosť 25, otestované 15 | 16 |
| 7 | Vlastné MIDI mapovanie vo FL Studiu | samostatne | priradenia 40, bez kolízií 30, funkčnosť 30 | 22 |
| 8 | Efekty a automatizácie | samostatne | efekt 30, plynulosť 30, automatizácia 20, bez skreslenia 20 | 16 |
| 9 | Kompletný projekt — celá skladba | tím / solo | 7 kritérií (bicie, basa/melódia, akordy, efekty, Clip Launch, automatizácia, export) | 25 |
| 10 | Riešenie problémov | samostatne | MIDI 25, mapovanie 25, buffer 25, vlastný príklad 25 | 28 |

Slovník je na str. 34, zdroje na str. 35, odovzdávací protokol na str. 2. Ak PDF premenuješ, uprav
konštantu `BOOK` v `index.html`; ak zmeníš strany, uprav `page:` pri cvičeniach a `BOOK_PAGES`.

Známka: 86–100 = 1, 70–85 = 2, 56–69 = 3, 40–55 = 4, 0–39 = 5 (funkcia `gradeFor` v `api/evaluate.js`).

**Bez použiteľného obrázka** (iba video, audio alebo MIDI súbory) AI nevidí výsledok práce, preto
každé kritérium môže mať najviac 65 % svojho maxima (konštanta `NO_IMAGE_CAP`).

## Bezpečnosť

Server rozhoduje o všetkom dôležitom, prehliadač posiela len údaje žiaka (`meta` + obrázky).

- **Prompt, model (`claude-haiku-4-5-20251001`) a limity určuje server.** Požiadavka so `system`,
  `messages`, `model` alebo `max_tokens` sa odmietne. Kritériá nevie žiak zmeniť (berú sa zo servera).
- **Osobný PIN** (4 číslice): zadáva ho pri každom odovzdaní, v databáze je len hash so soľou.
  5 nesprávnych pokusov = zámok na 5 minút. Pri tíme zadáva PIN ten, kto odovzdáva.
- **Komentár žiaka je nedôveryhodný údaj**: pokus o ovplyvnenie AI (🚩) obmedzí výsledok a označí odovzdanie.
- **Kontrola kopírovania (🔁)** a **ústne preskúšanie (🗣)**: len pomôcky pre učiteľa, známku sama nemenia.
- **Limity:** 6 odovzdaní na žiaka a cvičenie za 5 minút; 300 požiadaviek na IP za 5 minút.

Podrobnosti zmien oproti predošlej verzii sú v `README-ZMENY.md`.

## Nasadenie

1. **GitHub:** nový repozitár; nahraj všetko z tohto balíka (vrátane priečinkov `api/`, `img/`, `test/`
   a súborov `package.json`, `package-lock.json`, `.gitignore`) **naraz v jednom commite**.
2. **Vercel:** Add New → Project → vyber repozitár, Framework Preset **Other**.
3. **Environment Variables** (Production, Preview aj Development), potom Redeploy:
   - `ANTHROPIC_API_KEY` (nový kľúč, pozri README-ZMENY), `TEACHER_PASSWORD`,
   - `PIN_SALT` (dlhý náhodný text; rovnaký ako v ostatných projektoch so spoločnou databázou, neskôr ho nemeň),
   - premenné databázy (`KV_REST_API_URL` + `KV_REST_API_TOKEN` alebo `UPSTASH_REDIS_REST_URL` +
     `UPSTASH_REDIS_REST_TOKEN`; Vercel → Storage → Upstash Redis → Connect Project). Ak databázu už máš
     z iného projektu (Insta360, OBS), pripoj tú istú — triedy aj PIN-y sa zdieľajú.
4. **Prvé spustenie:** Učiteľský prehľad → heslo → (trieda už môže existovať) → **PIN-y žiakov** →
   *Vytvoriť chýbajúce PIN-y* → *Vytlačiť lístky* → daj žiakom kód triedy.
5. Odporúčanie: v Anthropic Console dedikovaný Workspace, mesačný limit a upozornenia na 50 % a 80 %.
6. Testy na vlastnom počítači: `npm install` a `npm test`.

## Ako to funguje

- **Povinné pri odovzdaní:** meno zo zoznamu, osobný PIN, aspoň jeden súbor (screenshot alebo nahrávka),
  komentár (min. 15 znakov) a odkaz na Google Drive. **Selfcheck** je len tvrdenie žiaka — AI ho nepočíta ako dôkaz.
- **Hodnotenie ukladá server.** Body kritérií a známku prepočíta server (kritériá sa orežú na maximum,
  `total` je súčet, známka podľa tabuľky).
- **Opakované odovzdanie:** uchová sa posledných 10 pokusov, do tabuľky ide najlepší.
- **Ak AI zlyhá,** odovzdanie sa zaznamená ako „čaká na ručné hodnotenie“ a známku zadáš ručne.
- **Obrázky** sa v prehliadači zmenšia (dlhšia strana max. 1400 px, JPEG), AI dostane najviac 4.
- **Model:** predvolene `claude-haiku-4-5-20251001`; zmena cez premennú prostredia `EVAL_MODEL` + Redeploy.
- **Metodická príručka pre učiteľa** zatiaľ pre MIDI Keys nie je súčasťou aplikácie (v OBS Lab je v `api/_handbook.js`).
