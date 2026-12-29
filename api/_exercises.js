// api/_exercises.js (MIDI Keys) — zadania, kritériá a referenčné údaje cvičení. Žijú LEN na serveri.
// Kritériá sa pre každé cvičenie líšia; súčet je vždy 100 b. Pri zmene uprav tento súbor AJ pole EX v index.html (musia sedieť).
export const EXERCISES = {
 "1": {
  "id": 1,
  "title": "Prvé zapojenie a MIDI komunikácia",
  "goal": "Zapoj APC Key 25 do počítača, nastav ho vo FL Studiu ako generický MIDI ovládač a over si obojsmernú MIDI komunikáciu na klávesoch aj padoch.",
  "team": false,
  "criteria": [
   {
    "n": "Zapojenie cez USB",
    "k": "u",
    "m": 25
   },
   {
    "n": "Rozpoznanie v MIDI Settings",
    "k": "r",
    "m": 25
   },
   {
    "n": "Ableton vs FL Studio rozdiel",
    "k": "a",
    "m": 25
   },
   {
    "n": "Test klávesy/padu",
    "k": "t",
    "m": 25
   }
  ],
  "checklist": [
   "APC Key 25 zapojený cez USB kábel",
   "V MIDI Settings zaškrtnuté Enable pre Input aj Output",
   "Vysvetlený rozdiel medzi správaním v Ableton Live a vo FL Studiu",
   "Otestovaná klávesa — v FL Studiu sa zaznamená nota",
   "Otestovaný pad — zaznamená sa MIDI signál aj bez priradeného zvuku"
  ],
  "ref": "AKAI APC Key 25 je hybridný MIDI ovládač — kombinuje 25 klávesov (klaviatúru), mriežku 40 padov (5×8) a 8 otočných ovládačov. Sám osebe nevydáva zvuk — slúži ako diaľkové ovládanie pre hudobný program (DAW). Zariadenie bolo navrhnuté primárne pre Ableton Live (natívna integrácia); FL Studio nemá vstavaný ovládací skript, preto tam funguje ako univerzálny MIDI ovládač — klávesy a pady posielajú noty, ovládače posielajú MIDI CC. Postup podľa učebnice: (1) Zapoj APC Key 25 do počítača pomocou USB kábla. (2) Spusti FL Studio a otvor MIDI nastavenia (F10 alebo Options → MIDI Settings). (3) V zozname zariadení nájdi APC Key 25 a zaškrtni Enable pre Input aj Output. (4) Keďže FL Studio nemá vstavaný ovládací skript, netreba nič prepínať priamo na zariadení. (5) Otestuj funkčnosť: stlač klávesu aj pad a over MIDI aktivitu vo FL Studiu."
 },
 "2": {
  "id": 2,
  "title": "Hra na klávesoch — stupnica C dur",
  "goal": "Zahraj stupnicu C dur plynulo smerom hore aj dole, využívajúc obe dostupné oktávy klaviatúry.",
  "team": false,
  "criteria": [
   {
    "n": "Správne tóny",
    "k": "n",
    "m": 35
   },
   {
    "n": "Správny smer (hore aj dole)",
    "k": "s",
    "m": 25
   },
   {
    "n": "Rovnomerné tempo",
    "k": "te",
    "m": 25
   },
   {
    "n": "Bez chybných tónov",
    "k": "e",
    "m": 15
   }
  ],
  "checklist": [
   "Zahraná stupnica C dur smerom hore",
   "Zahraná stupnica C dur smerom dole",
   "Použité obe oktávy klaviatúry",
   "Tempo rovnomerné, bez zrýchľovania",
   "Nahrávka MIDI klipu priložená k odovzdaniu"
  ],
  "ref": "APC Key 25 má 25 mini klávesov, čo zodpovedá dvom oktávam plus jeden tón navyše. Klávesy fungujú ako bežná klaviatúra — každá stláča konkrétny tón, ktorého výšku určuje poloha na klaviatúre. Vďaka dvom oktávam môžeš zahrať stupnicu C dur dvakrát za sebou v rôznych výškach, čo je dobrý základ na precvičenie plynulosti a orientácie. Postup podľa učebnice: (1) Vo FL Studiu zvoľ nástroj, ktorý dobre počuješ (napr. FL Keys). (2) Nájdi na klaviatúre tón C (biela klávesa naľavo od skupiny dvoch čiernych kláves). (3) Zahraj postupne C-D-E-F-G-A-H-C smerom hore, v rovnomernom tempe. (4) Zopakuj rovnakú postupnosť smerom dole. (5) Nahraj výsledok ako MIDI klip a skontroluj v Piano Rolle správnosť tónov."
 },
 "3": {
  "id": 3,
  "title": "Akordy na klávesnici",
  "goal": "Zahraj akordy C dur, F dur a G dur ako súzvuk (nie postupne) a nahraj plynulú postupnosť C–F–G–C.",
  "team": false,
  "criteria": [
   {
    "n": "Správne tóny",
    "k": "n",
    "m": 40
   },
   {
    "n": "Súčasný súzvuk (nie arpeggio)",
    "k": "s",
    "m": 30
   },
   {
    "n": "Rovnomerné držanie",
    "k": "h",
    "m": 20
   },
   {
    "n": "Bez chybných tónov",
    "k": "e",
    "m": 10
   }
  ],
  "checklist": [
   "Zahraný akord C dur (C-E-G)",
   "Zahraný akord F dur (F-A-C)",
   "Zahraný akord G dur (G-H-D)",
   "Akordy znejú súčasne, nie postupne",
   "Nahratá postupnosť C–F–G–C, každý akord rovnako dlho"
  ],
  "ref": "Akord je súzvuk viacerých tónov hraných naraz. Základný durový akord vzniká z 1., 3. a 5. tónu stupnice (napr. C dur = C-E-G). Na klaviatúre APC Key 25 zahráš akord súčasným stlačením troch kláves. Postupnosť C-F-G-C (I-IV-V-I kadencia) patrí medzi najpoužívanejšie akordové postupnosti v populárnej hudbe. Postup podľa učebnice: (1) Nájdi na klaviatúre tóny akordu C dur (C-E-G) a stlač ich súčasne. (2) Zopakuj pre F dur (F-A-C). (3) Zopakuj pre G dur (G-H-D). (4) Nahraj postupnosť C–F–G–C, každý akord drž rovnako dlho (napr. 1 takt). (5) Skontroluj v Piano Rolle, že noty jedného akordu majú rovnaký začiatočný čas."
 },
 "4": {
  "id": 4,
  "title": "Pady ako bicie nástroje (Drum Mode / FPC)",
  "goal": "Naprogramuj stabilný rytmus 4/4 pomocou FPC a padov: kick na 1 a 3, snare na 2 a 4, hi-hat rovnomerne na každú dobu.",
  "team": false,
  "criteria": [
   {
    "n": "Kick presne",
    "k": "k",
    "m": 30
   },
   {
    "n": "Snare presne",
    "k": "s",
    "m": 30
   },
   {
    "n": "Hi-hat rovnomerne",
    "k": "h",
    "m": 20
   },
   {
    "n": "Stabilné tempo",
    "k": "te",
    "m": 20
   }
  ],
  "checklist": [
   "Kick nahratý na dobu 1 a 3",
   "Snare nahratý na dobu 2 a 4",
   "Hi-hat hraný rovnomerne na každú dobu",
   "Zapnutá kvantizácia (Snap to grid)",
   "Exportovaná/uložená slučka dlhá aspoň 8 taktov"
  ],
  "ref": "Okrem klaviatúry má APC Key 25 mriežku 40 padov (5 radov po 8). V spojení s FPC — vstavaným virtuálnym bubeníkom vo FL Studiu — sa jednotlivé pady stanú spúšťačmi zvukov bicej súpravy (kick, snare, hi-hat...). Vo 4/4 takte je typicky kick na dobe 1 a 3, snare na dobe 2 a 4. Postup podľa učebnice: (1) Vlož FPC do prázdneho kanálu v Channel Racku. (2) Over, že pady posielajú správne MIDI noty zodpovedajúce zvukom FPC. (3) Nahraj kick na dobu 1 a 3, snare na dobu 2 a 4. (4) Doplň hi-hat rovnomerne na každú dobu. (5) Zapni kvantizáciu a exportuj slučku dlhú aspoň 8 taktov."
 },
 "5": {
  "id": 5,
  "title": "Clip Launch — pady ako spúšťače klipov",
  "goal": "Vytvor aspoň 4 klipy a naživo ich spusti v zmysluplnom poradí pomocou mriežky padov a tlačidiel Scene Launch.",
  "team": true,
  "goalTeam": "Vytvorte aspoň 4 klipy a naživo ich spustite v zmysluplnom poradí pomocou mriežky padov a tlačidiel Scene Launch.",
  "defMode": "team",
  "roles": [
   "Performer padov",
   "Producent / Playlist",
   "Režisér / Časomiera",
   "Dokumentátor"
  ],
  "plan": [
   {
    "r": "Performer padov",
    "t": "spúšťa klipy a scény na APC Key 25 v dohodnutom poradí"
   },
   {
    "r": "Producent / Playlist",
    "t": "vytvorí klipy v Playlist/Session a priradí ich na pady"
   },
   {
    "r": "Režisér / Časomiera",
    "t": "určuje poradie klipov a stráži časovanie prechodov"
   },
   {
    "r": "Dokumentátor",
    "t": "nahrá video a urobí screenshoty ako dôkaz priebehu"
   }
  ],
  "teamKey": "tm",
  "criteria": [
   {
    "n": "Klipy priradené na pady",
    "k": "p",
    "m": 35
   },
   {
    "n": "Spustenie v dohodnutom poradí",
    "k": "o",
    "m": 35
   },
   {
    "n": "Bez oneskorenia",
    "k": "d",
    "m": 15
   },
   {
    "n": "Tímová spolupráca",
    "k": "tm",
    "m": 15
   }
  ],
  "checklist": [
   "Vytvorené aspoň 4 klipy v Playlist/Session",
   "Klipy priradené na pady APC Key 25 v Clip Launch móde",
   "Klipy zoskupené do scény (Scene Launch spúšťa viac klipov naraz)",
   "Klipy spustené naživo v naplánovanom poradí",
   "Priložené video alebo screenshot ako dôkaz priebehu"
  ],
  "ref": "V Clip Launch (Performance) móde zodpovedá každý riadok mriežky padov jednej stope (napr. bicie, basa, melódia) a každý stĺpec jednej scéne. Bočné tlačidlá Scene Launch spustia naraz všetky klipy v danom riadku/stĺpci scény. Postup podľa učebnice: (1) Vytvorte aspoň 4 klipy v Playlist/Session (napr. bicie, basa, melódia, efekt). (2) Priraďte klipy na pady APC Key 25 v Clip Launch móde. (3) Zoskupte klipy do scény tak, aby jedno tlačidlo Scene Launch spustilo viacero klipov naraz. (4) Naživo spustite klipy v naplánovanom poradí. (5) Nahrajte video alebo screenshot ako dôkaz priebehu."
 },
 "6": {
  "id": 6,
  "title": "Ovládače — hlasitosť, panoráma a MIDI CC",
  "goal": "Priraď aspoň dva ovládače na hlasitosť rôznych kanálov a jeden ovládač na panorámu, a over funkčnosť.",
  "team": false,
  "criteria": [
   {
    "n": "Ovládače hlasitosti",
    "k": "v",
    "m": 35
   },
   {
    "n": "Ovládač panorámy",
    "k": "p",
    "m": 25
   },
   {
    "n": "Plynulosť bez skokov",
    "k": "pl",
    "m": 25
   },
   {
    "n": "Mapovanie otestované",
    "k": "o",
    "m": 15
   }
  ],
  "checklist": [
   "Aspoň 2 ovládače priradené na hlasitosť rôznych kanálov",
   "Aspoň 1 ovládač priradený na panorámu (Pan)",
   "Priradenie urobené cez Link to controller + Auto detect",
   "Zmena hlasitosti/panorámy je plynulá, bez skokov",
   "Mapovanie reálne otestované a funkčné"
  ],
  "ref": "APC Key 25 má 8 otočných ovládačov, ktoré neposielajú noty, ale hodnoty MIDI CC (Control Change) — čísla 0-127 reprezentujúce polohu ovládača. Vo FL Studiu (chýba natívny skript) ovládače mapuješ ručne cez funkciu Link to controller — bez tohto kroku ovládač posiela MIDI CC, ale nič sa reálne nemení. Postup podľa učebnice: (1) Vo FL Studiu klikni pravým tlačidlom na fader hlasitosti kanálu, ktorý chceš ovládať. (2) Vyber Link to controller a zapni Auto detect. (3) Otoč príslušným ovládačom na APC Key 25 — FL Studio automaticky rozpozná spojenie. (4) Zopakuj pre druhý kanál a pre panorámu (Pan). (5) Otestuj plynulosť — hodnota sa musí meniť hladko, bez skokov."
 },
 "7": {
  "id": 7,
  "title": "Vlastné MIDI mapovanie vo FL Studiu",
  "goal": "Priraď minimálne 6 vlastných MIDI mapovaní (pady alebo ovládače) na rôzne parametre vo FL Studiu a over ich funkčnosť.",
  "team": false,
  "criteria": [
   {
    "n": "Min. 6 unikátnych priradení",
    "k": "c",
    "m": 40
   },
   {
    "n": "Žiadne kolízie priradení",
    "k": "k",
    "m": 30
   },
   {
    "n": "Funkčnosť otestovaná",
    "k": "fn",
    "m": 30
   }
  ],
  "checklist": [
   "Vybraných aspoň 6 padov/ovládačov na namapovanie",
   "Každé priradenie urobené cez Link to controller → Auto detect",
   "Overené, že žiadne dve priradenia nekolidujú",
   "Každé mapovanie otestované naživo",
   "Priradenia zaznamenané v komentári"
  ],
  "ref": "Keďže FL Studio nemá pre APC Key 25 vstavaný ovládací skript, každý pad, klávesu aj ovládač si v ňom namapuješ ručne pomocou funkcie Link to controller. Ide o najuniverzálnejší spôsob, ako využiť APC Key 25 naplno mimo Ableton Live. Postup podľa učebnice: (1) Vyber aspoň 6 padov alebo ovládačov na namapovanie. (2) Pre každý parameter použi Link to controller → Auto detect → stlač/otoč príslušný prvok. (3) Over, že žiadne dve priradenia nekolidujú. (4) Otestuj každé mapovanie naživo pred učiteľom alebo na videu."
 },
 "8": {
  "id": 8,
  "title": "Efekty a automatizácie",
  "goal": "Ovládaj efekt cez ovládač/CC a vytvor plynulú automatizáciu hlasitosti.",
  "team": false,
  "criteria": [
   {
    "n": "Priradenie efektu",
    "k": "e",
    "m": 30
   },
   {
    "n": "Plynulé ovládanie",
    "k": "o",
    "m": 30
   },
   {
    "n": "Automatizácia hlasitosti",
    "k": "a",
    "m": 20
   },
   {
    "n": "Bez skreslenia",
    "k": "s",
    "m": 20
   }
  ],
  "checklist": [
   "Filter alebo reverb priradený na ovládač/CC cez Link to controller",
   "Efekt sa mení plynulo, bez skokov",
   "Vytvorená automatizačná krivka hlasitosti",
   "Automatizácia bez náhlych skokov",
   "Zvuk skontrolovaný na peak metri — bez skreslenia"
  ],
  "ref": "Rovnaké otočné ovládače, ktoré používaš na hlasitosť a panorámu (kapitola 5), vieš cez Link to controller priradiť aj na efekty — napríklad Cutoff filtra alebo množstvo reverbu. Automatizácia je naprogramovaná zmena parametra v čase (napr. postupné zosilnenie). Peak meter ukazuje najvyššiu úroveň signálu — pomáha odhaliť skreslenie. Postup podľa učebnice: (1) Priraď filter alebo reverb na ovládač cez Link to controller (postup ako v kapitole 5). (2) Over, že sa efekt mení plynulo, bez skokov. (3) Vytvor automatizačnú krivku hlasitosti (Automation clip). (4) Skontroluj úroveň zvuku na peak metri — pri červenej zníž hlasitosť/gain."
 },
 "9": {
  "id": 9,
  "title": "Kompletný projekt — celá skladba",
  "goal": "Vytvor kompletnú skladbu využívajúcu klávesy, pady aj ovládače so štruktúrou spúšťanou cez Clip Launch a exportuj finálny mix.",
  "team": true,
  "goalTeam": "Vytvorte kompletnú skladbu využívajúcu klávesy, pady aj ovládače so štruktúrou spúšťanou cez Clip Launch a exportujte finálny mix.",
  "defMode": "team",
  "roles": [
   "Beat / Bicie",
   "Klávesy (basa, melódia, akordy)",
   "Ovládače a efekty",
   "Clip Launch / Export"
  ],
  "plan": [
   {
    "r": "Beat / Bicie",
    "t": "vytvorí základný beat na padoch cez FPC"
   },
   {
    "r": "Klávesy (basa, melódia, akordy)",
    "t": "zahrá basu, melódiu a akordy na klaviatúre"
   },
   {
    "r": "Ovládače a efekty",
    "t": "namapuje efekty na ovládače a vytvorí automatizáciu"
   },
   {
    "r": "Clip Launch / Export",
    "t": "zostaví štruktúru skladby cez Clip Launch a exportuje WAV/MP3"
   }
  ],
  "criteria": [
   {
    "n": "Bicie",
    "k": "b",
    "m": 15
   },
   {
    "n": "Basa/Melódia",
    "k": "me",
    "m": 15
   },
   {
    "n": "Akordy",
    "k": "ak",
    "m": 15
   },
   {
    "n": "Efekty",
    "k": "ef",
    "m": 15
   },
   {
    "n": "Clip Launch štruktúra",
    "k": "cl",
    "m": 20
   },
   {
    "n": "Automatizácia",
    "k": "au",
    "m": 10
   },
   {
    "n": "Export bez skreslenia",
    "k": "ex",
    "m": 10
   }
  ],
  "checklist": [
   "Vytvorený základný beat na padoch",
   "Pridaná basová linka a melódia na klávesoch",
   "Pridané akordy",
   "Efekty priradené na ovládače",
   "Aspoň jedna plynulá automatizácia",
   "Štruktúra skladby zostavená cez Clip Launch",
   "Exportovaná finálna skladba (WAV/MP3), peak meter skontrolovaný"
  ],
  "ref": "Posledným krokom pred samostatnou tvorbou je spojenie všetkých doteraz získaných zručností — kláves, padov aj ovládačov — do jedného uceleného projektu, presne tak, ako to robia producenti pri reálnej skladbe. Postup podľa učebnice: (1) Naplánujte v tíme rozdelenie úloh. (2) Vytvorte základný beat na padoch (kapitola 4). (3) Pridajte basovú linku a melódiu na klávesoch (kapitoly 2-3). (4) Priraďte efekty na ovládače a vytvorte aspoň jednu automatizáciu (kapitola 5). (5) Zostavte štruktúru skladby pomocou Clip Launch (kapitola 6). (6) Exportujte finálnu skladbu vo formáte WAV alebo MP3."
 },
 "10": {
  "id": 10,
  "title": "Riešenie problémov",
  "goal": "Napíš krátku diagnostickú správu vysvetľujúcu príčinu a riešenie štyroch bežných problémov s APC Key 25.",
  "team": false,
  "criteria": [
   {
    "n": "Diagnostika MIDI",
    "k": "m",
    "m": 25
   },
   {
    "n": "Diagnostika mapovania",
    "k": "ma",
    "m": 25
   },
   {
    "n": "Buffer size a latencia",
    "k": "la",
    "m": 25
   },
   {
    "n": "Vlastný príklad z praxe",
    "k": "pr",
    "m": 25
   }
  ],
  "checklist": [
   "Vysvetlená príčina a riešenie MIDI problému (Input/Output)",
   "Vysvetlený postup opravy nefunkčného mapovania (Link to controller)",
   "Vysvetlená súvislosť medzi buffer size a latenciou",
   "Vysvetlené riešenie skresleného zvuku (gain/peak meter)",
   "Uvedený vlastný príklad z praxe"
  ],
  "ref": "Samostatná schopnosť diagnostikovať technický problém je rovnako dôležitá ako samotná hra. Najčastejšie problémy: MIDI nefunguje (chýba Enable pre Input/Output), ovládač/pad neovláda očakávaný parameter (mapovanie cez Link to controller nebolo vytvorené alebo koliduje), oneskorenie (veľký buffer size) a skreslenie (príliš vysoká hlasitosť/gain). Postup podľa učebnice: (1) Over najjednoduchšie príčiny ako prvé (kábel, zapnutý Input/Output). (2) Skontroluj, či je mapovanie (Link to controller) vytvorené a smeruje na správny parameter. (3) Skontroluj Audio Settings (buffer size) pri probléme s oneskorením. (4) Sleduj peak meter pri probléme so skreslením. (5) Zapíš si riešenie pre budúcu referenciu."
 }
};
export const TEAM_CK = "Úlohy v tíme rozdelené podľa rolí a v komentári je uvedené, kto čo urobil";
