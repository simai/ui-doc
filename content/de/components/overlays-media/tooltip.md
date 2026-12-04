---
title: "Tooltip"
description: "Zeigen Sie einen kurzen Hinweis, wenn ein Element den Tastaturfokus erhält oder der Mauszeiger darüber steht."
profile: reference
---

# Tooltip

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

Ein Tooltip erklärt ein Element kurz, wenn der Mauszeiger darüber steht oder es den Tastaturfokus erhält. Platzieren Sie für die Bedienung notwendige Informationen direkt auf der Seite: Auf Touchscreens erscheint der Tooltip erst nach längerem Drücken.

## Beispiel

Führen Sie den Mauszeiger über die Schaltfläche oder verwenden Sie die Tastenkombination Tab, um darauf zu navigieren. Die Hinweise bleibt sichtbar, solange der Mauszeiger über der Schaltfläche liegt, und schließt sich mit Escape ohne den Fokus zu verschieben.

:::example {id="components/tooltip/overview" label="Tooltip an einer Schaltfläche"}
:::

## HTML-Struktur

Der Wrapper `sf-tooltip-anchor` enthält das Auslöseelement und die Tooltip-Fläche `sf-tooltip`. Darin liegen `sf-tooltip-content` und `sf-tooltip-wrap` mit `sf-tooltip-text` und `sf-tooltip-supporting-text`. Den Abschluss bildet die Spitze `sf-tooltip-tail`.

- Verwenden Sie ein natives fokussierbares Element wie einen Button, Link oder Eingabe als Auslöser. Auf einer intelligenten Komponente wie `<sf-button-icon>` gilt die Beschreibung für das benutzerdefinierte Element selbst und nicht für den inneren Knopf. Verwenden Sie einen klassenbasierten `sf-icon-button` für einen Tooltip-Trigger. Setzen Sie sein `data-tooltip` Attribut auf die Oberfläche . `id` oder lassen Sie `data-tooltip` leer, um die Oberfläche in der gleichen Verpackung zu verwenden.
- Legen Sie die Erscheinungsbild, Größe und Pfeilposition auf der Oberfläche fest. Das `hidden` Attribut versteckt es, bis es sich zuerst öffnet.
- Verwenden Sie `sf-tooltip-text` für den Haupttext und `sf-tooltip-supporting-text` für die Erklärung. Legen Sie eine Tastenkombination nach dem Etikett in `sf-tooltip-text`, mit `<kbd class="sf-kbd--group sf-tooltip-shortcut">` mit einem `<kbd>` pro Taste. Bildschirmleser ignorieren `sf-tooltip-tail`.
- Die Hinweise mit dem Namen der Schaltfläche brauchen nicht geschrieben zu werden: die Smart-Button [`<sf-button-icon>`](/de/smart/actions/icon-buttons/) zeigt ihren Namen selbst.
- Eine Oberfläche ohne Wrapper oder Trigger bleibt sichtbar und hat keine automatische Positionierung. Komponenten, die die Sichtbarkeit selbst verwalten, wie z.B. der [range slider](/de/components/forms/range-slider/), verwenden sie auf diese Weise.

## Varianten

### Darstellung

`sf-tooltip--dark`, `sf-tooltip--light` • [Bezugsklasse](#css-klassen)

`sf-tooltip--dark` bietet eine kontrastreiche dunkle Oberfläche vor jedem Hintergrund. `sf-tooltip--light` bietet eine erhöhte Lichtfläche ohne Rand. Beide verwenden einen Popup-Schatten, der von der Oberfläche und dem Schwanz geteilt wird. Ein schlichtes `.sf-tooltip` verwendet das dunkle Aussehen.

:::example {id="components/tooltip/appearances" label="Tooltip-Varianten"}
:::

Tooltips haben eine feste Größe: Schrift und Zeilenhöhe betragen 12/16 px, die Innenabstände 4 × 8 px. Da sie kurze Hinweise enthalten, wachsen sie auch bei großen Schaltflächen, Feldern oder Symbolen nicht mit. Die früheren Klassen `sf-tooltip--size-*` haben keine Wirkung und können im HTML stehen bleiben.

### Position des Pfeils

`sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-none` • [Klassenreferenz](#css-klassen)

Standardmäßig hat der Hinweis keinen Pfeil und erscheint 4 px unter dem Auslöser. Nahe dem unteren Fensterrand wechselt er nach oben. Soll ein Pfeil erscheinen, setzen Sie die entsprechende Klasse. Zwischen Pfeilspitze und Auslöser bleiben 4 px Abstand. Ein Pfeil an der Unterseite (`sf-tooltip--arrow-bottom-*`) platziert den Hinweis oberhalb des Auslösers, ein Pfeil an der Oberseite (`sf-tooltip--arrow-top-*`) darunter. `sf-tooltip--arrow-inline-end` platziert ihn vor dem Auslöser, `sf-tooltip--arrow-inline-start` dahinter. Die Endungen `center`, `inline-start` und `inline-end` richten ihn an der Mitte, dem Anfang oder dem Ende des Auslösers aus und berücksichtigen die Schreibrichtung. `sf-tooltip--arrow-none` entfernt den Pfeil. Fehlt auf der vorgesehenen Seite Platz, wechseln Hinweis und Pfeil auf die gegenüberliegende Seite. Die physischen Varianten `left`, `right`, `top-left`, `top-right`, `bottom-left` und `bottom-right` bleiben unabhängig von der Schreibrichtung gleich.

:::example {id="components/tooltip/arrows" label="Pfeilpositionen"}
:::

### Langer Text

Kurze Tooltips passen zu ihrem Text. Längere sind durch `--sf-tooltip--max-inline-size` begrenzt. Ein Tooltips hat insgesamt höchstens zwei Zeilen. Haupt- oder Unterstützungstext allein wird nach der zweiten Zeile geclippt. Wenn beide vorhanden sind, erhält jede Zeile eine Zeile. Eine längere Tooltipsprotokollierung protokolliert eine Warnung einmal pro Seite. Legen Sie längere Erklärungen in einer Fragezeichenhilfesteuerung ([`sf-help-mark`](/de/smart/feedback/help-mark/)) neben dem Element.

:::example {id="components/tooltip/wrapping" label="Tooltip mit langem Text"}
:::

## Barrierefreiheit

- Das Script gibt der Oberfläche `role="tooltip"` und fügt seine `id` an den Trigger an. `aria-describedby` behält alle vorhandenen Beschreibungen. Der Tooltip ergänzt den Namen des Triggers. Geben Sie einem Icon-Button einen Namen mit `aria-label` an. Wenn der Tooltip nur den Namen wiederholt, wird er von `aria-describedby` weggelassen, so dass Bildschirmleser den Namen einmal ankündigen.
- Die Tooltip öffnet sich nach einer halben Sekunde auf dem Hover und sofort auf der Tastatur Fokus. Nach dem ersten Tooltip öffnet sich die benachbarte Tooltip ohne Verzögerung. Die Tooltip bleibt offen, während der Zeiger ist über ihm. Drücken Escape schließt es und lässt Fokus auf den Auslöser.
- Auf Touchscreens erscheint der Tooltip nach einer halben Sekunde Gedrückthalten. Er bleibt sichtbar, solange der Finger auf dem Bildschirm liegt, und danach weitere 1,5 Sekunden. Langes Drücken aktiviert die Schaltfläche nicht. Ein kurzes Antippen aktiviert sie wie gewohnt.
- Halten Sie Links, Buttons und Felder aus Tooltips heraus. Verwenden Sie einen Dialog oder ein Popover für interaktive Inhalte.
- Vom Trigger aus `aria-expanded` und `aria-haspopup` weglassen. Ein Tooltip ist eher eine Beschreibung als ein benutzergesteuertes Popup.

## JavaScript

Das Komponenten-Skript findet `[data-tooltip]` Trigger bei Seitenlast und später in Markup hinzugefügt. Neue Tooltips funktionieren ohne Initialisierungsaufruf. Das gemeinsam genutzte Positioniermodul Framework®s hält jedes Tooltip beim Scrollen und Resizing an seinem Trigger verankert. Die Komponente sendet keine Ereignisse aus.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-tooltip` |
| Bestandteile | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| Modifikatoren | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-tooltip`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-tooltip-background-color` | Füllen Sie Farbe für die Oberfläche und den Schwanz. | `var(--sf-surface-inverse)` (abhängig von Darstellung) |
| `--sf-tooltip-color` | Farbe des Haupt- und Begleittextes. | `var(--sf-on-surface-inverse)` (abhängig von Darstellung) |
| `--sf-tooltip-border-color` | Randfarbe für beide Erscheinungen. Das dunkle Erscheinungsbild zeichnet einen Rand nur, wenn eine Breite eingestellt ist. | `var(--sf-outline-variant)` (abhängig von Darstellung) |
| `--sf-tooltip-border-width` | Randbreite auf allen Seiten. Das helle Aussehen hat eine dünne Linie. Das dunkle Aussehen hat keine Grenze, bis eine Breite eingestellt ist. | `0` (abhängig von Darstellung) |
| `--sf-tooltip-radius` | Eckenradius. | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | Padding vor und nach dem Text auf der Inline-Achse. | `var(--sf-a8)` (abhängig von Größe) |
| `--sf-tooltip-padding-block` | Padding über und unter dem Text. | `var(--sf-a4)` (abhängig von Größe) |
| `--sf-tooltip-gap` | Abstand zwischen Haupt- und Begleittext. | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-tooltip`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip--dark .sf-tooltip-content`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-supporting-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-tooltip-tail--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip--dark .sf-tooltip-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-wrap--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-wrap`: `transparent` | `background-color` |
| `--sf-tooltip-wrap--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tooltip .sf-tooltip-wrap`: `var(--sf-tooltip-gap, var(--sf-space-1/4))` | `gap` |

## Siehe auch

- [Tooltip smart component](/de/smart/feedback/tooltip/)
