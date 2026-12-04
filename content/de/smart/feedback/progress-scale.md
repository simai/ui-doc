---
title: "Fortschrittsskala"
description: "Zeigt den erledigten Anteil in zehn Segmenten oder einen erreichten Stand auf einer Skala mit zwei bis zehn Stufen."
---

# Fortschrittsskala

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

Die Skala zeigt einen bekannten Fortschritt in zehn Segmenten. Mit `steps` stellt sie zwei bis zehn Stufen dar. Verwenden Sie sie, wenn grobe Schritte besser lesbar sind als einzelne Prozentpunkte, etwa für die Profilvollständigkeit, Vorbereitungsschritte oder belegten Speicherplatz. Für einen kontinuierlichen Upload eignet sich ein [Fortschrittsbalken](/de/smart/feedback/progress-bar/).

Die Komponente basiert auf der [klassenbasierten Fortschrittsskala](/de/components/feedback/progress-scale/). Die Klassen können auch in statischem HTML ohne JavaScript verwendet werden.

## Beispiel

:::example {id="smart-components/progress-scale/overview" label="Profil und Speicherplatz"}
:::

## Markup

Geben Sie der Skala einen Wert und einen zugänglichen Namen:

```html
<sf-progress-scale label="Profilvollständigkeit" value="40"></sf-progress-scale>
```

`value` ist der Prozentwert von 0 bis 100. Werte außerhalb des Bereichs werden auf die nächste Grenze begrenzt. Die Anzahl ausgefüllter Segmente wird abgerundet: Bei 41 % sind vier der zehn Segmente gefüllt, bei 50 % fünf. Beschriftung und `aria-valuenow` geben den exakten Wert an.

## Varianten

### Wert anzeigen

`show-text` • [Attributreferenz](#attribute)

`show-text` zeigt standardmäßig die Prozentzahl an. Mit `show-text="false"` erscheint nur die Skala.

:::example {id="smart-components/progress-scale/show-text" label="Mit und ohne Prozentangabe"}
:::

### Status

`status` • [Attributreferenz](#attribute)

`status` kennzeichnet die Bedeutung durch `neutral` (grau), `info`, `success`, `warning` oder `error`. Ohne Status verwendet die Skala die Primärfarbe. Die Anwendung legt mit `warning-at` und `error-at` prozentuale Schwellen fest. Bei `warning-at="80"` zeigt ein zu 83 % belegter Datenträger eine Warnung.

:::example {id="smart-components/progress-scale/status" label="Statusfarben"}
:::

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

`size` wählt die Stufe `1/3`, `1/2`, `1`, `2` oder `3`.

:::example {id="smart-components/progress-scale/sizes" label="Größen der Skala"}
:::

### In einer Textzeile

`line` • [Attributreferenz](#attribute)

In einer Tabellenzelle oder Feldzeile sorgt `line` (`1/2`, `1`, `2`) dafür, dass Skala und Wert in eine Textzeile der entsprechenden Formulargröße passen.

:::example {id="smart-components/progress-scale/line" label="Skala in einer Textzeile"}
:::

### Stufen

`steps` • [Attributreferenz](#attribute)

`steps` legt zwei bis zehn Segmente fest. Bei `steps="5"` und `value="80"` leuchten vier Segmente. Am Zeilenende und für Screenreader lautet der Wert „4 von 5“. Die Stufe wird abgerundet. Mit `value-text` können Sie sie benennen, etwa „Gut“ für die Passwortstärke.

:::example {id="smart-components/progress-scale/level" label="Skala mit fünf Stufen"}
:::

## Verhalten

### Per JavaScript aktualisieren

Ändern Sie `value`, um die Skala ohne vollständiges Neuzeichnen zu aktualisieren. Der aktuelle Wert steht in derselben Eigenschaft.

:::example {id="smart-components/progress-scale/steps" label="Profilschritte" preview=sandbox}
:::

## Barrierefreiheit

- Die Skala hat die Rolle `progressbar` mit dem Bereich 0 bis 100. Benennen Sie mit `label`, was gemessen wird.
- Mit `value-text` können Sie die Zahl erläutern, etwa „90 % belegt, 2 GB frei“.
- Ergänzen Sie die Statusfarbe um einen Hinweis in `value-text` oder als benachbarten Text.
- Die Skala erhält keinen Fokus und kündigt Wertänderungen nicht von selbst an. Wichtige Übergänge wie den Abschluss melden Sie separat mit `role="status"`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `line` | Zeichenfolge | leer | leer, `1/2`, `1`, `2` | Begrenzt die Höhe auf eine Textzeile der entsprechenden Größe. So werden Tabellenzellen und Feldzeilen nicht höher. |
| `value` | Zahl | `0` | 0 bis 100; Muster `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `steps` | Zahl | — | 2 bis 10 | Zeigt zwei bis zehn Stufen an (C185 (5)). Die Zahl gefüllter Segmente wird abgerundet. Bei 80 % und fünf Stufen sind vier Segmente gefüllt. Ohne Angabe erscheinen zehn Segmente mit Prozentangabe darunter. Mit Stufen zeigt das Zeilenende „4 von 5“ oder den Text aus `value-text`; `aria-valuenow` und `aria-valuemax` zählen Stufen. |
| `show-text` | boolesch | ja | — | Zeigt den Wert als Text an. |
| `status` | Zeichenfolge | leer | leer, `neutral`, `info`, `success`, `warning`, `error` | Verwendet die gemeinsamen Statusfarben. Ohne Wert gilt die Primärfarbe des Farbschemas. `neutral` ist grau wie bei `sf-dot` und `sf-badge`. `info`, `success`, `warning` und `error` haben eigene semantische Farben. Der ältere Wert `primary` entspricht dem Standard. Bei gesetzten Schwellen gilt jeweils der schwerwiegendere Zustand. |
| `warning-at` | Zahl | — | 0 bis 100 | Prozentschwelle, ab der eine Warnung erscheint. Beispiel: 83 % Belegung bei `warning-at="80"`. Ohne Angabe gilt keine Schwelle. |
| `error-at` | Zahl | — | 0 bis 100 | Prozentschwelle für den Fehlerzustand. Wenn beide Schwellen angegeben sind, muss sie höher als `warning-at` liegen. Ohne Angabe gilt keine Fehlerschwelle. |
| `meter` | boolesch | nein | — | Kennzeichnet einen Messwert in einem bekannten Bereich, etwa die Speicherbelegung. Die Rolle wechselt zu `meter`, die Darstellung bleibt gleich. Ein Messwert ist stets bestimmt. |
| `label` | Zeichenfolge | leer | — | Zugänglicher Name des Indikators. |
| `value-text` | Zeichenfolge | leer | — | Wert in Worten für Screenreader. |
| `aria-label` | Zeichenfolge | leer | — | — |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `chunk(args: object)` | Objekt | Setzt den erledigten Anteil aus `done` und `total` (Standard 100). |
| `getProgress()` | Zahl | Liefert den Zahlenwert im Bereich 0 bis 100. Ungültige Werte ergeben 0. |
| `setProgress(nextValue: number\|string)` | Objekt | Setzt `value`. Mit `null` oder `undefined` wird das Attribut entfernt. |

### Ereignisse

Keine komponentenspezifischen Ereignisse. Die gemeinsamen Ereignisse erläutert die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-progress-scale>`, Vertrag `smart.progress-scale` in Version `1.5.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: eigenes Szenario dokumentiert und geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Wird als Indikator vorgelesen. Eine Beschriftung oder ein `aria-label` ist erforderlich. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-scale` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-scale` |

## Siehe auch

- [Klassenbasierte Fortschrittsskala](/de/components/feedback/progress-scale/) für statisches Markup.
- [Fortschrittsbalken](/de/smart/feedback/progress-bar/) für eine durchgehende Füllung.
