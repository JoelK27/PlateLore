# Gym-Logbuch

Trainings-Logbuch fürs Fitnessstudio als Web-App. Sätze abhaken, Pause läuft von selbst, und beim nächsten Training schlägt die App das passende Gewicht vor. Sie läuft offline, ohne Konto und ohne Server.

**App öffnen:** https://joelk27.github.io/Platelore

## Funktionen

- **Trainingsplan:** Push/Pull/Beine für 4 bis 6 Trainings pro Woche als Standard, dazu Ober/Unter und Ganzkörper. Ziele: Muskelaufbau, Kraft oder Allgemein fit. Alle Tage und Übungen sind anpassbar.
- **Training:** Satz-Tabelle mit den Werten vom letzten Mal, automatischer Pausen-Timer, Aufwärm- und Dropsätze, Übungstausch, Scheiben pro Seite bei Langhantelübungen und ein Vollbild, in dem ein Tipp irgendwo den Satz abhakt.
- **442 Übungen:** Suche (auch mit gängigen englischen Begriffen), Filter nach Muskelgruppe und Gerät, eigene Übungen und Notizen.
- **Fortschritt:** Kalender, Sätze pro Muskel, bewegtes Gewicht pro Woche, Kurven, Bestleistungen und geschätztes 1RM.
- **Backup:** Plan und Verlauf als Text kopieren und wieder einspielen.

## Auf dem iPhone installieren

1. Die Adresse oben in Safari öffnen.
2. Teilen → „Zum Home-Bildschirm“.
3. Die App danach immer über das Icon starten. Safari und die installierte App haben getrennte Speicher.

Benötigt iOS 17.5 oder neuer.

## So steigert die App das Gewicht

Aufwärmsätze zählen nicht mit.

| Letztes Training | Vorschlag |
|---|---|
| Alle geplanten Sätze am oberen Ende des Wiederholungsbereichs | Gewicht rauf, z. B. +2,5 kg |
| Innerhalb des Bereichs | Gleiches Gewicht, eine Wiederholung mehr |
| Unter dem Bereich | Gleiches Gewicht, Ziel ist das untere Ende |
| Zweimal in Folge unter dem Bereich | Rund 10 % leichter, mindestens ein Gewichtsschritt |

Bei assistierten Übungen ist es umgekehrt: Fortschritt heißt weniger Unterstützung. Der Gewichtsschritt lässt sich pro Übung im Plan einstellen.

Das 1RM wird nach der Epley-Formel geschätzt: `Gewicht × (1 + Wiederholungen / 30)`.

## Daten und Datenschutz

Alles liegt im `localStorage` des Browsers unter dem Schlüssel `gym.v1`. Die App überträgt nichts an einen Server. Wer die Website-Daten löscht, verliert auch den Verlauf. Deshalb ab und zu unter **Plan → Backup kopieren** sichern, besonders vor einem Handywechsel.

## Lokal starten

Es gibt keine Abhängigkeiten und keinen Build-Schritt. Wegen der ES-Module braucht die App aber einen Webserver, ein Doppelklick auf `index.html` reicht nicht.

```bash
cd gym
python -m http.server
```

Danach http://localhost:8000 öffnen.

Der Service Worker liefert auch lokal aus dem Cache. Beim Entwickeln daher in den Browser-Entwicklertools unter *Application → Service Workers* die Option *Bypass for network* einschalten.

## Aufbau

```
gym/
├── index.html             Grundgerüst der Seite
├── manifest.json          Name, Farben und Icons der installierten App
├── sw.js                  Service Worker für den Offline-Betrieb
├── data/
│   ├── exercises.js       Übungen, Geräte, Muskelnamen
│   ├── plans.js           Ziele, Plan-Vorlagen, Gewichtsschritte
│   ├── equipment.js       Einheiten und Hantelscheiben
│   ├── muscle-shapes.js   SVG-Pfade der Muskelkarte
│   └── synonyms.js        Suchbegriffe
├── icons/                 App-Icons
└── src/
    ├── css/
    │   ├── base.css       Farben, Schrift, Grundelemente
    │   ├── start.css      Startseite und Listen
    │   ├── workout.css    Navigation und laufendes Training
    │   └── pages.css      Übungen, Fortschritt, Plan, Blätter
    ├── fonts/             Archivo
    └── js/
        ├── main.js        Einstieg, Ereignisse
        ├── actions.js     Aktionen zu data-act="…"
        ├── render.js      Zeichnet Ansichten und Blätter
        ├── state.js       Zustand, Speichern, Übernahme alter Daten
        ├── stats.js       Auswertung und Gewichtsvorschläge
        ├── plan.js        Pläne erzeugen und abfragen
        ├── exercises.js   Zugriff auf die Übungen
        ├── device.js      Ton, Vibration, Bildschirm anlassen
        ├── utils.js       Kleine Helfer
        ├── components/    Muskelkarte, Kurve, Scheiben, Icons, Meldungen
        └── views/         Start, Training, Übungen, Fortschritt, Plan
```

**Ablauf:** Ein Tipp auf ein Element mit `data-act="name"` ruft `actions.name()` auf. Die Aktion ändert `state` (gespeichert) oder `ui` (nur Oberfläche), ruft bei Bedarf `save()` auf und zeichnet mit `render()` neu.

## Häufige Änderungen

### Übung ergänzen

In `data/exercises.js` eine Zeile in der passenden Gruppe einfügen:

```
*Name der Übung|L
```

- `*` am Anfang markiert eine Grundübung.
- **Gerät:** `L` Langhantel, `K` Kurzhantel, `S` SZ-Stange, `M` Maschine, `Z` Kabelzug, `T` Multipresse, `B` Körpergewicht, `H` Kettlebell, `E` Band, `G` Sonstiges
- **Art (optional, als drittes Feld):** `b` Körpergewicht, `a` assistiert, `t` Sekunden, `c` Cardio. Ohne Angabe gilt Gewicht × Wiederholungen, bei Gerät `B` Körpergewicht.

Übungen derselben Gruppe erscheinen beim Tauschen als direkte Alternativen. Bestehende Namen nicht umbenennen: Der Verlauf ist über den Namen verknüpft.

### Plan-Vorlage ändern

In `data/plans.js`: `PLAN_DAYS` enthält die Trainingstage, `PLAN_TEMPLATES` ihre Reihenfolge und `GOALS` Sätze, Wiederholungen und Pausen. Übungsnamen müssen genau so in `exercises.js` stehen. Bereits angelegte Pläne ändern sich dadurch nicht.

### App umbenennen

Den Namen in `index.html` (`title`, `apple-mobile-web-app-title`), in `manifest.json` (`name`, `short_name`) und in `src/js/views/start.js` anpassen.

## Veröffentlichen

1. In `sw.js` die `VERSION` erhöhen, z. B. von `gym-v3` auf `gym-v4`. Sonst zeigen installierte Apps weiter die alte Fassung.
2. Neue Dateien in `sw.js` in die Liste `CORE` eintragen. Fehlt eine Datei, geht die App offline nicht vollständig. Steht dort eine Datei, die es nicht gibt, schlägt das Update fehl.
3. Änderungen ins Repo laden. GitHub Pages veröffentlicht sie automatisch.
4. Die App einmal öffnen, schließen und erneut öffnen.

## Bekannte Einschränkungen

- Der Pausenton kommt nur, solange die App offen und der Bildschirm an ist.
- Vibration unterstützt Safari auf dem iPhone nicht.
- Daten werden nicht zwischen Geräten synchronisiert. Dafür ist das Backup da.
- Die Gewichtsvorschläge sind eine einfache Rechenregel und kein Ersatz für einen Trainer oder ärztlichen Rat.

## Technik

HTML, CSS und JavaScript ohne Framework. Die Schrift [Archivo](https://fonts.google.com/specimen/Archivo) steht unter der SIL Open Font License 1.1.