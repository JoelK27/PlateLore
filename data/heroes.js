/* Heldenfiguren der Welten und ihre Verwandlungen. Alle Figuren sind eigene Erfindungen.
   place: true sind Welten ohne Figur, dort verändert sich die Landschaft. */
export const FORM_AT = [0, 10, 50, 100]; // Trainings bis zur jeweiligen Form

export const HEROES = {
  aura: {
    n: 'Kaya Bergsturm',
    s: 'Ein Erdrutsch begrub Kayas Dorf. Drei Tage hob sie allein die Felsen beiseite. Seitdem trainiert sie, damit sie nie wieder zu schwach ist.',
    f: ['Felsenkind', 'Aurafunke', 'Sturmring', 'Himmelsbrecherin'],
  },
  sea: {
    n: 'Kapitänin Brisa',
    s: 'Brisas Flotte sank in einer einzigen Nacht. Sie überlebte als Einzige und jagt den Sturm, der ihr alles nahm.',
    f: ['Leichtmatrosin', 'Sturmläuferin', 'Wellenherrin', 'Königin der Flut'],
  },
  moon: {
    n: 'Nox, die Eule',
    s: 'Niemand kennt das Gesicht hinter der Maske. Nox hat seinen Namen abgelegt, als er schwor, über die Schlafenden zu wachen.',
    f: ['Nestling', 'Nachtflügel', 'Mondjäger', 'Lautlose Legende'],
  },
  rune: {
    n: 'Liora Sternknoten',
    s: 'Liora las das eine Buch, das verschlossen bleiben sollte. Die Runen flüstern seitdem, und nur ihre Disziplin hält sie im Zaum.',
    f: ['Zauberlehrling', 'Runenleserin', 'Sternenweberin', 'Erzmagierin'],
  },
  blade: {
    n: 'Meister Hagane',
    s: 'Hagane zog sein Schwert einmal zu früh und verlor einen Freund. Seit dreißig Jahren übt er jeden Morgen denselben Schnitt.',
    f: ['Wanderer', 'Klingenhauch', 'Eisenherz', 'Ein Schnitt, ein Sieg'],
  },
  mecha: {
    n: 'Juno Funke',
    s: 'Juno ist die letzte Pilotin ihrer Staffel. Der Mech folgt jeder Faser ihrer Muskeln, und er verzeiht keine Schwäche.',
    f: ['Testpilotin', 'Voll synchron', 'Reaktorherz', 'Titan der Neonstadt'],
  },
  lantern: {
    n: 'Minu Regenlicht',
    s: 'Minu sucht in jeder Regennacht nach seinem Bruder. Bis er ihn findet, führt er die Seelen heim, die sonst niemand sieht.',
    f: ['Laternenkind', 'Geisterfreund', 'Hüter der Gasse', 'Licht der tausend Seelen'],
  },
  arena: {
    n: 'Boro der Bison',
    s: 'Boro wurde in der Arena geboren und hat sich dort freigekämpft. Er kehrt nur zurück, damit niemand sonst dort kämpfen muss.',
    f: ['Herausforderer', 'Publikumsliebling', 'Donnerhuf', 'Titan der Arena'],
  },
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
