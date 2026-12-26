---
title: "Regeln für Autoren"
description: "Regeln für Änderungen an Smart-Komponenten: Vertragsdateien neu erzeugen, Anfangsansicht aktualisieren und Version erhöhen. Mit Komponentennachweis nach simai.linkage 1.0.0 und Prüfung des Releasepaars."
---

# Regeln für Autoren

Autoren von Smart-Komponenten sind für drei Schritte verantwortlich. Die Releaseprüfung kontrolliert diese Schritte automatisch. Nur wenn sie erfüllt sind, kann das Releasepaar von SIMAI Framework freigegeben werden.

| Was hat geändert? | Was tun? | Was passiert, wenn man es vergisst? |
| :--- | :--- | :--- |
| `component.json`, `examples.json` oder `lang/` | Die Dateien der Komponente erneuern | Die Prüfung der Konstruktion findet die generierte Datei ermittelt, die mit den Quelldateien nicht übereinstimmt, und leitet den Ordner nicht als gültig ab. |
| Art des Komponenten: Vorlage, Stile, Wörter, Symbole | Ein neues Screenshot des Anfangsansichts erstellen | Prüfung der Sichtungen findet einen veralteten Sichtungsergebnis, und der Kandidat für ein Paar wird abgelehnt. |
| jeder Datei eines Komponenten | Seine Version auf `component.json` erhöhen | Die Prüfung des Ausgabes findet bei der gleichen Version einen geänderten Hash und lehnt die Ausgabe ab. |

## Dateien nach einer Vertragsänderung neu erzeugen

Laut der Norm 1.4 erstellt ein Mitarbeiter fünf Komponentenfiles, sowie `rule.js`, `aliases.json`, `smart.manifest.json`, `meta.mjs`, die Studio-Dateien und `probe.json` erzeugt die Generierung (vgl. [Komponentenverzeichnis und Manifest](/de/guide/smart-components/folder/#aufbau-des-komponentenordners)). Nach der Änderung der Quelldateien werden diese erneut generiert in `simai/ui-source`:

```sh
node scripts/generate-component-files.mjs --write --component tree
```

- `--check` vergleicht nur und fällt bei Abweichungen; so prüft das Programm den Vertragstest.
- `--package <Mappe des Pakets>` erledigt das gleiche für die Komponenten des Pakets.
- Generierte Dateien werden manuell nicht bearbeitet: Änderungen verschwinden bei der nächsten Generierung, und vorher wird die Mappe nicht überprüft.

## Momentaufnahme nach einer Änderung der Darstellung erneuern

Anfänglicher Zustand des Komponenten-Elements ist ein Screenshot, der im Browser generiert und gemeinsam mit den Quellcode-Dateien eingereicht wird (vgl. [Erster Frame und Lazy Loading](/de/guide/smart-components/first-paint/#momentaufnahme-beim-build)). Nach jeder Änderung, die das Zeichnen des Komponenten-Elements verändert, wird der Screenshot erneut mit einer Befehl in `simai/ui-source` basierend auf dem aggregierten Ausgabe erzeugt:

```sh
node scripts/snapshot-first-paint.mjs <Baumasse-Ordner> tree
```

- Der Name des Komponentenverzeichnisses am Ende (`tree` für `sf-tree`) beschränkt die Aufnahme auf eine Komponente; ohne ihn werden alle Komponenten aufgenommen.
- `--check` speichert nichts und fällt auf einem veralteten oder fehlenden Screenshot; der Paar-Kandidat startet genau dieses.
- Die neuen und geänderten Dateien `static/` werden gemeinsam mit der Änderung eingestellt.
- Wenn der extrahierte Skelett falsch ist (Zeilen werden durch die Einstellungen wiederholt), schreiben Sie `skeleton.html` und melden Sie es in `presentation.skeleton.file`; es gibt keine anderen Möglichkeiten, den Screenshot zu korrigieren.

## Versionsnummer bei Dateiänderungen erhöhen

Jeder Einheit im SIMAI Framework verfügt über ein Passwort nach dem Standard `simai.linkage` 1.0.0: Code, Version, Hash aller Dateien und ihrer Abhängigkeiten. Bei einem Smart-Komponente wird das Passwort aus `component.json` generiert, es gibt keinen separaten Datei.

- **Die Version folgt den Dateien.** Sobald sich mindestens eine Datei der Komponente ändert, ändert sich ihre Version: Korrektur ohne Änderung des Schnittstells — dritte Ziffer, Hinzufügen, das nichts kaputt macht — zweite Ziffer, Änderung, nach der der Benutzer etwas tun muss — erste Ziffer.
- **Hash-Werte und Abhängigkeiten werden neu berechnet, die Version nie.** Nach Änderung und Anhöhe der Version führen Sie in `simai/ui-source` aus:

  ```sh
  npm run linkage:write
  ```

  `npm run linkage:check` prüft die Passkarten ohne sie zu verändern.
- Die Version wird nicht reduziert, der Code der Einheit ändert sich nicht und wird nicht wiederverwendet. Neubenennung – neuer Code, altes Name mit Datum im Änderungsprotokoll.
- Der Ausgabe, bei der der Hash der Einheit geändert wurde, während die Version unverändert blieb, wird die Prüfung des Ausgabes abgelehnt.

## Zweck dieser Regeln

Jede Paar liefert eine Beschreibung der Einheiten: Code, Version und Hash jeder Einheit. Die Dokumentation, die Bibliothek in Figma und die Projekte protokollieren, mit welcher Version und welchem Hash jede Einheit erstellt wurde, und das Prüfteam aus ui-builder vergleicht diese Aufzeichnung mit der Beschreibung des neuen Releases und gibt für jedes Element an: aktuell, Update verfügbar, Aktion erforderlich, altes Name bis zu einem Datum oder die Einheit existiert nicht mehr. Die Prüfung ist korrekt, solange die Version korrekt den Dateien folgt und der Screenshot der Ansicht entspricht.

## Siehe auch

- [Erster Frame und lazy Loading](/de/guide/smart-components/first-paint/) – Bild, Skelett und Prüfung 24.
- [Prüfungen](/de/guide/smart-components/quality/) – Prüfung 27a „Die Version folgt den Dateien“.
- [Ordner der Komponente und Manifest](/de/guide/smart-components/folder/) – `component.json` und seine Version.
