/* Übungsdatenbank. Jede Zeile: [Muster, Gruppe, Hauptmuskeln, Hilfsmuskeln, "Name|Gerät|Art"]
   * vor dem Namen = Grundübung (mehrgelenkig).
   Gerät: L Langhantel, K Kurzhantel, S SZ-Stange, M Maschine, Z Kabelzug, T Multipresse, B Körpergewicht, H Kettlebell, E Band, G Sonstiges
   Art: leer = Gewicht × Wdh., b = Körpergewicht (+ Zusatz), a = mit Unterstützung, t = Sekunden, c = Cardio (km, Minuten)
   Übungen im selben Muster gelten als Alternativen. */
const DB_ROWS = [
  [
    'press',
    'Brust',
    'brust',
    'trizeps schulter',
    `*Bankdrücken (Langhantel)|L
*Kurzhantel-Bankdrücken|K
*Brustpresse (Maschine)|M
*Brustpresse liegend (Maschine)|M
*Brustpresse Hammer Strength|M
*Bankdrücken (Multipresse)|T
*Bankdrücken mit Pause|L
*Spoto Press|L
*Floor Press (Langhantel)|L
*Floor Press (Kurzhantel)|K
*Kurzhantel-Bankdrücken neutral|K
*Kurzhantel-Bankdrücken einarmig|K
*Squeeze Press (Kurzhantel)|K
*Kabel-Brustpresse stehend|Z
*Kabel-Brustpresse einarmig|Z
*Kettlebell Floor Press|H
*Liegestütze|B
*Liegestütze auf Knien|B
*Liegestütze erhöht (Hände)|B
*Liegestütze mit Band|E
*Liegestütze an Griffen (tief)|B
*Liegestütze breit|B
*Archer-Liegestütze|B
*Explosive Liegestütze|B
*Liegestütze an Ringen|B`,
  ],
  [
    'incl',
    'Brust',
    'brust',
    'schulter trizeps',
    `*Schrägbankdrücken (Kurzhantel)|K
*Schrägbankdrücken (Langhantel)|L
*Schrägbank-Maschine|M
*Schrägbankdrücken (Multipresse)|T
*Schrägbankdrücken neutral (Kurzhantel)|K
*Schrägbankdrücken Hammer Strength|M
*Schrägbankdrücken am Kabel|Z
*Landmine Press beidarmig|L
*Liegestütze Füße erhöht|B`,
  ],
  [
    'decl',
    'Brust',
    'brust',
    'trizeps schulter',
    `*Negativ-Bankdrücken (Langhantel)|L
*Negativ-Bankdrücken (Kurzhantel)|K
*Negativ-Brustpresse (Maschine)|M
*Negativ-Bankdrücken (Multipresse)|T
*Dips (Brust)|B
*Dips Brust (assistiert)|M|a
*Dips an Ringen|B`,
  ],
  [
    'fly',
    'Brust',
    'brust',
    'schulter',
    `Butterfly (Maschine)|M
Kabelzug-Flys|Z
Kabelzug-Flys von oben|Z
Kabelzug-Flys von unten|Z
Kabelzug-Flys einarmig|Z
Kabelzug-Flys auf der Bank|Z
Schrägbank-Flys am Kabel|Z
Fliegende (Kurzhantel)|K
Schrägbank-Fliegende (Kurzhantel)|K
Negativ-Fliegende (Kurzhantel)|K
Flys mit Band|E
Plate Press (Scheibe)|G
Pullover Brust (Kurzhantel)|K`,
  ],
  [
    'pullv',
    'Rücken',
    'lat',
    'bizeps oruecken',
    `*Latzug|M
*Latzug eng|M
*Latzug weit|M
*Latzug Untergriff|M
*Latzug neutraler Griff|M
*Latzug einarmig|Z
*Latzug hinter dem Kopf|M
*Latzug Hammer Strength|M
*Latzug mit Band|E
*Klimmzüge (assistiert)|M|a
*Klimmzüge mit Band|E|b
*Klimmzüge Obergriff|B
*Klimmzüge Untergriff|B
*Klimmzüge neutral|B
*Klimmzüge weit|B
*Klimmzüge an Ringen|B
*Klimmzüge negativ|B
*Klimmzüge Commando|B
Muscle-up|B`,
  ],
  [
    'latiso',
    'Rücken',
    'lat',
    'trizeps hschulter',
    `Überzüge am Kabel|Z
Überzüge am Seil|Z
Überzüge einarmig am Kabel|Z
Überzüge (Kurzhantel)|K
Überzüge (Langhantel)|L
Pullover-Maschine|M
Überzüge mit Band|E`,
  ],
  [
    'pullh',
    'Rücken',
    'lat oruecken',
    'bizeps hschulter',
    `*Rudern am Kabel sitzend|Z
*Rudern am Kabel weit|Z
*Rudern am Kabel einarmig|Z
*Langhantelrudern|L
*Langhantelrudern Untergriff|L
*Pendlay Row|L
*Kurzhantelrudern einarmig|K
*Kurzhantelrudern beidarmig|K
*Kurzhantelrudern auf Schrägbank|K
*Meadows Row|L
*Rudermaschine|M
*Rudermaschine mit Brustauflage|M
*Rudern Hammer Strength|M
*High Row (Maschine)|M
*Low Row (Maschine)|M
*T-Bar-Rudern|L
*T-Bar-Rudern mit Brustauflage|M
*Seal Row|L
*Rudern (Multipresse)|T
*Kettlebell-Rudern|H
*Gorilla Row (Kettlebell)|H
*Renegade Row|K
*Rudern umgekehrt (Stange)|B
*Rudern an Ringen (TRX)|B
*Rudern mit Band|E`,
  ],
  [
    'shrug',
    'Rücken',
    'oruecken',
    'unterarm',
    `Shrugs (Kurzhantel)|K
Shrugs (Langhantel)|L
Shrugs (Maschine)|M
Shrugs (Multipresse)|T
Shrugs am Kabel|Z
Shrugs (Trap Bar)|G
Shrugs hinter dem Rücken|L
Scapula Pull-ups|B
Y-Raises (Schrägbank)|K`,
  ],
  [
    'lowback',
    'Rücken',
    'uruecken',
    'glutes hams',
    `Rückenstrecker (45°)|B
Rückenstrecker (Maschine)|M
Hyperextensions waagrecht|B
Reverse Hyperextensions|M
*Good Mornings|L
Good Mornings (Kurzhantel)|K
Superman|B|t
Jefferson Curl|K`,
  ],
  [
    'sh',
    'Schultern',
    'schulter',
    'trizeps',
    `*Schulterdrücken (Kurzhantel)|K
*Schulterdrücken (Maschine)|M
*Military Press|L
*Schulterdrücken sitzend (Langhantel)|L
*Schulterdrücken (Multipresse)|T
*Schulterdrücken stehend (Kurzhantel)|K
*Schulterdrücken einarmig (Kurzhantel)|K
*Schulterdrücken Hammer Strength|M
*Schulterdrücken am Kabel|Z
*Arnold Press|K
*Push Press|L
*Z Press|L
*Landmine Press einarmig|L
*Kettlebell-Drücken|H
*Bottoms-up Press (Kettlebell)|H
*Schulterdrücken mit Band|E
*Pike Push-ups|B
*Handstand-Liegestütze|B
*Handstand an der Wand|B|t`,
  ],
  [
    'lat',
    'Schultern',
    'schulter',
    'oruecken',
    `Seitheben (Kurzhantel)|K
Seitheben am Kabel|Z
Seitheben (Maschine)|M
Seitheben sitzend (Kurzhantel)|K
Seitheben einarmig angelehnt|K
Seitheben auf Schrägbank|K
Seitheben am Kabel hinter dem Rücken|Z
Seitheben mit Band|E
Lu Raises|K
Aufrechtes Rudern (Langhantel)|L
Aufrechtes Rudern (SZ)|S
Aufrechtes Rudern (Kurzhantel)|K
Aufrechtes Rudern am Kabel|Z`,
  ],
  [
    'front',
    'Schultern',
    'schulter',
    'brust',
    `Frontheben (Kurzhantel)|K
Frontheben (Langhantel)|L
Frontheben am Kabel|Z
Frontheben mit Scheibe|G
Frontheben mit Band|E`,
  ],
  [
    'rear',
    'Schultern',
    'hschulter',
    'oruecken',
    `Reverse Butterfly|M
Face Pulls|Z
Face Pulls mit Band|E
Reverse Flys (Kurzhantel)|K
Reverse Flys auf Schrägbank|K
Reverse Flys am Kabel|Z
Reverse Flys am Kabel einarmig|Z
Rear Delt Row (Kurzhantel)|K
Rear Delt Row am Kabel|Z
Band Pull-Aparts|E`,
  ],
  [
    'rot',
    'Schultern',
    'hschulter',
    'schulter',
    `Außenrotation am Kabel|Z
Außenrotation (Kurzhantel)|K
Außenrotation mit Band|E
Innenrotation am Kabel|Z
Innenrotation mit Band|E
Cuban Press|K`,
  ],
  [
    'bi',
    'Bizeps',
    'bizeps',
    'unterarm',
    `Kurzhantel-Curls|K
SZ-Curls|S
Kabel-Curls|Z
Hammer-Curls|K
Langhantel-Curls|L
Kurzhantel-Curls abwechselnd|K
Kurzhantel-Curls sitzend|K
Schrägbank-Curls|K
Konzentrationscurls|K
Scottcurls (SZ)|S
Scottcurls (Kurzhantel)|K
Scottcurls (Maschine)|M
Scottcurls am Kabel|Z
Bizepsmaschine|M
Kabel-Curls mit Seil|Z
Kabel-Curls einarmig|Z
Bayesian Curls|Z
Kabel-Curls über Kopf|Z
Spider Curls|K
Drag Curls|L
Cross-Body Hammer-Curls|K
Zottman-Curls|K
21er-Curls|S
Curls mit Band|E
Kettlebell-Curls|H
Curls an Ringen (TRX)|B`,
  ],
  [
    'tri',
    'Trizeps',
    'trizeps',
    '',
    `Trizepsdrücken am Kabel|Z
Trizepsdrücken mit Seil|Z
Trizepsdrücken V-Griff|Z
Trizepsdrücken Untergriff|Z
Trizepsdrücken einarmig|Z
Überkopf-Trizeps am Kabel|Z
Überkopf-Trizeps einarmig am Kabel|Z
Überkopf-Trizeps (Kurzhantel)|K
Überkopf-Trizeps einarmig (Kurzhantel)|K
Überkopf-Trizeps (SZ)|S
French Press (SZ)|S
French Press (Kurzhantel)|K
French Press (Langhantel)|L
Trizeps-Kickbacks (Kurzhantel)|K
Trizeps-Kickbacks am Kabel|Z
Trizepsmaschine|M
Tate Press|K
Trizepsdrücken mit Band|E
Trizeps-Extension (Körpergewicht)|B`,
  ],
  [
    'tricomp',
    'Trizeps',
    'trizeps',
    'brust schulter',
    `*Dips (assistiert)|M|a
*Dips (Trizeps)|B
*Dips-Maschine|M
*Bankdips|B
*Enges Bankdrücken|L
*Enges Bankdrücken (Multipresse)|T
*JM Press|L
*Diamant-Liegestütze|B
*Enge Liegestütze|B`,
  ],
  [
    'fore',
    'Unterarme',
    'unterarm',
    '',
    `Handgelenk-Curls (Langhantel)|L
Handgelenk-Curls (Kurzhantel)|K
Handgelenk-Curls am Kabel|Z
Reverse Handgelenk-Curls|K
Reverse Curls (SZ)|S
Reverse Curls (Langhantel)|L
Reverse Curls am Kabel|Z
Wrist Roller|G
Scheiben halten (Plate Pinch)|G|t
Dead Hang|B|t
Handgreifer|G`,
  ],
  [
    'squat',
    'Beine',
    'quads glutes',
    'hams addukt uruecken',
    `*Kniebeuge (Langhantel)|L
*Beinpresse|M
*Hackenschmidt-Kniebeuge|M
*Goblet Squat|K
*Frontkniebeuge|L
*Kniebeuge Low Bar|L
*Kniebeuge mit Pause|L
*Box Squat|L
*Kniebeuge (Multipresse)|T
*Kniebeuge (Safety Bar)|G
*Kniebeuge (Kurzhantel)|K
*Kniebeuge (Körpergewicht)|B
*Pendulum Squat|M
*Belt Squat|M
*V-Squat (Maschine)|M
*Zercher-Kniebeuge|L
*Überkopfkniebeuge|L
*Landmine Squat|L
*Kettlebell-Frontkniebeuge|H
*Sumo-Kniebeuge (Kurzhantel)|K
*Beinpresse einbeinig|M
*Beinpresse waagrecht|M
*Beinpresse enger Stand|M
*Beinpresse weiter Stand|M
*Pistol Squat|B
*Wandsitzen|B|t
*Sprungkniebeuge|B`,
  ],
  [
    'lunge',
    'Beine',
    'quads glutes',
    'hams addukt',
    `*Bulgarian Split Squats (Kurzhantel)|K
*Bulgarian Split Squats (Langhantel)|L
*Bulgarian Split Squats (Multipresse)|T
*Bulgarian Split Squats (Körpergewicht)|B
*Split Squats (Kurzhantel)|K
*Ausfallschritte (Kurzhantel)|K
*Ausfallschritte (Langhantel)|L
*Ausfallschritte gehend|K
*Ausfallschritte rückwärts|K
*Ausfallschritte rückwärts (Multipresse)|T
*Ausfallschritte seitlich|K
*Ausfallschritte (Körpergewicht)|B
*Step-ups (Kurzhantel)|K
*Step-ups (Körpergewicht)|B
*Step-downs|B
*Cossack Squat|B
*Skater Squat|B`,
  ],
  [
    'quad',
    'Beine',
    'quads',
    '',
    `Beinstrecker|M
Beinstrecker einbeinig|M
Beinstrecker am Kabel|Z
Sissy Squat|B
Reverse Nordic Curl|B
Spanish Squat (Band)|E`,
  ],
  [
    'hinge',
    'Beine',
    'hams glutes',
    'uruecken',
    `*Rumänisches Kreuzheben|L
*Kreuzheben|L
*Rumänisches Kreuzheben (Kurzhantel)|K
*Rumänisches Kreuzheben einbeinig|K
*Rumänisches Kreuzheben (Multipresse)|T
*Rumänisches Kreuzheben am Kabel|Z
*Sumo-Kreuzheben|L
*Kreuzheben (Trap Bar)|G
*Kreuzheben gestreckte Beine|L
*Kreuzheben erhöht (Defizit)|L
*Kreuzheben mit Pause|L
*Rack Pulls|L
*Kreuzheben (Kurzhantel)|K
*Kreuzheben (Kettlebell)|H
*B-Stance Rumänisches Kreuzheben|K
*Kreuzheben mit Band|E`,
  ],
  [
    'ham',
    'Beine',
    'hams',
    'waden',
    `Beinbeuger liegend|M
Beinbeuger sitzend|M
Beinbeuger stehend einbeinig|M
Beinbeuger am Kabel|Z
Beinbeuger (Kurzhantel)|K
Beinbeuger mit Band|E
Beinbeuger am Gymnastikball|B
Beinbeuger mit Slidern|B
Nordic Hamstring Curl|B
Glute Ham Raise|B`,
  ],
  [
    'glute',
    'Po',
    'glutes',
    'hams',
    `*Hip Thrust|L
*Hip Thrust (Maschine)|M
*Hip Thrust (Multipresse)|T
*Hip Thrust (Kurzhantel)|K
*Hip Thrust einbeinig|B
Glute Bridge|B
Glute Bridge (Langhantel)|L
Glute Bridge einbeinig|B
Kickbacks am Kabel|Z
Kickback-Maschine|M
Kickbacks mit Band|E
Donkey Kicks|B
Cable Pull-Through|Z
Frog Pumps|B`,
  ],
  [
    'abd',
    'Po',
    'abdukt',
    'glutes',
    `Abduktorenmaschine|M
Abduktion am Kabel|Z
Abduktion mit Band|E
Fire Hydrants|B
Clamshells mit Band|E
Seitliches Beinheben|B
Lateral Walks mit Band|E`,
  ],
  [
    'add',
    'Beine',
    'addukt',
    '',
    `Adduktorenmaschine|M
Adduktion am Kabel|Z
Adduktion mit Band|E
Copenhagen Plank|B|t`,
  ],
  [
    'calf',
    'Waden',
    'waden',
    '',
    `Wadenheben stehend|M
Wadenheben sitzend|M
Wadenheben an der Beinpresse|M
Wadenheben (Multipresse)|T
Wadenheben (Kurzhantel)|K
Wadenheben (Langhantel)|L
Wadenheben einbeinig|B
Wadenheben (Körpergewicht)|B
Donkey-Wadenheben|M
Wadenheben in der Hackenschmidt|M
Tibialis Raises|B`,
  ],
  [
    'core',
    'Bauch',
    'bauch',
    '',
    `Kabel-Crunches|Z
Beinheben hängend|B
Bauchmaschine|M
Crunches|B
Crunches mit Gewicht|G
Crunches am Gymnastikball|B
Crunches auf der Schrägbank|B
Reverse Crunches|B
Sit-ups|B
Sit-ups (GHD)|B
Knieheben hängend|B
Beinheben liegend|B
Beinheben im Stütz (Captain’s Chair)|B
Toes to Bar|B
V-ups|B
Klappmesser|B
Toe Touches|B
Flutter Kicks|B|t
Bicycle Crunches|B
Mountain Climbers|B|t
Ab Wheel Rollout|G|b
Dragon Flag|B
Dead Bug|B
Bird Dog|B`,
  ],
  [
    'obl',
    'Bauch',
    'bauch',
    '',
    `Russian Twists|B
Russian Twists mit Gewicht|G
Holzhacker am Kabel|Z
Holzhacker von unten|Z
Rumpfdrehen (Maschine)|M
Seitbeugen (Kurzhantel)|K
Seitbeugen am Kabel|Z
Seitliche Crunches|B
Seitheben der Beine hängend|B
Landmine Rotation|L
Windmill (Kettlebell)|H
Pallof Press|Z`,
  ],
  [
    'iso',
    'Bauch',
    'bauch',
    'schulter',
    `Plank|B|t
Plank mit Gewicht|G|t
Seitstütz|B|t
Hollow Hold|B|t
L-Sit|B|t
RKC Plank|B|t
Bear Hold|B|t
Pallof Hold|Z|t`,
  ],
  [
    'full',
    'Ganzkörper',
    'quads glutes schulter',
    'hams oruecken uruecken',
    `*Clean (Umsetzen)|L
*Power Clean|L
*Hang Clean|L
*Clean and Jerk (Stoßen)|L
*Snatch (Reißen)|L
*Power Snatch|L
*High Pull|L
*Thruster (Langhantel)|L
*Thruster (Kurzhantel)|K
*Clean and Press (Kurzhantel)|K
*Snatch (Kurzhantel)|K
*Devil Press|K
*Man Makers|K
*Kettlebell Swing|H
*Kettlebell Clean and Press|H
*Kettlebell Snatch|H
*Turkish Get-up|H
*Burpees|B
*Bear Crawl|B|t
*Box Jumps|B
*Wall Balls|G
*Medizinball-Slams|G
*Battle Ropes|G|t`,
  ],
  [
    'carry',
    'Ganzkörper',
    'unterarm oruecken',
    'bauch glutes',
    `*Farmer’s Walk (Kurzhantel)|K|t
*Farmer’s Walk (Kettlebell)|H|t
*Suitcase Carry|K|t
*Überkopf-Tragen|K|t
*Sandsack-Tragen|G|t
*Schlitten schieben|G|t
*Schlitten ziehen|G|t`,
  ],
  [
    'cardio',
    'Cardio',
    'cardio',
    '',
    `Laufband|G|c
Laufband Steigung gehen|G|c
Laufen im Freien|B|c
Intervall-Sprints|B|c
Fahrradergometer|G|c
Liegerad|G|c
Spinning|G|c
Assault Bike|G|c
Crosstrainer|G|c
Ruderergometer|G|c
SkiErg|G|c
Stairmaster|G|c
Seilspringen|G|c
Schwimmen|B|c
Radfahren im Freien|G|c
Gehen|B|c`,
  ],
];
export const EQ = {
  L: 'Langhantel',
  K: 'Kurzhantel',
  S: 'SZ-Stange',
  M: 'Maschine',
  Z: 'Kabelzug',
  T: 'Multipresse',
  B: 'Körpergewicht',
  H: 'Kettlebell',
  E: 'Band',
  G: 'Sonstiges',
};
export const MUS = {
  brust: 'Brust',
  schulter: 'Schulter',
  hschulter: 'Hintere Schulter',
  trizeps: 'Trizeps',
  bizeps: 'Bizeps',
  unterarm: 'Unterarme',
  lat: 'Lat',
  oruecken: 'Oberer Rücken',
  uruecken: 'Unterer Rücken',
  bauch: 'Bauch',
  quads: 'Quadrizeps',
  hams: 'Beinbeuger',
  glutes: 'Po',
  addukt: 'Adduktoren',
  abdukt: 'Abduktoren',
  waden: 'Waden',
  cardio: 'Ausdauer',
};
export const DB = [];
for (const [pat, grp, m1, m2, txt] of DB_ROWS)
  for (const line of txt.split('\n')) {
    let [n, e, k] = line.split('|');
    const comp = n[0] === '*';
    if (comp) n = n.slice(1);
    DB.push({
      n,
      g: grp,
      pat,
      e,
      k: k || (e === 'B' ? 'b' : 'w'),
      comp,
      m1: m1.split(' '),
      m2: m2 ? m2.split(' ') : [],
    });
  }
export const GROUPS = [...new Set(DB_ROWS.map((r) => r[1]))];
