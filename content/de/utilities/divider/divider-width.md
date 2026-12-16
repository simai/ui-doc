---
title: "Breite der Trennlinie"
description: "Zeichnet Linien zwischen benachbarten Elementen einer Liste oder Reihe und legt deren Dicke fest."
---

# Breite der Trennlinie

Die Klassen `divider-y-{n}` und `divider-x-{n}` werden auf den Container angewendet und ziehen eine Linie zwischen seinen Nachfolgern: `divider-y-*` – zwischen den Elementen in der Spalte, `divider-x-*` – zwischen den Elementen in der Zeile. Verwenden Sie sie für Listen, Menüs und Reihen von Schaltflächen, um einer Einzelkomponente manuell eine Rahmenlinie nicht zu verpassen.

## Beispiel

### Zwischen den Elementen einer Spalte

Zu jeder Liste steht eine Dicke-Klasse auf dem Container; die Farbe bestimmt `divider-outline`.

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### Zwischen den Elementen der Zeile

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### Umgekehrter Reihenfolge

Im Container mit umgekehrter Reihenfolge (`flex-col-reverse`) steht die Linie nicht an der richtigen Seite: über dem oberen Punkt gibt es eine zusätzliche Linie. `divider-y-reverse` verschiebt die Linien auf die andere Seite der Punkte.

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## Anwendung

### Skala

| Klasse | Dicke bei `1rem = 16px` |
| :--- | :--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px |
| `divider-y-3`, `divider-x-3` | 4px |
| `divider-y-4`, `divider-x-4` | 8px |

### Wohin steht die Linie?

Eine Linie ist der Rahmen jedes sichtbaren Nachfolgers außer des ersten: die obere Linie bei `divider-y-*`, am Anfang der Zeile bei `divider-x-*`. Nachfolger, die durch das Attribut `hidden` versteckt sind, werden übersprungen. Ab `divider-y-reverse` und `divider-x-reverse` beginnt die Linie von der anderen Seite – von unten oder am Ende der Zeile.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Profil</li>
  <li class="p-y-2">Benachrichtigungen</li>
  <li class="p-y-2">Sicherheit</li>
</ul>
```

### Farbe und Stil

Ohne Farbe der Klasse nimmt die Linie die Farbe des Textes. Die Farbe wird durch die Klassen [Färbung des Trennzeichens](/de/utilities/divider/divider-color/), Art der Linie – [Stil des Trennzeichens](/de/utilities/divider/divider-style/) festgelegt.

Jedem Klassen hat ein zweites Name mit `divide-` anstelle von `divider-`: `divide-y-1` – das ist dasselbe wie `divider-y-1`. In der Annotation schreiben Sie `divider-`.

### Klassen des Kerns divider und divider-none

Zwei Klassen schalten die Trennungen zwischen den Punkten ein und aus, ohne dass separate Klassen für Dicke und Farbe existieren. Wie die Skalenklassen werden sie auf den Container gestellt und wirken auf alle sichtbaren Nachfolger außer dem ersten.

| Klasse | CSS für die Einträge nach dem ersten |
| :--- | :--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

`divider` gibt einer Fläche eine Linie mit einer Pixeldicke in der Farbe des Randes. `divider-none` entfernt die Dicke der Punktrahmen und entfernt die Trennlinien. Diese Klassen verfügen über keinen Präfix für die Bildschirmbreite und den Zustand.

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">Profil</li>
  <li class="p-y-2">Benachrichtigungen</li>
</ul>
```

## Einschränkungen

- `divider-y-0` und `divider-x-0` in der Ausgabe zeichnen die Mittelstärke des Browser-Frames (etwa 3px), nicht deren Entfernung: Ein Wert ohne Einheit ist nicht geeignet für die Rahmenstärke. Um die Linien zu entfernen, setzen Sie `divider-none`.
- Die Klasse `divider` aus dem Kern umgibt alle Seiten jedes Punktes, außer dem ersten, mit einem Rand von 1px. Für eine Linie nehmen Sie entweder `divider-y-1` oder `divider-x-1` mit der Farbklasse nur zwischen den Punkten.
- Die Linie nimmt einen Platz ein: Sie fällt in ihre Maße.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Farbe des Trennzeichens](/de/utilities/divider/divider-color/)
- [Style des Trennzeichens](/de/utilities/divider/divider-style/)
- [Transparenz des Trennzeichens](/de/utilities/divider/divider-opacity/)
- [Grenzendiene](/de/utilities/border/border-width/)
