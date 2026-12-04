---
title: "Lebenszyklus von Änderungen"
description: "Öffentliche Namen im Framework werden vor ihrer Entfernung als veraltet gekennzeichnet. Das gilt für Attribute, Werte, Ereignisse, Klassen, Tokens, Hilfsklassen, Einstellungen, Eigenschaften und Komponenten."
---

# Lebenszyklus von Änderungen

Öffentliche Namen im Framework werden vor ihrer Entfernung als veraltet gekennzeichnet. Das gilt für Attribute, Werte, Ereignisse, Klassen, Tokens, Hilfsklassen, Einstellungen, Eigenschaften und Komponenten. Jede Änderung erhält einen Journaleintrag. Der bisherige Name funktioniert während einer Übergangsfrist weiter. Der Entfernungstermin steht von Anfang an fest. Hier erfahren Sie, wie das Verfahren funktioniert. Die Umsetzung im Projekt beschreibt [Ein Projekt aktualisieren](/de/guide/connection/updating/#ein-projekt-aktualisieren).

Die Regeln stehen in `contracts/lifecycle-policy.json` und im Standard `simai.change-lifecycle` im Repository `ui-source`.

## Entfernung nach Kalender

Veraltete Namen werden **nach Kalender** entfernt. Bereits am Tag der Abkündigung steht das Entfernungsdatum fest. Projekte wissen damit, bis wann sie auf den kanonischen Namen umstellen müssen.

## Zwei Phasen

1. **Kompatibilität** (`compat`). Der alte Name funktioniert über einen Alias weiter. Im Journal stehen der Ersatzname und der Entfernungstermin. Die Dokumentation verwendet in Beispielen den kanonischen Namen. Die Referenzseite der Komponente führt frühere Namen in einer eigenen Tabelle auf. Liest die Komponente auf einer laufenden Seite einen Namen über seinen Alias, erscheint er in `SF.deprecations`. Die Konsole gibt standardmäßig keine Warnung aus (siehe [Veraltete Namen auf einer laufenden Seite](#veraltete-namen-auf-einer-laufenden-seite)).
2. **Entfernt** (`removed`). Die Distribution enthält keinen Code mehr für den früheren Namen. Er wird weder gelesen noch in `SF.deprecations` erfasst. Der Journaleintrag bleibt dauerhaft erhalten, damit sich auch Projekte mit beliebig alten Releases aktualisieren lassen.

## Zeitplan

Die **Bereinigung** findet am ersten Tag jedes Monats statt.
- Ein Name entfällt bei der **ersten Bereinigung, die mindestens 30 Tage nach seiner Abkündigung liegt**.
- Die Frist lässt sich **einmal um höchstens 30 Tage verlängern**. Der Antrag muss vor Ablauf begründen, welches Produkt den Namen noch benötigt und wann es umstellt.
- **Sieben Tage** vor der Bereinigung warnen die Framework-Prüfungen vor fälligen Einträgen. Die Prüfung läuft weiter.

Beispiel: Ein Name wurde am 9. Oktober abgekündigt. Die 30 Tage enden am 8. November. Der nächste Monatserste ist der **1. Dezember**. Ein am 30. September abgekündigter Name entfällt am 1. November.

Enthält das Journal einen Eintrag in der Kompatibilitätsphase mit überschrittenem Entfernungstermin, ist die Veröffentlichung eines Releases gesperrt. Damit bleibt ein alter Name höchstens bis zum angekündigten Termin in der Distribution.

## Änderungsjournal

Das **Änderungsjournal** ist die maschinenlesbare Datei `contracts/changes/journal.json` im öffentlichen Repository [`simai/ui-source`](https://github.com/simai/ui-source) (Format `simai.change-journal`). Die Distribution `ui` enthält das Journal nicht. In `ui-source` liegt auch das Werkzeug `sf-upgrade` (siehe [Das Werkzeug `sf-upgrade`](/de/guide/connection/updating/#das-werkzeug-sf-upgrade)). Das Journal ist das vollständige Verzeichnis der Änderungen, die Anpassungen am Projekt erfordern. Neue Einträge kommen hinzu, bestehende bleiben erhalten.

Die Datei enthält ein JSON-Objekt mit drei Feldern: Formatbezeichnung, Verweis auf die Lebenszyklusregeln und Liste der Einträge.

```json
{
  "schema": "simai.change-journal",
  "schema_version": 1,
  "policy": "contracts/lifecycle-policy.json",
  "records": [
    {"id": "attribute-type-to-appearance", "stage": "compat", "…": "…"}
  ]
}
```

Ein Skript liest die Einträge aus `records`. Die einzelnen Felder beantworten folgende Fragen:

| Feld | Frage |
| :--- | :--- |
| `id`, `summary`, `recorded_on` | Was hat sich geändert, warum und wann wurde die Änderung eingetragen? |
| `kind` | Gegenstand: `attribute` – Attribut, `value` – Wert, `event` – Ereignis, `class` – Klasse, `token` – Token, `utility` – Hilfsklasse, `option` – Einstellung, `property` – Eigenschaft, `component` – Komponente, `behaviour` – Verhalten, `format` – Datenformatname, `global` – Name in `window.SF`. |
| `items` | Früherer Name (`from`), Ersatz (`to`) und betroffene Komponente (`component`). Ohne `component` gilt der Eintrag für alle Komponenten. |
| `deprecated_on`, `remove_after` | Datum der Abkündigung und Entfernungstermin. Eine Releasenummer fehlt bewusst: Der Eintrag gilt für jedes Release, dessen Quelljournal ihn enthält (siehe `build_inputs.source.commit` im Release-Eintrag). |
| `stage` | `compat` oder `removed` |
| `rewrite` | Ist eine automatische Ersetzung möglich (`rename-attribute`, `rename-value`, `rename-event`, `rename-class` …, `replace-component`), ist Handarbeit erforderlich (`manual`) oder entfällt die Ersetzung (`none`)? |
| `examples`, `manual` | Beispiel vor und nach der Umstellung sowie Anweisungen für manuelle Änderungen |
| `extended_to`, `extension_reason` | Gegebenenfalls gewährte Fristverlängerung |
| `removed_on`, `removed_in_pair` | Zeitpunkt und Release der Entfernung |

Gekürzter Beispieleintrag mit nur einer Komponente unter `items`:

```json
{
  "id": "attribute-type-to-appearance",
  "stage": "compat",
  "kind": "attribute",
  "items": [{"component": "sf-button", "from": "type", "to": "appearance"}],
  "deprecated_on": "2026-10-09",
  "remove_after": "2026-12-01",
  "rewrite": "rename-attribute",
  "examples": {
    "before": "<sf-button type=\"outline\">",
    "after": "<sf-button appearance=\"outline\">"
  }
}
```

Der Eintrag nennt die Möglichkeit zur automatischen Ersetzung (`rewrite`), den letzten Gültigkeitstermin (`remove_after`) und ein Beispiel für den korrekten Code (`examples`). Wie das Werkzeug den Eintrag verarbeitet, zeigt [Beispiel: Einen Journaleintrag anwenden](/de/guide/connection/updating/#beispiel-einen-journaleintrag-anwenden).

Das Journal ändert sich monatlich. Die aktuelle Liste steht daher direkt in der Journaldatei.

## Veraltete Namen auf einer laufenden Seite

Smart-Komponenten erfassen veraltete Attribute und Werte, die sie über einen Alias lesen. Die Liste lässt sich direkt im Browser abrufen:

```js
SF.deprecations.list();
```

Jede Zeile nennt Komponente, Art (Attribut oder Wert), alten und kanonischen Namen sowie die Anzahl der Vorkommen. Die Konsole bleibt standardmäßig still. Für sofortige Warnungen ergänzen Sie das Attribut am Wurzelelement:

```html
<html data-sf-deprecations="warn">
```

Alternativ führen Sie `SF.deprecations.warn = true` aus.

Beachten Sie den Umfang der Liste:

- Das Objekt `SF.deprecations` steht unmittelbar nach `core.js` zur Verfügung, auch ohne Smart-Elemente. Es füllt sich, sobald Smart-Komponenten alte Namen lesen.
- Es enthält nur Attribute und Attributwerte, die Smart-Komponenten verarbeiten.
- Es erfasst nur Namen, die eine Komponente über einen Alias liest. Manche früheren Namen verarbeitet die Komponente selbst. Sie erscheinen auch mit `data-sf-deprecations="warn"` nicht, beispielsweise `scheme` mit einem Statuswort bei `sf-badge`. Die Spalte „Status“ in der Tabelle der früheren Namen auf der jeweiligen Komponentenseite nennt die erfassten Namen. Auch bei leerer Liste können weitere alte Namen auf der Seite vorkommen. Diese findet nur die vollständige Prüfung mit `sf-upgrade`.
- Veraltete Klassen, Hilfsklassen, Tokens und Ereignisnamen findet nur `sf-upgrade` im Quelltext des Projekts (siehe [Das Werkzeug `sf-upgrade`](/de/guide/connection/updating/#das-werkzeug-sf-upgrade)). Der Eintrag `token-heading-font-unused` entfernt beispielsweise nach dem 1. Dezember 2026 die Variablen `--sf-heading--font-family`, `--sf-heading--font-weight` und `--sf-heading--font-style` aus dem Kern. Keine Regel liest sie. Für Schriftfamilie und Schriftstärke von Überschriften (`h1`–`h6`, `sf-h-1`…`sf-h-6`) verwenden Sie `--sf-heading--family` und `--sf-heading--weight`, für große Titel `sf-display-*` die Variablen `--sf-display--family` und `--sf-display--weight`. Alternativ verwenden Sie eine eigene Klasse an der Überschrift. Übertragen Sie die Werte manuell in die neuen Variablen und löschen Sie die alten aus dem Projekttheme (siehe [Alle Variablen](/de/guide/colour/all-tokens/)).
