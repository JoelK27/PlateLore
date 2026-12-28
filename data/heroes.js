/* Heldenfiguren der Welten und ihre Verwandlungen. Alle Figuren sind eigene Erfindungen.
   place: true sind Welten ohne Figur, dort verändert sich die Landschaft. */
export const FORM_AT = [0, 10, 50, 100]; // Trainings bis zur jeweiligen Form

export const HEROES = {
  crow: {
    n: 'Seraphe, die Richterin',
    s: 'Einst trug Seraphe einen Kranz aus Licht. Sie zerbrach ihn selbst, als sie den ersten Unschuldigen verurteilte.',
    f: ['Verstoßene', 'Krähenruf', 'Eiserner Kranz', 'Richterin des Blutmonds'],
  },
  ash: {
    n: 'Morvan, der Aschekönig',
    s: 'Morvan ließ sein Reich brennen, um es zu retten. Die Glut lebt in seiner Rüstung weiter und lässt ihn nicht schlafen.',
    f: ['Gefallener', 'Glutträger', 'Brandkrone', 'Herr der letzten Flamme'],
  },
  frost: {
    n: 'Ysra Winterklage',
    s: 'Ysra bewacht das Grab ihres Volkes. Sie spürt die Kälte nicht mehr, und genau davor fürchtet sie sich.',
    f: ['Wächterin', 'Raureif', 'Eisherz', 'Ewiger Winter'],
  },
  grave: {
    n: 'Orin, der Totengräber',
    s: 'Orin begräbt nur die, die liegen bleiben. Für alle anderen trägt er die grüne Flamme.',
    f: ['Gräber', 'Flammenhand', 'Nebelgänger', 'Hüter der letzten Ruhe'],
  },
  volcano: {
    place: true,
    n: 'Glutberg',
    s: 'Der Berg schläft seit tausend Jahren. Jedes Training weckt ihn ein Stück mehr.',
    f: ['Ruhende Glut', 'Lavaströme', 'Ausbruch', 'Feuersturm'],
  },
  cosmos: {
    place: true,
    n: 'Sternenmeer',
    s: 'Weit draußen zieht ein Planet seine Bahn. Mit jedem Training sammelt er mehr Licht um sich.',
    f: ['Einsamer Planet', 'Ringe aus Eis', 'Junge Galaxie', 'Geburt eines Sterns'],
  },
  abyss: {
    place: true,
    n: 'Tiefsee',
    s: 'Unter den Wellen liegt ein vergessener Tempel. Je länger du trainierst, desto mehr Leben kehrt zurück.',
    f: ['Stille Ruine', 'Erstes Leuchten', 'Der Wal kommt', 'Sternenwal'],
  },
  shrine: {
    place: true,
    n: 'Nebelschrein',
    s: 'Am See steht ein altes Tor. Für jeden Meilenstein wird hier ein Licht entzündet.',
    f: ['Mondnacht', 'Erste Laternen', 'Volle Blüte', 'Fest der tausend Lichter'],
  },
};

export const formOf = (workouts) => FORM_AT.filter((n) => workouts >= n).length - 1;
