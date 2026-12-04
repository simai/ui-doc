---
title: "Fortschrittsring"
description: "Stellen Sie den erledigten Anteil als Ring in der Größe eines Bedienelements dar. Dafür genügen CSS-Klassen."
profile: reference
---

# Fortschrittsring

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

Ein Fortschrittsring zeigt Werte von 0 bis 100 in der Größe eines Bedienelements, etwa in einer Werkzeugleiste, in einer Listenzeile oder um einen Avatar. Eine CSS-Variable am Block bestimmt den Wert, ein Skript ist nicht erforderlich. Für dynamische Werte eignet sich der [Smart-Fortschrittsring](/de/smart/feedback/progress-ring/): Er erzeugt dasselbe HTML und verwaltet Wert, Rolle und Namen. Für längere Aufgaben im Seiteninhalt eignet sich ein [Fortschrittsbalken](/de/components/feedback/progress-bar/).

## Beispiel

:::example {id="components/progress-ring/basic" label="Fortschrittsring mit Prozentangabe"}
:::

## HTML-Struktur

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="Dateiupload"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62&nbsp;%</span>
</div>
```

- `sf-progress-ring` definiert den Ring-Rahmen. Setzt `--sf-progress-ring--value` auf eine Zahl von 0 bis 100.
- `sf-progress-ring-indicator` zeichnet den Track und füllt ihn. Geben Sie ihm die Rolle, den Wert und den zugänglichen Namen für Bildschirmleser.
- `sf-progress-ring-content` hält einen Prozentsatz oder ein Bild in der Mitte. Verstecken Sie den Prozentsatz von Bildschirmlesern, weil der Ring bereits seinen Wert ankündigt. Setzen Sie einen nicht brechenden Raum vor dem Prozentzeichen, wie in 62 %.
- Wenden Sie `sf-progress-ring-content--long` auf einen Vier-Zeichen-Wert wie z.B. -100 %-- an, um die Textgröße um einen Schritt zu reduzieren.
- Wenn sich der Wert ändert, aktualisieren Sie sowohl die Variable als auch `aria-valuenow` auf der Seite.

## Varianten

### Größe

`sf-progress-ring--size-1/4` ... `sf-progress-ring--size-3` • [Klassenreferenz](#css-klassen)

Die Größenschritte folgen der Avatarskala. Bei jedem Schritt nimmt der Ring den gleichen Rahmen wie der entsprechende Avatar ein und richtet sich in einer Reihe an einen Avatar oder Symbolknopf. Das Zentrum zeigt den Prozentsatz bei der Größe `2` und größer an. Bei kleineren Größen bleibt er leer und der zugängliche Name des Rings vermittelt den Wert.

:::example {id="components/progress-ring/sizes" label="Sechs Größenstufen"}
:::

### Status

`sf-progress-ring--neutral`, `--info`, `--success`, `--warning`, `--error` • [Klassenreferenz](#css-klassen)

Status färbt die Füllung mit der freigegebenen Statuspalette. Ohne Status verwendet die Füllung die primäre Themenfarbe. Setzen Sie Schwellenwerte wie     .Warnung bei 80% . Der Ring zieht nicht den Status aus dem Wert ab.

:::example {id="components/progress-ring/status" label="Ohne Status und mit fünf Statusvarianten"}
:::

## Zustände

### Unbekannter Wert

`sf-progress-ring--indeterminate` • [Klassenreferenz](#css-klassen)

Während der Bruch komplett unbekannt ist, bewegt sich ein Spinnerbogen um die Spur. Omit `aria-valuenow` und der Prozentsatz in der Mitte. Mit reduzierter Bewegung aktiviert, stoppt der Bogen und der Ring zeigt eine stationäre getönte Spur.

:::example {id="components/progress-ring/indeterminate" label="Bericht wird erstellt"}
:::

## Verwendung

### Avatar zwischen anderen Elementen

Ein Ring um einen Avatar kann die Quotennutzung oder Profilvervollständigung anzeigen, ohne das Bild zu verschieben. Wählen Sie einen Avatar einer Größe kleiner als der Ring (`sf-avatar--size-1` innerhalb eines `2` Rings), um das Zentrum mit einem 2 px Spalt zur Linie zu füllen. Für eine begrenzte Menge wie Speicher verwendet, setzen Sie die Rolle auf `meter`. Verwenden Sie `progressbar` für Aufgabenfortschritt.

:::example {id="components/progress-ring/avatar" label="Avatar und reservierter Platz"}
:::

## Barrierefreiheit

- Weisen Sie `sf-progress-ring-indicator` die Rolle `progressbar` für einen Aufgabenfortschritt oder `meter` für einen Messwert innerhalb fester Grenzen zu. Setzen Sie `aria-valuemin="0"`, `aria-valuemax="100"` und für den aktuellen Wert `aria-valuenow`. Solange der Wert unbekannt ist, lassen Sie `aria-valuenow` weg.
- Name – dein Teil: `aria-label` („Datei hochladen“) oder `aria-labelledby` auf die sichtbare Beschriftung. Der Text der Werte („3 von 5 Dateien“) wird mit `aria-valuetext` festgelegt.
- Verstecken Sie den Prozentsatz in der Mitte mit `aria-hidden="true"`, so dass Bildschirmleser den Wert nur einmal ankündigen.
- Vervollständigung oder Fehler separat mit Text in einer `role="status"`-Region bekanntgeben. Bildschirmleser geben nicht jede Wertänderung bekannt.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-progress-ring` |
| Bestandteile | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| Modifikatoren | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| Größen | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-progress-ring`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-progress-ring-size` | Ringmaße. Wenn der Ring nicht eingestellt ist, entspricht er der Kontrollhöhe für seine Größe. | `var(--sf-ui-1--control-height)` (abhängig von Größe) |
| `--sf-progress-ring-line-width` | Linienstärke. Der einheitenlose Wert 0 ist zulässig. | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | Abstand zwischen der Linie und dem mittig platzierten Inhalt. Der einheitenlose Wert 0 ist zulässig. | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | Füllen Sie Farbe. Wenn ein Status nicht eingestellt ist, liefert er seine eigene Farbe. | `var(--sf-primary)` (abhängig von Status) |
| `--sf-progress-ring-track-color` | Verfolgen Sie unter der Füllung. | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | Prozent in der Mitte. | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-progress-ring`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-progress-ring--content-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-ring .sf-progress-ring-content`: `calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))` | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--point-inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator`: `calc(
      (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) - var(--sf-progress-ring--gap))
      - (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2
    )` | `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## Siehe auch

- [Fortschrittsring intelligente Komponente](/de/smart/feedback/progress-ring/)
- [Fortschrittsbalken](/de/components/feedback/progress-bar/)
- [Spinner](/de/components/feedback/spinner/)
- [Avatare](/de/components/content/avatars/)
