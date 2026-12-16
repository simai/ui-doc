---
title: "Fortschrittsbalken"
description: "Stellt einen bekannten Fortschritt von 0 bis 100 Prozent als durchgehenden Balken dar."
---

# Fortschrittsbalken

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.8]{variant=outline scheme=on-surface size=1/2}

Der Balken zeigt an, welcher Anteil eines Vorgangs bereits abgeschlossen ist, etwa bei einem Upload, Import oder einer Prüfung. Für eine Wartezeit unbekannter Dauer verwenden Sie einen [Ladeindikator](/de/smart/feedback/spinner/). Sind grobe Stufen übersichtlicher, verwenden Sie die [Fortschrittsskala](/de/smart/feedback/progress-scale/).

Die Komponente verwendet die Klassen des [klassenbasierten Fortschrittsbalkens](/de/components/feedback/progress-bar/). Sie eignen sich auch für statisches HTML ohne JavaScript.

## Beispiel

:::example {id="smart-components/progress-bar/overview" label="Ladevorgang und Abschluss"}
:::

## Markup

Geben Sie den Prozentwert und einen zugänglichen Namen an:

```html
<sf-progress-bar label="Dateiupload" value="40"></sf-progress-bar>
```

`value` enthält den Fortschritt von 0 bis 100 Prozent. Werte außerhalb des Bereichs werden begrenzt. `label` benennt den Vorgang, `value-text` beschreibt den Wert in Worten.

## Varianten

### Status

`status` • Standardwert leer • [Attributreferenz](#attribute)

Ohne `status` hat der Balken die Primärfarbe des Farbschemas. `neutral` ist grau, wie bei Punkten und Badges. Hinzu kommen `info`, `success`, `warning` und `error`. Die Anwendung setzt den Status bei Abschluss oder Fehler. Für Messwerte ermöglichen `warning-at` und `error-at` feste [Schwellen](#messwert).

:::example {id="smart-components/progress-bar/status" label="Statusfarben"}
:::

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Für die Größen `1/3` und `1/2` ist der Balken 4 px hoch, für `1` (Standard) und `2` 8 px und für `3` 12 px. Die Enden sind rund. Am Smartphone gilt dieselbe Höhe.

:::example {id="smart-components/progress-bar/sizes" label="Balkenhöhe"}
:::

### Position des Werts

`text-position` • Standardwert `none` • [Attributreferenz](#attribute)

`top` stellt Beschriftung und Wert an den Anfang bzw. das Ende einer Zeile über dem Balken. `inline-end` zeigt den Wert am Zeilenende neben dem Balken. `none` (Standard) blendet die Zahl aus.

:::example {id="smart-components/progress-bar/text-position" label="Prozentangabe am Balken"}
:::

### Messwert

`meter`, `warning-at`, `error-at` • [Attributreferenz](#attribute)

Mit `meter` zeigt der Balken eine Menge innerhalb fester Grenzen an, etwa belegten Speicherplatz. Die Darstellung bleibt gleich, Screenreader lesen den Wert als Messwert vor. `warning-at` und `error-at` ändern die Farbe beim Erreichen der jeweiligen Prozentschwelle, beispielsweise Warnung ab 80 % und Fehler ab 95 %. Bei zusätzlichem `status` gilt der schwerwiegendere Zustand.

:::example {id="smart-components/progress-bar/meter" label="Belegter Speicherplatz"}
:::

## Zustände

### Unbekannter Arbeitsumfang

`indeterminate` • [Attributreferenz](#attribute)

Bei `indeterminate` bewegt sich ein Segment entlang der Spur. Es gibt noch keinen Zahlenwert für Screenreader. Sobald der Umfang bekannt ist, entfernt die Seite das Attribut. Derselbe Balken zeigt anschließend den tatsächlichen Anteil.

:::example {id="smart-components/progress-bar/indeterminate" label="Unbekannter Arbeitsumfang"}
:::

### Pause

`paused` • [Attributreferenz](#attribute)

Bei `paused` steht die Arbeit still. Der Balken verwendet die Warnfarbe, und der Screenreader meldet beispielsweise „35 %, pausiert“.

:::example {id="smart-components/progress-bar/states" label="Pause"}
:::

## Verhalten

### Per JavaScript aktualisieren

Ändern Sie `value` während des Vorgangs. Die Komponente aktualisiert die Füllung und `aria-valuenow` ohne vollständiges Neuzeichnen. Wenn erledigte und gesamte Menge bekannt sind, rufen Sie `chunk({done, total})` auf. Der Balken zeigt `done` als prozentualen Anteil an `total` (Standard 100). Lesen Sie den aktuellen Wert aus `value`.

```js
const progress = document.querySelector('sf-progress-bar');
upload.addEventListener('progress', (event) => {
  progress.chunk({done: event.loaded, total: event.total});
});
upload.addEventListener('load', () => {
  progress.setAttribute('status', 'success');
  progress.setAttribute('value-text', 'Dateien hochgeladen');
});
```

Der simulierte Upload im Beispiel sendet wie ein echter Upload die Ereignisse `progress` und `load`. Der Balken erhält den Anteil über `chunk()`.

:::example {id="smart-components/progress-bar/upload" label="Fortschritt beim Hochladen" preview=sandbox}
:::

## Barrierefreiheit

- Mit `meter` erhält der Balken `role="meter"`. Screenreader geben einen Messwert aus.
- Ein Fortschrittsbalken verwendet `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` und den aktuellen Wert in `aria-valuenow`. Geben Sie dem Vorgang mit `label` einen Namen, damit Screenreader den Kontext nennen können.
- `value-text` kann die Zahl ersetzen, etwa durch „3 von 5 Dateien hochgeladen“ oder „Prüfung abgeschlossen“.
- Der Balken erhält keinen Fokus. Screenreader melden nicht jede Änderung. Kündigen Sie Abschluss und Fehler mit einem gesonderten Text mit `role="status"` oder einem [Hinweis](/de/smart/feedback/alert/) an.
- Setzen Sie am wartenden Bereich bis zum Abschluss `aria-busy="true"`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `value` | Zahl | `0` | 0 bis 100; Muster `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `text-position` | Zeichenfolge | `none` | `none`, `top`, `inline-end` | `top` zeigt Beschriftung und Wert oberhalb des Balkens, `inline-end` den Wert am Zeilenende und `none` keine Zahl. Die alten Werte `bottom` und `right` werden bis 2027-01-01 als `top` bzw. `inline-end` gelesen. |
| `status` | Zeichenfolge | leer | leer, `neutral`, `info`, `success`, `warning`, `error` | Verwendet die gemeinsamen Statusfarben. Ohne Wert gilt die Primärfarbe des Farbschemas. `neutral` ist grau wie bei `sf-dot` und `sf-badge`. `info`, `success`, `warning` und `error` haben eigene semantische Farben. Der ältere Wert `primary` entspricht dem Standard. Bei gesetzten Schwellen gilt jeweils der schwerwiegendere Zustand. |
| `warning-at` | Zahl | — | 0 bis 100 | Prozentschwelle, ab der eine Warnung erscheint. Beispiel: 83 % Belegung bei `warning-at="80"`. Ohne Angabe gilt keine Schwelle. |
| `error-at` | Zahl | — | 0 bis 100 | Prozentschwelle für den Fehlerzustand. Wenn beide Schwellen angegeben sind, muss sie höher als `warning-at` liegen. Ohne Angabe gilt keine Fehlerschwelle. |
| `indeterminate` | boolesch | nein | — | Ein bewegtes Segment signalisiert unbekannten Umfang. `aria-valuenow` entfällt. Entfernen Sie das Attribut, sobald ein Wert vorliegt. Bei reduzierter Bewegung bleibt das Segment stehen. |
| `paused` | boolesch | nein | — | Bei tatsächlicher Unterbrechung setzen. Der Balken zeigt eine Warnung, sofern kein Fehlerzustand vorliegt. Ohne eigenes `value-text` ergänzt der Screenreader den Text um „pausiert“ (C34). |
| `meter` | boolesch | nein | — | Kennzeichnet einen Messwert in einem bekannten Bereich, etwa die Speicherbelegung. Die Rolle wechselt zu `meter`, die Darstellung bleibt gleich. Ein Messwert ist stets bestimmt. |
| `inline` | boolesch | nein | — | Kompakter Messwert am Ende einer Einstellungszeile, Tabellenzelle oder Liste (C203, 2026-11-15). Die Spur ist 64 px breit (anpassbar über `--sf-progress-bar-track-size`) und unabhängig von Größe und Dichte 4 px hoch. Der stets sichtbare Wert vor der Spur, etwa „72 %“, verwendet beim Erreichen einer Schwelle die Statusfarbe. `text-position` hat keine Wirkung. Mit `meter` verwenden. Balken in voller Breite folgen C131. |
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
| `getProgress()` | Zahl | Liefert `value` als Zahl. Ohne Attribut wird 0 zurückgegeben. Der Rückgabewert wird nicht begrenzt. |
| `setProgress(nextValue: number\|string)` | Objekt | Setzt `value`. Mit `null` oder `undefined` wird das Attribut entfernt. |
| `setTextPosition(nextValue: string)` | Objekt | Setzt `text-position`. Mit `null` oder `undefined` wird das Attribut entfernt. |

### Ereignisse

Keine komponentenspezifischen Ereignisse. Die gemeinsamen Ereignisse erläutert die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-progress-bar>`, Vertrag `smart.progress-bar` in Version `1.5.8` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: eigenes Szenario dokumentiert und geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Wird als Indikator vorgelesen. Eine Beschriftung oder ein `aria-label` ist erforderlich. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-bar` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-bar` |

## Siehe auch

- [Klassenbasierter Fortschrittsbalken](/de/components/feedback/progress-bar/) für statisches HTML.
- [Fortschrittsskala](/de/smart/feedback/progress-scale/) mit zehn Segmenten.
- [Ladeindikator](/de/smart/feedback/spinner/) bei unbekanntem Fortschritt.
- Rezept: [Erste Schritte](/de/recipes/progress/onboarding-checklist/).
