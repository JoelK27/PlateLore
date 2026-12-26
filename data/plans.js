/* Trainingsziele und Plan-Vorlagen */

export const GOALS = {
  hyp: {
    n: 'Muskelaufbau',
    d: 'Grundübungen 6–10, Isolation 10–15 Wiederholungen',
    c: [3, 6, 10, 120],
    i: [3, 10, 15, 75],
  },
  kraft: {
    n: 'Kraft',
    d: 'Grundübungen 4–6 mit langer Pause, Isolation 8–12',
    c: [4, 4, 6, 180],
    i: [3, 8, 12, 90],
  },
  fit: {
    n: 'Allgemein fit',
    d: 'Grundübungen 8–12, Isolation 12–15, kürzere Pausen',
    c: [3, 8, 12, 90],
    i: [2, 12, 15, 60],
  },
};

export const PLAN_DAYS = {
  PA: [
    'Push A',
    'push',
    [
      'Bankdrücken (Langhantel)',
      'Schrägbankdrücken (Kurzhantel)',
      'Schulterdrücken (Maschine)',
      'Butterfly (Maschine)',
      'Seitheben (Kurzhantel)',
      'Trizepsdrücken am Kabel',
    ],
  ],
  LA: [
    'Pull A',
    'pull',
    [
      'Latzug',
      'Rudern am Kabel sitzend',
      'Kurzhantelrudern einarmig',
      'Reverse Butterfly',
      'SZ-Curls',
      'Hammer-Curls',
    ],
  ],
  BA: [
    'Beine A',
    'legs',
    [
      'Kniebeuge (Langhantel)',
      'Rumänisches Kreuzheben',
      'Beinpresse',
      'Beinbeuger liegend',
      'Wadenheben stehend',
      'Kabel-Crunches',
    ],
  ],
  PB: [
    'Push B',
    'push',
    [
      'Schulterdrücken (Kurzhantel)',
      'Schrägbankdrücken (Langhantel)',
      'Brustpresse (Maschine)',
      'Kabelzug-Flys',
      'Seitheben am Kabel',
      'Überkopf-Trizeps am Kabel',
    ],
  ],
  LB: [
    'Pull B',
    'pull',
    [
      'Klimmzüge (assistiert)',
      'Rudermaschine mit Brustauflage',
      'Latzug eng',
      'Face Pulls',
      'Schrägbank-Curls',
      'Kabel-Curls',
    ],
  ],
  BB: [
    'Beine B',
    'legs',
    [
      'Hip Thrust',
      'Bulgarian Split Squats (Kurzhantel)',
      'Beinstrecker',
      'Beinbeuger sitzend',
      'Wadenheben sitzend',
      'Beinheben hängend',
    ],
  ],
  OA: [
    'Ober A',
    'push',
    [
      'Bankdrücken (Langhantel)',
      'Rudern am Kabel sitzend',
      'Schulterdrücken (Kurzhantel)',
      'Latzug',
      'Trizepsdrücken am Kabel',
      'Kurzhantel-Curls',
    ],
  ],
  UA: [
    'Unter A',
    'legs',
    [
      'Kniebeuge (Langhantel)',
      'Rumänisches Kreuzheben',
      'Beinstrecker',
      'Beinbeuger liegend',
      'Wadenheben stehend',
      'Kabel-Crunches',
    ],
  ],
  OB: [
    'Ober B',
    'pull',
    [
      'Schrägbankdrücken (Kurzhantel)',
      'Latzug eng',
      'Seitheben (Kurzhantel)',
      'Rudermaschine',
      'Überkopf-Trizeps am Kabel',
      'Hammer-Curls',
    ],
  ],
  UB: [
    'Unter B',
    'legs',
    [
      'Beinpresse',
      'Hip Thrust',
      'Bulgarian Split Squats (Kurzhantel)',
      'Beinbeuger sitzend',
      'Wadenheben sitzend',
      'Beinheben hängend',
    ],
  ],
  GA: [
    'Ganz A',
    'full',
    [
      'Kniebeuge (Langhantel)',
      'Bankdrücken (Langhantel)',
      'Latzug',
      'Seitheben (Kurzhantel)',
      'Trizepsdrücken am Kabel',
      'Kabel-Crunches',
    ],
  ],
  GB: [
    'Ganz B',
    'full',
    [
      'Rumänisches Kreuzheben',
      'Schrägbankdrücken (Kurzhantel)',
      'Rudern am Kabel sitzend',
      'Schulterdrücken (Kurzhantel)',
      'Kurzhantel-Curls',
      'Wadenheben stehend',
    ],
  ],
};

export const PLAN_TEMPLATES = {
  ppl: { n: 'Push/Pull/Beine', f: [4, 5, 6], d: ['PA', 'LA', 'BA', 'PB', 'LB', 'BB'] },
  ul: { n: 'Ober/Unter', f: [3, 4, 5], d: ['OA', 'UA', 'OB', 'UB'] },
  gk: { n: 'Ganzkörper', f: [2, 3, 4], d: ['GA', 'GB'] },
};

export const WEIGHT_STEPS = { L: 2.5, K: 2, S: 2.5, M: 5, Z: 2.5, T: 2.5, B: 2.5, H: 4, E: 2.5, G: 2.5 };
