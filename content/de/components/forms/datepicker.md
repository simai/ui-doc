---
title: "Datumsauswahl"
description: "Gestalten Sie die Kalenderansicht mit Tagen, ausgewähltem Datum, Zeiträumen, Monaten und Jahren."
profile: reference
---

# Datumsauswahl

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

Der Kalender zeigt die Tage eines Monats, ein ausgewähltes Datum oder einen Zeitraum. Die CSS-Klassen liefern die Darstellung für eigenes oder serverseitig erzeugtes HTML. Monatswechsel, Datumsauswahl und Tastaturbedienung übernimmt der [Smart-Kalender](/de/smart/forms/datepicker/), der dieselbe Oberfläche erzeugt.

## Beispiel

:::example {id="components/datepicker/overview" label="Monat mit ausgewähltem Tag"}
:::

## HTML-Struktur

`sf-datepicker` enthält die Kopfzeile `sf-datepicker-top`, die Wochentagszeile `sf-datepicker-row` mit `sf-datepicker-weekday` sowie `sf-datepicker-main` mit der Tageszeile `sf-datepicker-row`.

- `sf-datepicker` bietet der Kalenderoberfläche einen erhöhten Hintergrund, Schatten, abgerundete Ecken und Platz für sieben Tage. Geben Sie ihm `role="group"` und ein `aria-label`, die den Monat benennen.
- `sf-datepicker-top` mit den `grid items-cross-center` Utilities teilt den Header in drei Spalten auf: einen vorherigen Button, `sf-datepicker-period` mit dem Monatsnamen und einen nächsten Button. Verwenden Sie `sf-icon-button--size-1/2` für die Pfeile, wie in der Smart Date Picker, um den Header in der gleichen Höhe wie eine Reihe von Tagen zu halten.
- Tage der Woche — `sf-datepicker-weekday` in der Zeile `grid grid-col-7`; verbergen Sie die Zeile für assistive Technologien: Die vollständige Datum wird von der Tageskennung angezeigt.
- Tag – `<button type="button" class="sf-datepicker-day">` mit der Zahl in `sf-datepicker-day-date` und voller Datum in `aria-label`.
- Um einen Monat oder ein Jahr auszuwählen, legen Sie `sf-datepicker-context` mit `sf-datepicker-text` Tasten über die Tage.

## Varianten

### Darstellung eines Tages

`sf-datepicker-day-off` Farben Wochenende Zahlen, während sie wählbar. `sf-datepicker-another-month` dims benachbarten Monat Daten in den ersten und letzten Wochen. Verwenden Sie `sf-datepicker-day-info` unter der Zahl für ein kurzes Etikett wie verfügbare Plätze, Ereignisanzahl oder Preis. Verwenden Sie `sf-datepicker-day-special` für einen Punkt unter einem Urlaub oder einem Tag mit einer Veranstaltung.

:::example {id="components/datepicker/day-kinds" label="Darstellung eines Tages"}
:::

### Monats- und Jahreszellen

`sf-datepicker-text` ist eine Monats- oder Jahreszelle für die Auswahl ohne Tagesansicht. Die Zellen unterstützen dieselben Zustände wie Tageszellen, darunter `active`, `disabled` und die Bereichsklassen `sf-datepicker-text-start`, `sf-datepicker-text-selected` sowie `sf-datepicker-text-end`. Damit der Auswahlstreifen durchgehend bleibt, verwenden Sie ein Raster ohne Zwischenräume (`grid grid-col-3` ohne `gap-*`). Jede Zelle des Bereichs erhält `aria-pressed="true"`, auch eine mittlere Zelle.

:::example {id="components/datepicker/text-cells" label="Monats- und Jahreszellen"}
:::

## Zustände

Die Zustände der Tage werden durch Klassen und das native Attribut `disabled` an der Schaltfläche festgelegt. Hover- und Druckzustand erscheinen automatisch.

### Ausgewählt

Klasse `active` füllt den Tag mit dem Hauptfarbton, einschließlich Feiertage. Melden Sie die Auswahl entweder in `aria-pressed="true"` oder in `aria-label`.

:::example {id="components/datepicker/state-active" label="Ausgewählter Tag"}
:::

### Zeitraum

Verwenden Sie `sf-datepicker-day-start` am ersten Tag, `sf-datepicker-day-selected` an den Tagen dazwischen und `sf-datepicker-day-end` am letzten Tag. Die Endpunkte verwenden die primäre Füllung und runden ihre äußeren Enden. Innentage verwenden eine leichtere Füllung.

:::example {id="components/datepicker/state-range" label="Zeitraum vom 14. bis 18. September"}
:::

### Deaktiviert

Das native `disabled` Attribut oder die `disabled` Klasse dimmt die Tageszahl und das Etikett. Ein behindertes Wochenende verliert seine Wochenendfarbe. Native `disabled` entfernt auch den Tag von der Fokus-Ordnung.

:::example {id="components/datepicker/state-disabled" label="Nicht verfügbare Tage"}
:::

### Fokus

Beim Taste-Wechsel erhält der Fokus ein Fokusring über `:focus-visible`. Im Beispiel wird der Fokus mit der Klasse `focus-visible` dargestellt, die vom CSS-Component gleichwertig mit `:focus-visible` gelesen wird.

:::example {id="components/datepicker/state-focus" label="Tag mit Tastaturfokus"}
:::

## Barrierefreiheit

- Der Tagesknopf benötigt eine vollständige Datum in `aria-label`: „15 September 2026“. Die Zahl ohne Monat und Jahr wird der Screenreader ohne Kontext aussprechen.
- Vermittelt Auswahl, Datumsbereiche, Wochenenden und deaktivierte Zustände durch `aria-pressed`, `disabled` und Text in `aria-label` sowie Farbe. In statischen klassenbasierten Markup ist ein Tag ein Knopf mit `aria-pressed`. Der [smart date picker](/de/smart/forms/datepicker/) verwendet eine Tabelle mit `role="grid"`. Jeder Tag hat `role="gridcell"` und `aria-selected` und heute `aria-current="date"`.
- Markieren Sie heute mit `aria-current="date"` oder der `sf-datepicker-day-today` Klasse. Der Kalender zeichnet eine Grenze um ihn herum.
- Tastaturnavigation zwischen den Tagen (Pfeiltasten, Home, End, Monatssprung) bieten die Klassen nicht: Sie wird vom Smart Datepicker oder deinem Code bereitgestellt.
- In erzwungenen Farben verwenden ausgewählte und deaktivierte Tage Systemfarben.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-datepicker` |
| Bestandteile | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| Modifikatoren | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-datepicker`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-datepicker-background-color` | Fläche für den Kalender und seine Monats- und Jahreslisten. | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | Anzahl der Tage in Ruhe. Angrenzender Monat, Wochenende, deaktiviert, und ausgewählte Tage verwenden ihre eigenen Farben. | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | Ausgewählter Tag und Endpunkt des ausgewählten Bereichs. | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | Nummer an einem ausgewählten Tag. | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | Innentage des ausgewählten Bereichs. | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | Wochentagsnamen über dem Raster. | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | Rolle des Feiertags im Kalender: Der Feiertag wird in der Farbpalette rot dargestellt, nicht als Fehler. Ein Tag des nächsten oder vorherigen Monats nimmt 80 % davon an. | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-datepicker`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-datepicker--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-surface-place, var(--sf-surface-popup))` | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `none` | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-bottom` |
| `--sf-datepicker--padding-left` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-top` |
| `--sf-datepicker-another-month--opacity` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)`: `1` | `opacity` |
| `--sf-datepicker-context--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker .sf-datepicker-context`: `var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))` | `background` |
| `--sf-datepicker-day--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-start-start-radius` |
| `--sf-datepicker-day--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-ui-2--control-height)` | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-datepicker-day-color, var(--sf-on-surface))` | `color` |
| `--sf-datepicker-day-date--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-date--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--size)` | `font-size` |
| `--sf-datepicker-day-date--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-date--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--height)` | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-datepicker-day-info--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-info--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-datepicker-day-info--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-info--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-datepicker-day-mark--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-primary)` | `color` |
| `--sf-datepicker-day-mark--size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-a6)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after`: `var(--sf-space-1/4)` | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker .sf-datepicker-main`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-presets--inline-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker.sf-datepicker--presets`: `calc(var(--sf-ui-1--control-height) * 5)` | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker .sf-datepicker-row`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-text`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-datepicker-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker-text`: `var(--sf-on-surface)` | `color` |
| `--sf-datepicker-top--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker .sf-datepicker-top`: `var(--sf-surface-popup)` | `background-color` |
| `--sf-datepicker-top--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-top` |
| `--sf-datepicker-weekday--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off`: `var(--sf-datepicker--day-off-color)` | `color` |

## Siehe auch

- [Date Picker Smart-Komponente](/de/smart/forms/datepicker/)
