---
title: "Darstellungseinstellungen"
description: "Mit SF.displaySettings übernimmt jede Seite der Website die persönlichen Einstellungen für Textgröße, Farbschema, Abstände, Bilder und Bewegung."
---

# Darstellungseinstellungen

Besucher können größere Schrift, andere Farben, weitere Abstände oder eine Darstellung ohne Bilder oder Animationen wählen. `SF.displaySettings` speichert ihre Auswahl lokal im Browser. Sie gilt auf jeder Seite der Website, auch wenn dort kein Einstellungsdialog vorhanden ist. Diese Einstellungen werden nicht an den Server gesendet.

## Aufruf

```js
SF.displaySettings.write({textScale: 150, scheme: 'black-on-white'});
const now = SF.displaySettings.current();                // das, was aktuell angezeigt wird
const stop = SF.displaySettings.subscribe((settings) => redraw(settings));
SF.displaySettings.reset();                              // normale Website-Version
```

| API-Element | Wirkung |
| :--- | :--- |
| `read()` | Die Auswahl des Benutzers aus dem Browser; falls er nicht vorhanden ist, das, was auf der Seite angezeigt wird. |
| `current()` | Die aktuellen Einstellungen werden aus den Attributen `<html>` gelesen. |
| `write(settings)` | Speichert die Auswahl im Browser und zeigt sie sofort an. Ungültige Felder und Werte werden verworfen. |
| `reset()` | Gibt die normale Ansicht der Website zurück und löscht die Auswahl. |
| `subscribe(listener)` | Aktiviert `listener(settings)`, wenn die Auswahl geändert wurde, einschließlich einer Änderung in einer anderen Registerkarte der Website. Gibt die Abmeldungsfunktion zurück. |
| `reducedMotion()` | `true`, falls die Bewegung verlangt, das Gerät oder eine Person an dieser Stelle zu entfernen. |
| `forcedColors()` | `true`, falls die Farben vom System festgelegt sind (kontrastreiche Themen von Windows). |
| `installSkipLink(doc?)` | Setzt einen Link „Zum Inhalt springen“, falls er noch nicht vorhanden ist. |
| `storageKey` | Schlüssel des Browser-Speicherorts: `sf-display-settings`. |
| `schemes`, `textScales`, `defaults` | Erlaubte Schemata, Textgrößenstufen und Standardwerte. |

## Felder

| Feld | Werte | Attribut `<html>` |
| :--- | :--- | :--- |
| `scheme` | `''` (Farben der Website), `black-on-white`, `white-on-black`, `yellow-on-black`, `blue-on-sky`, `brown-on-cream` | `data-sf-scheme` |
| `textScale` | `100`, `125`, `150`, `175`, `200` — Prozente vom Textgröße des Browser | `data-sf-text-scale` |
| `textSpacing` | `normal`, `wide` | `data-sf-text-spacing` |
| `images` | `colour`, `grey`, `hide` | `data-sf-images` |
| `motion` | `system`, `reduce` | `data-sf-motion` |
| `font` | `site`, `sans`, `serif` | `data-sf-font` |
| `links` | `site`, `underline` | `data-sf-links` |

Das Standardwert-Attribut wird nicht gesetzt. Attribute lesen die Stile des Kerns, weshalb die Seite, die der Server übermittelt hat, bereits mit dem Attribut `<html>` bei der ersten Darstellung angezeigt wird; der Browser-Auswahl ist dies stärker.

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Die Schaltflächen speichern die Auswahl über `write()`, „Normale Version“ löst `reset()` aus, die Zeile unter dem Text zeigt `current()` an und der Protokoll zeigt die Aufrufe von `subscribe` an. Im Beispielrahmen ist kein Browser-Speicher vorhanden, daher bleibt die Auswahl bis zur Neuladung des Browsers.

:::example {id="guide/functions/display-settings" label="Anzeigeeinstellungen aus dem Skript" preview=sandbox log_console=true}
:::

## Sonderfälle

- Das Kernmodul stellt den Link „Zum Inhalt springen“ an erster Stelle in `<body>` auf jeder Seite bereit, sofern eine Hauptbereichszone vorhanden ist und dieser Link auf der Seite nicht bereits vorhanden ist. `<html data-sf-skip-link="off">` entfernt ihn.
- Wenn das Browser-Speicherung nicht verfügbar ist, bleibt die Auswahl, solange der Benutzer die Seite nicht verlässt.
- Vorherige Namen der Versionsstrukturen für Personen mit Sehstörungen (`white`, `black`, `yellow`, `blue`, `green`) werden als nächstliegende neue bis zum 01.01.2027 interpretiert und werden in `SF.deprecations` angegeben.
- Einstellungen bedeuten nicht, dass die Website einem bestimmten Zugänglichkeitsstandard entspricht.

## Siehe auch

- [Zugänglichkeit](/de/guide/accessibility/) – was das SIMAI Framework für Sie erledigt, Standards und Einstellungsleiste für die Anzeige.
- [Ansichts-Einstellungen](/de/guide/functions/person/preferences/) – Ansicht der Tabelle oder Liste speichern.
