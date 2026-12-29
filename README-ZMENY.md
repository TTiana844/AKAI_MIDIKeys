# MIDI Keys: nová verzia 3 (databáza, osobný PIN, server rozhoduje)

Predošlá verzia (`midikeys_vercel_project_FINAL`) posielala z prehliadača celý prompt, model aj `max_tokens` a výsledky
boli len v prehliadači (`.json`). Žiak ich mohol cez konzolu zmeniť. Táto verzia je postavená na architektúre OBS Lab / Insta360 Lab.

## Čo je nové
- **Server skladá prompt**, model a limity sú pevné; kritériá po cvičeniach sú na serveri (`api/_exercises.js`).
- **Trieda, kód triedy, osobný PIN**, výber odovzdávajúceho pri tíme, ukladanie výsledkov do databázy (Upstash), učiteľský prehľad s tabuľkou, CSV, ručnými známkami.
- **Kontrola kopírovania (🔁), upozornenie na pokus o manipuláciu (🚩), ústne preskúšanie (🗣).**
- **Povinný odkaz na Google Drive** (rovnako ako v OBS a Insta360), lebo AI nevie analyzovať video, audio ani MIDI súbory. Ak ho pre MIDI Keys nechceš, dá sa vypnúť (napíš a upravím).
- **Ilustrácie z učebnice sú súbory v `img/`** (nie vložené do `index.html`): `index.html` má 119 KB namiesto 2,4 MB.
- **Hranice známok** 86 / 70 / 56 / 40 (rovnaké ako v OBS Lab).

## Čo sa nezmenilo
Cvičenia, ich názvy, kritériá a zaškrtávacie zoznamy ostali z predošlej verzie (pozri README). Terminológia: 8 otočných ovládačov, Clip Launch.

## Čo sa zmenilo v pravidlách
- Bez použiteľného obrázka kritériá najviac 65 % maxima.
- Cvičenie 5 a 9 sú tímové aj samostatné (2–4 členovia), roly a rozdelenie úloh sú v `plan` v `index.html`.

## Poznámky
- V tomto balíku **nie je** priečinok `.git` ani súbor `AKAI_MIDI_KEYSapic.docx`. Súbor `.git` do nového repozitára nepatrí.
- Staré odovzdania z verzie 1 (v prehliadačoch, `.json`) sa do databázy neprenášajú.
