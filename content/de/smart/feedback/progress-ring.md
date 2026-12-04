---
title: "Fortschrittsring"
description: "Zeigt einen bekannten Anteil als Ring in Bedienelementgröße, etwa in einer Werkzeugleiste, in einer Zeile oder um einen Avatar."
---

# Fortschrittsring

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

Der Ring zeigt Werte von 0 bis 100 an und passt in eine Werkzeugleiste oder Seitenleiste oder um einen Avatar. Für einen längeren Vorgang im Hauptteil der Seite eignet sich ein [Fortschrittsbalken](/de/smart/feedback/progress-bar/). Ist nur bekannt, dass ein Vorgang läuft, verwenden Sie einen [Ladeindikator](/de/smart/feedback/spinner/).

Die Komponente verwendet die Klassen des [klassenbasierten Fortschrittsrings](/de/components/feedback/progress-ring/). Mit diesen Klassen können Sie den Ring auch in statischem HTML ohne JavaScript darstellen.

## Beispiel

:::example {id="smart-components/progress-ring/overview" label="Dateiupload"}
:::

## Markup

Geben Sie am Element `<sf-progress-ring>` einen Wert in `value` und einen zugänglichen Namen in `label` an.

```html
<sf-progress-ring label="Dateiupload" value="62"></sf-progress-ring>
```

- `value` ist der Prozentsatz von 0 bis 100. Werte außerhalb des Bereichs werden auf die nächste Grenze begrenzt.
- `label` benennt den Vorgang. Fehlt es, wird das `aria-label` am Element verwendet.
- `value-text` ersetzt den vorgelesenen Prozentsatz durch Worte, etwa „3 von 5 Dateien“.
- `show-text` zeigt die Prozentangabe ab Größe `2` in der Mitte an. Bis Größe `1` erscheint der Wert als dunkler Tooltip beim Überfahren, etwa „62 %“. Screenreader lesen ihn aus `aria-valuenow` und `aria-valuetext`. Für einen Wert mit vier Zeichen wie „100%“ sinkt die Schriftgröße um eine Stufe. Bei Größe `2` in einem kompakten Bereich auf einem breiten Bildschirm wechselt dieser Wert in den Tooltip.
- Der Slot `content` belegt die Mitte anstelle der Prozentangabe. Für Linie und Abstand sind jeweils 2 px vorgesehen, damit das Bild nicht an die Linie stößt. Ein Avatar passt eine Stufe kleiner genau hinein, etwa Größe `1/2` in Ringgröße `1` oder Größe `1` in Ringgröße `2`.

## Varianten

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Die gebräuchlichen Größenstufen sind `1/2`, `1` (Standard) und `2`. Der Ring nimmt auf jeder Stufe genauso viel Platz ein wie eine Symbolschaltfläche oder ein Avatar derselben Größe und passt in dieselbe Zeile.

:::example {id="smart-components/progress-ring/sizes" label="Drei Größenstufen"}
:::

### Status

`status` • Standardwert `neutral` • [Attributreferenz](#attribute)

Mit `status` wählen Sie `neutral`, `info`, `success`, `warning` oder `error`. Die Anwendung bestimmt, welche Werte eine Warnung rechtfertigen, etwa ab 80 %, und kann den Status entsprechend setzen.

:::example {id="smart-components/progress-ring/statuses" label="Fünf Statuswerte"}
:::

### Fortschritt und Messwert

`meter` • [Attributreferenz](#attribute)

Mit `meter` zeigt der Ring eine Menge innerhalb bekannter Grenzen, etwa den verbrauchten Anteil eines Kontingents. Die Rolle wechselt von `progressbar` zu `meter`.

:::example {id="smart-components/progress-ring/meter" label="Kontingent und Avatar"}
:::

## Zustände

### Unbekannter Wert

`indeterminate` • [Attributreferenz](#attribute)

Bei `indeterminate` läuft ein Bogen über den Ring. Der Vorgang ist aktiv, ein Anteil wird noch nicht angesagt.

:::example {id="smart-components/progress-ring/indeterminate" label="Vorbereitung mit unbekanntem Anteil"}
:::

## Verhalten

### Wert per JavaScript setzen

Ändert sich `value`, aktualisiert der Ring Füllung und `aria-valuenow`. `chunk({done, total})` berechnet den Prozentsatz von `done` an `total` (Standardwert
100) und meldet `applied` oder `refused`.

```js
const ring = document.querySelector('sf-progress-ring');
for (const [index, file] of files.entries()) {
  await upload(file);
  ring.chunk({done: index + 1, total: files.length});
}
ring.setAttribute('status', 'success');
ring.setAttribute('value-text', 'Dateien hochgeladen');
```

:::example {id="smart-components/progress-ring/upload" label="Dateien nacheinander hochladen" preview=sandbox}
:::

### Ring um ein Bild

Der Ring trägt Rolle und Wert. Der Avatar bleibt als Inhalt des Slots daneben im zugänglichen Baum und behält seinen eigenen Namen. Befindet sich der Ring in einer Schaltfläche, geben Sie der Schaltfläche einen Namen, der auch den Messwert enthält.

```html
<button type="button" class="account" aria-label="Anna Kim, 62 % des Kontingents belegt">
  <sf-progress-ring value="62" meter label="Belegt">
    <sf-avatar slot="content" size="1/2" text="AK"></sf-avatar>
  </sf-progress-ring>
</button>
```

### Ohne JavaScript

Für statische Werte können Sie dieselben Klassen verwenden, mit denen die Komponente den Ring vor dem Laden des Skripts zeichnet. Der Container `sf-progress-ring` erhält die Größe über `sf-progress-ring--size-*`, den Status über `sf-progress-ring--success`, `--warning`, `--error` oder `--info` und den Prozentwert von 0 bis 100 über `--sf-progress-ring--value`. Im Inneren steht `sf-progress-ring-indicator` mit der Rolle `progressbar` und dem Wert für Screenreader. Ein optionales `sf-progress-ring-content` zeigt den sichtbaren, für Screenreader ausgeblendeten Text. `sf-progress-ring--indeterminate` zeigt einen unbestimmten Ladezustand.

```html
<div class="sf-progress-ring sf-progress-ring--size-1" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-valuemin="0"
        aria-valuemax="100" aria-valuenow="62" aria-label="Dateiupload"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62%</span>
</div>
```

Beim klassenbasierten Ring müssen Sie die CSS-Variable und `aria-valuenow` selbst aktualisieren. Für veränderliche Werte bietet sich `<sf-progress-ring>` an.

:::example {id="smart-components/progress-ring/static" label="Ring mit CSS-Klassen"}
:::

### Darstellung

Über `--sf-progress-ring-size`, `--sf-progress-ring-line-width` (2 px), `--sf-progress-ring-gap` (2 px), `--sf-progress-ring-fill-color`, `--sf-progress-ring-track-color` und `--sf-progress-ring-color` (Textfarbe) passen Sie den Ring an. Linie und Abstand können 0 betragen. Die Füllung geht fließend zum nächsten Wert über. Bei reduzierter Bewegung entfallen sowohl der Übergang als auch die Bewegung des unbestimmten Ladebogens.

## Barrierefreiheit

- Der Ring hat die Rolle `progressbar` oder mit `meter` die Rolle `meter`. Die Grenzen sind `aria-valuemin="0"` und `aria-valuemax="100"`. `aria-valuenow` gibt den aktuellen Wert an und entfällt bei `indeterminate`.
- `label` benennt den Vorgang. Screenreader lesen `value-text` anstelle des Prozentsatzes vor.
- Der Ring selbst erhält keinen Fokus und verarbeitet keine Tastatureingaben. In einer Schaltfläche vergibt die Schaltfläche den Namen.
- Melden Sie den Abschluss oder einen Fehler mit einem Text mit `role="status"` oder einem [Hinweis](/de/smart/feedback/alert/). Screenreader sagen nicht jede Wertänderung an.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | Entspricht dem Rahmen eines Avatars gleicher Stufe. Von `1/4` bis `3` sind das auf breiten Bildschirmen 16/24/32/40/48/56 px, auf Smartphones 16/20/28/36/44/52 px und in kompakten Bereichen 16/20/24/32/40/48 px. Ein um eine Stufe kleinerer Avatar passt auf breiten Bildschirmen ab `1/3` hinein, sonst ab `1/2`. Bei kompakter Größe `1/3` misst der Ring 20 px und die Mitte 12 px. Für `1/4` gibt es keine kleinere Avatarstufe. Stufe `3` dient auch als Ring für einen seitenfüllenden Leerzustand. |
| `value` | Zahl | `0` | 0 bis 100; Muster `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | Prozentwert zwischen 0 und 100. Werte außerhalb dieses Bereichs werden auf die nächste Grenze begrenzt. |
| `status` | Zeichenfolge | leer | leer, `neutral`, `info`, `success`, `warning`, `error` | Verwendet die gemeinsamen Statusfarben. Ohne Wert gilt die Primärfarbe des Farbschemas. `neutral` ist grau wie bei `sf-dot` und `sf-badge`. `info`, `success`, `warning` und `error` haben eigene semantische Farben. Der ältere Wert `primary` entspricht dem Standard. Bei gesetzten Schwellen gilt jeweils der schwerwiegendere Zustand. |
| `warning-at` | Zahl | — | 0 bis 100 | Prozentschwelle, ab der eine Warnung erscheint. Beispiel: 83 % Belegung bei `warning-at="80"`. Ohne Angabe gilt keine Schwelle. |
| `error-at` | Zahl | — | 0 bis 100 | Prozentschwelle für den Fehlerzustand. Wenn beide Schwellen angegeben sind, muss sie höher als `warning-at` liegen. Ohne Angabe gilt keine Fehlerschwelle. |
| `indeterminate` | boolesch | nein | — | Zeigt bei unbekanntem Wert einen umlaufenden Bogen ohne Zahl. |
| `meter` | boolesch | nein | — | Kennzeichnet einen Messwert in einem bekannten Bereich, etwa die Speicherbelegung. Die Rolle wechselt zu `meter`, die Darstellung bleibt gleich. Ein Messwert ist stets bestimmt. |
| `show-text` | boolesch | nein | — | Zeigt die Prozentangabe ab Größe `2` in der Mitte, bei kleineren Größen im Tooltip. Bei `2` und `3` verwendet „100%“ die nächstkleinere Schriftstufe. Bei `2` in kompakten Bereichen auf breiten Bildschirmen steht „100%“ im Tooltip. Inhalte im Slot ersetzen die Prozentangabe in der Mitte. |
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
| `chunk(args: object)` | Objekt | Akzeptiert `chunk({done, total})` oder `chunk(done, total)`. Setzt `value` auf den prozentualen Anteil von `done` an `total` (Standard 100). |

### Ereignisse

Keine komponentenspezifischen Ereignisse. Die gemeinsamen Ereignisse erläutert die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-progress-ring>`, Vertrag `smart.progress-ring` in Version `1.8.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: eigenes Szenario dokumentiert und geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Wird als Indikator vorgelesen. Eine Beschriftung oder ein `aria-label` ist erforderlich. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-ring` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-ring` |

## Siehe auch

- [Fortschrittsbalken](/de/smart/feedback/progress-bar/) für längere Vorgänge im Seiteninhalt.
- [Fortschrittsskala](/de/smart/feedback/progress-scale/) für grobe Schritte.
- [Ladeindikator](/de/smart/feedback/spinner/) bei unbekanntem Anteil und begrenztem Platz.
- Rezept: [Dateiupload mit Fortschrittsanzeige](/de/recipes/progress/file-upload-progress/).
