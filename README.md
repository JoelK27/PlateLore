# PlateLore

**Satz abhaken, Pause läuft, nächstes Gewicht steht fest.** Ein Trainings-Logbuch fürs Fitnessstudio, das ohne Konto auskommt, offline funktioniert und deine Daten auf deinem Gerät lässt.

### [→ App öffnen](https://joelk27.github.io/PlateLore)

| Startseite | Training | Übungen | Fortschritt |
|:---:|:---:|:---:|:---:|
| ![Startseite mit dem nächsten Training Push A](docs/start.png) | ![Satz-Tabelle mit laufender Pause](docs/training.png) | ![Übungsliste mit Suche und Filtern](docs/uebungen.png) | ![Kalender und Sätze pro Muskel](docs/fortschritt.png) |

<sub>Screenshots mit Beispieldaten</sub>

**Für Nutzer:** [Funktionen](#funktionen) · [Installieren](#installieren) · [Erstes Training](#dein-erstes-training) · [Gewichtsvorschläge](#wie-die-app-das-gewicht-steigert) · [Fragen](#häufige-fragen)
**Für Entwickler:** [Loslegen](#loslegen) · [Architektur](#architektur) · [Datenmodell](#datenmodell) · [Erweitern](#erweitern) · [Veröffentlichen](#veröffentlichen)

---

# Für Nutzer

## Funktionen

- **Vorschläge statt Rätselraten:** Die App kennt deine letzten Werte und sagt dir, wann das Gewicht steigen kann.
- **Fertiger Plan:** Push/Pull/Beine für 4 bis 6 Trainings pro Woche. Alternativ Ober/Unter oder Ganzkörper, jeweils für Muskelaufbau, Kraft oder allgemeine Fitness.
- **Schnell im Studio:** große Tasten, automatischer Pausen-Timer und ein Vollbild, in dem ein Tipp irgendwo den Satz abhakt.
- **Supersätze:** Übungen verbinden und im Wechsel trainieren. Die Pause kommt erst nach der Runde.
- **Wenig Zeit?** Die Kurzversion kürzt das Training auf 20, 30, 45 oder 60 Minuten.
- **Designs:** vier düstere Anime-Welten mit eigenen Heldenfiguren, vier Landschaften ohne Figur oder ein eigenes Design mit Farben, Schrift und Bild.
- **Verwandlungen:** Deine Figur wird mit jedem Meilenstein sichtbar muskulöser, Landschaften werden lebendiger.
- **Gerät besetzt?** Übung gegen eine direkte Alternative tauschen oder einfach eine andere vorziehen.
- **442 Übungen** mit Suche und Filtern nach Muskelgruppe und Gerät. Eigene Übungen lassen sich ergänzen.
- **Scheiben-Anzeige:** Bei Langhantelübungen siehst du, was auf jede Seite gehört.
- **Backup als Datei**, mit Erinnerung nach zehn Trainings ohne Sicherung.
- **Fortschritt:** Kalender, Kurven, Bestleistungen, Sätze pro Muskel und geschätztes Maximalgewicht (1RM).

## Installieren

**iPhone** (iOS 17.5 oder neuer)
1. Die [App](https://joelk27.github.io/PlateLore) in Safari öffnen.
2. Teilen → „Zum Home-Bildschirm“.

**Android**
1. Die [App](https://joelk27.github.io/PlateLore) in Chrome öffnen.
2. Menü → „Zum Startbildschirm hinzufügen“ oder „App installieren“.

Starte die App danach immer über das Icon. Auf dem iPhone haben Safari und die installierte App getrennte Speicher.

## Dein erstes Training

1. **Plan prüfen:** Unter *Plan* wählst du, wie oft du pro Woche trainierst. Jeder Tag lässt sich anpassen.
2. **Starten:** *Training starten* antippen. Beim ersten Mal stellst du die Gewichte selbst ein. Nimm so viel, dass du noch ein bis zwei Wiederholungen übrig hättest.
3. **Abhaken:** Nach jedem Satz auf *Satz fertig* tippen. Die Pause startet von selbst.
4. **Abschließen:** Am Ende siehst du Dauer, bewegtes Gewicht und, sobald es Vergleichswerte gibt, neue Bestleistungen. Ab dem nächsten Mal schlägt die App die Gewichte vor.

**Gut zu wissen:** Ein Tipp auf die Satznummer macht daraus einen Aufwärm- oder Dropsatz. Über `…` neben der Übung berechnet die App passende Aufwärmsätze.

## Supersätze

- **Dauerhaft:** Unter *Plan* einen Tag öffnen und zwischen zwei Übungen auf *Als Supersatz verbinden* tippen. Auch drei oder mehr Übungen hintereinander sind möglich.
- **Nur heute:** Im Training über `…` neben der Übung.

Nach jedem Satz springt die App ohne Pause zur nächsten Übung. Ist die Runde komplett, startet die längste Pause der beteiligten Übungen. Aufwärmsätze kommen zuerst.

## Kurzversion

Auf der Startseite *Wenig Zeit? Kurzversion* antippen und die Zeit wählen. Du siehst vorher, was bleibt und was wegfällt. Angeboten werden nur Zeiten, die kürzer sind als der ganze Tag.

Die App wählt zuerst Übungen, die einen noch nicht trainierten Hauptmuskel abdecken, dann Grundübungen und danach die Reihenfolge im Plan. Reicht die Zeit nicht für alle Sätze, bleiben mindestens zwei pro Übung. Dein Plan ändert sich nicht, und die Reihenfolge der Trainingstage läuft normal weiter.

## Designs

Über das Paletten-Symbol auf der Startseite oder unter *Plan → Einstellungen → Design*.

![Auswahl der Designs](docs/designs.png)

- **Fertige Welten:** Die düsteren Welten Blutmond, Aschethron, Frostgrab und Totenwache haben eine Heldenfigur. Ohne Figur gibt es Glutberg, Sternenmeer, Tiefsee und Nebelschrein, dazu das Original „Hantelscheiben“. Welten, Figuren und Geschichten sind eigene Entwürfe.
- **Heldenfigur:** Ein Tipp auf das Bild der Startseite zeigt die Figur, ihre Geschichte und ihre vier Formen. Neue Formen gibt es nach 10, 50 und 100 Trainings, frühere Trainings zählen mit. Mit jeder Form wächst die Muskelmasse. Zwei Figuren sind weiblich, zwei männlich. In den Welten ohne Figur verändert sich stattdessen die Landschaft, zum Beispiel bricht der Vulkan aus.

![Heldenfigur mit ihren Formen](docs/held.png)

- **Eigenes Design:** Startet als Kopie des aktiven Designs. Einstellbar sind vier Tagesfarben, das Bild auf der Startseite, die Schrift der Überschriften und ein heller oder dunkler Hintergrund.
- **Eigenes Bild:** Jedes Format passt, ob quadratisch, hoch oder quer. In der Vorschau verschiebst du das Bild mit dem Finger und vergrößerst es mit zwei Fingern oder dem Regler. „Ganzes Bild zeigen“ schneidet nichts seitlich oder oben weg, die Ränder füllt eine unscharfe Kopie. Die Höhe auf der Startseite ist wählbar. Das Bild bleibt auf dem Gerät und ist nicht im Backup enthalten.
- **Comic-Ausruf beim Abhaken:** Lässt sich im selben Menü abschalten.

## Wie die App das Gewicht steigert

Beispiel mit 3 Sätzen, 6–10 Wiederholungen und 60 kg:

| Letztes Training | Vorschlag |
|---|---|
| 10 / 10 / 10 | **62,5 kg**, Ziel 6 Wiederholungen |
| 9 / 8 / 8 | 60 kg, Ziel 9 Wiederholungen |
| 6 / 5 / 5 | 60 kg, Ziel 6 Wiederholungen in jedem Satz |
| Zweimal in Folge unter 6 | **55 kg**, neu aufbauen |

Bei assistierten Klimmzügen und Dips ist es umgekehrt: Fortschritt heißt weniger Unterstützung. Wie stark das Gewicht steigt, stellst du pro Übung im Plan ein.

> Die Vorschläge sind eine einfache Rechenregel. Sie ersetzen weder einen Trainer noch ärztlichen Rat. Bei Schmerzen geh vom Gewicht runter oder hör auf.

## Häufige Fragen

**Wo liegen meine Daten?**
Nur im Speicher der App auf deinem Gerät. Die App hat keinen eigenen Server, kein Konto und kein Tracking. Ausgeliefert wird sie über GitHub Pages.

**Wie übertrage ich alles auf ein neues Handy?**
Unter *Plan → Backup-Datei sichern* eine Datei speichern, auf dem iPhone zum Beispiel mit „In Dateien sichern“. Am neuen Handy über *Einspielen* auswählen. Mach das auch ab und zu zur Sicherheit: Wer die Website-Daten löscht oder die App vom Home-Bildschirm entfernt, kann den Verlauf verlieren.

**Warum höre ich keinen Ton am Ende der Pause?**
Der Ton kommt nur, solange die App offen und der Bildschirm an ist. Prüfe außerdem Lautstärke und Stummschaltung.

**Ich habe mich vertippt. Kann ich das ändern?**
Ja. Während des Trainings direkt in der Tabelle, danach unter *Fortschritt* im jeweiligen Training.

**Muss ich an festen Wochentagen trainieren?**
Nein. Die Trainingstage laufen der Reihe nach durch, egal wann du gehst.

---

# Für Entwickler

HTML, CSS und JavaScript mit ES-Modulen. Kein Framework, keine Abhängigkeiten, kein Build-Schritt.

## Loslegen

Im Ordner `PlateLore` einen Webserver starten:

```bash
python -m http.server
```

Danach http://localhost:8000 öffnen. Ein Doppelklick auf `index.html` reicht nicht, weil Browser ES-Module nur über einen Server laden.

> **Änderungen erscheinen nicht?** Der Service Worker liefert aus dem Cache. In den Entwicklertools von Chrome unter *Application → Service Workers* die Option *Bypass for network* einschalten.

## Architektur

```mermaid
flowchart LR
  A[Tipp auf data-act] --> B[main.js]
  B --> C[actions.js]
  C --> D[state und ui ändern]
  D --> E["save()"]
  D --> F["render()"]
  F --> G[views/]
```

Drei Regeln reichen zum Verstehen:

1. **`state` wird gespeichert, `ui` nicht.** Trainingsdaten gehören in `state`, etwa der offene Reiter in `ui`.
2. **Ansichten geben HTML als Text zurück.** `render()` setzt ihn ein.
3. **Fremder Text läuft durch `escapeHtml()`.** Das gilt für alles, was Nutzer eingeben oder per Backup einspielen.

```
├── index.html          Grundgerüst
├── manifest.json       Name, Farben und Icons der installierten App
├── sw.js               Service Worker, Offline-Betrieb
├── data/               Übungen, Pläne, Geräte, Muskelformen, Suchbegriffe
├── docs/               Bilder für diese README
├── icons/
└── src/
    ├── css/            base, start, workout, pages, themes
    ├── fonts/
    └── js/
        ├── main.js         Einstieg, Ereignisse
        ├── actions.js      Aktionen zu data-act
        ├── render.js       Zeichnet Ansichten und Blätter
        ├── state.js        Laden, Speichern, Übernahme alter Daten
        ├── stats.js        Auswertung, Gewichtsvorschläge
        ├── plan.js         Pläne erzeugen und abfragen
        ├── supersets.js    Verbinden, Verschieben, Reihenfolge der Sätze
        ├── short-workout.js  Kurzversion: Übungen und Sätze auswählen
        ├── theme.js        Design anwenden, Farben prüfen
        ├── theme-image.js  eigenes Bild aufbereiten, speichern, anzeigen
        ├── backup.js       Datei, Text, Einspielen, Erinnerung
        ├── exercises.js    Zugriff auf die Übungen
        ├── device.js       Ton, Vibration, Bildschirm anlassen
        ├── utils.js        Kleine Helfer
        ├── components/     Muskelkarte, Kurve, Scheiben, Icons, Meldungen
        └── views/          Start, Training, Übungen, Fortschritt, Plan, Design, Figur, Bildausschnitt
```

## Datenmodell

Alles liegt als JSON im `localStorage` unter `gym.v1`. Die Feldnamen sind kurz, weil sie in jedem Datensatz stehen:

```js
{
  v: 2,                          // Version des Datenformats
  plan: {
    tpl: 'ppl', goal: 'hyp', freq: 5,
    days: [{
      id, name: 'Push A', c: 'push',           // c = Farbe: push, pull, legs, full
      ex: [{ id, name, sets: 3, lo: 6, hi: 10, // Wiederholungen von/bis
             rest: 120, step: 2.5,             // Pause in s, Steigerung in kg
             g }]                              // gleiche Gruppe bei Nachbarn = Supersatz
    }]
  },
  logs: [{                       // neuestes Training zuerst
    id, t, end,                  // Beginn und Ende in Millisekunden
    day, name, c,                // day = id des Plan-Tages
    ex: [{ name, sets: [{ w: 60, r: 10, k: 'W' }] }]
  }],                            // k fehlt bei Arbeitssätzen, W = Aufwärmen, D = Dropsatz
  run: null,                     // laufendes Training
  custom: [],                    // eigene Übungen
  notes: {},                     // Notizen, Schlüssel ist der Übungsname
  set: { snd, vib, wl, bar,      // Ton, Vibration, Bildschirm an, Stangengewicht
         skin, fx },             // Design, Comic-Ausruf
  theme: { c, mode, font, scene, x, y, z, tall }, // eigenes Design oder null; x, y, z = Bildausschnitt
  backup: { t, later },          // letztes Backup, Erinnerung verschoben bis
  old: null                      // voriger Plan
}
```

Wer das Format ändert, muss vorhandene Daten in `normalizeState()` in `state.js` umwandeln. Dort läuft auch jedes eingespielte Backup durch.

## Erweitern

### Übung hinzufügen

In `data/exercises.js` eine Zeile in die passende Gruppe setzen:

```
*Bankdrücken (Langhantel)|L
Plank|B|t
```

| Teil | Bedeutung |
|---|---|
| `*` | Grundübung, bekommt andere Sätze und Pausen als Isolationsübungen |
| Gerät | `L` Langhantel, `K` Kurzhantel, `S` SZ-Stange, `M` Maschine, `Z` Kabelzug, `T` Multipresse, `B` Körpergewicht, `H` Kettlebell, `E` Band, `G` Sonstiges |
| Art, optional | `w` Gewicht, `b` Körpergewicht, `a` assistiert, `t` Sekunden, `c` Cardio. Standard ist `b` bei Gerät `B`, sonst `w`. |

Übungen derselben Gruppe gelten beim Tauschen als Alternativen.

> **Bestehende Übungen nicht umbenennen.** Der Verlauf hängt am Namen und wäre sonst nicht mehr zugeordnet.

### Plan-Vorlage hinzufügen

In `data/plans.js` die Tage in `PLAN_DAYS` anlegen und in `PLAN_TEMPLATES` aufnehmen. Die Auswahl in der App entsteht daraus automatisch. Die Übungsnamen müssen genau so in `exercises.js` stehen.

### Button mit Aktion hinzufügen

```js
// in einer Ansicht
`<button class="btn l" data-act="clearNotes">Notizen löschen</button>`

// in actions.js, innerhalb von actions
clearNotes() {
  const before = state.notes;
  state.notes = {};
  save();
  render();
  toast('Notizen gelöscht', () => { state.notes = before; });
},
```

Die Funktion als zweites Argument von `toast()` blendet „Rückgängig“ ein.

### Welt hinzufügen

Alle Einträge benutzen denselben Schlüssel, zum Beispiel `frost`.

1. `data/themes.js`: Tagesfarben, Grundfarben, Schrift, Szene und Ausrufe in `THEMES`. `grim: true` ordnet die Welt unter „Düstere Welten“ ein, `calm: true` unter „Welten ohne Figur“, sonst steht sie oben beim Original.
2. `src/js/components/scenes.js`: Hintergrund in `BACKDROPS`, Platz der Figur in `SPOT`. `var(--f)` ist die Farbe des Trainingstags. Ohne Eintrag in `SPOT` bleibt die Welt ohne Figur, der Hintergrund bekommt dann die Stufe 0–3 und kann sich mit ihr verändern.
3. `src/js/components/heroes.js`: Figur in `HERO_ART`. Bei Welten ohne Figur entfällt dieser Schritt. `build()` legt die Körpermaße je Stufe fest, `SHAPES` enthält jede Körperform schlank und massig. `torso()`, `arms()` und `grips()` zeichnen Rumpf, Arme und Fäuste, die Haltung je Arm ist `down`, `up` oder `hip`. `face()` und `locks()` liefern Gesicht und Haare, `vest()`, `top()`, `belt()` und `strap()` die Kleidung. Aura, Ring und Schwingen der Verwandlungen kommen automatisch dazu.
4. `data/heroes.js`: Name, Geschichte und vier Formen in `HEROES`, bei Welten ohne Figur mit `place: true`. Ab wie vielen Trainings eine Form gilt, steht in `FORM_AT`.

Die Schriftfarbe auf den Tagesfarben berechnet `theme.js` selbst. Bei den Grundfarben auf genug Kontrast achten.

### Farben des Originals ändern

Die Farben der Trainingstage und beide Themen (hell und dunkel) stehen oben in `src/css/base.css`.

## Testen

Automatische Tests liegen dem Repo nicht bei. Vor jeder Veröffentlichung kurz durchspielen:

- [ ] Training starten, Satz abhaken, Pause ablaufen lassen, Seite neu laden: Der Stand bleibt erhalten.
- [ ] Training beenden: Es erscheint unter *Fortschritt*, und beim nächsten Mal stimmt der Vorschlag.
- [ ] Supersatz verbinden und eine Runde trainieren: Pause erst nach der letzten Übung.
- [ ] Design wechseln, eigenes Design mit Bild anlegen, Ausschnitt verschieben, neu laden.
- [ ] Kurzversion starten: Übungen und Sätze entsprechen der Vorschau.
- [ ] Backup-Datei sichern und wieder einspielen.
- [ ] Netzwerk ausschalten und neu laden: Die App startet.
- [ ] Hell und dunkel sowie eine Breite von 320 px ansehen.

## Veröffentlichen

1. In `sw.js` die `VERSION` erhöhen, z. B. `plate-lore-v13` → `plate-lore-v14`. Sonst behalten installierte Apps die alte Fassung.
2. Neue Dateien der App in die Liste `CORE` eintragen, gelöschte entfernen. **Eine Datei, die es nicht gibt, lässt das ganze Update scheitern.** `README.md` und `docs/` gehören nicht hinein.
3. Pushen. GitHub Pages veröffentlicht automatisch.
4. App öffnen, schließen und erneut öffnen: Die neue Version ist aktiv.

## Mitmachen

Fehler und Ideen gern als Issue melden, am besten mit Gerät, Browser und den Schritten bis zum Fehler. Für größere Änderungen bitte zuerst ein Issue öffnen.

**Ideen für später**
- Export als CSV
- Automatische Tests für `stats.js`
- Englische Oberfläche

## Lizenz

Für den Code ist noch keine Lizenz festgelegt. Die Schriften Archivo, Anton, Bangers, Cinzel Decorative, Orbitron und Pirata One stehen unter der SIL Open Font License 1.1, Permanent Marker unter der Apache License 2.0.
