---
title: "Sichtbarkeit beim Drucken"
description: "Macht ein Element im Drucklayout sichtbar oder unsichtbar. Die Bildschirmansicht bleibt erhalten."
---

# Sichtbarkeit beim Drucken

`print-invisible` und `print-visible` setzen die Eigenschaft `visibility` nur beim Drucken. Damit können Sie etwa Menüs, Schaltflächen oder Hinweise auf Papier unsichtbar machen, ohne die übrigen Elemente zu verschieben.

## Beispiel

### Ausblenden und Platz freihalten

Auf dem Bildschirm sind alle Elemente sichtbar. Öffnen Sie die Druckvorschau (`Ctrl`+`P` oder `Cmd`+`P`). Im ersten Beispiel verschwindet das zweite Element mit `print-invisible`. Sein Platz bleibt frei. Im zweiten verschwindet der Rahmen mit `print-invisible`. Nur das untergeordnete Element mit `print-visible` bleibt sichtbar.

:::example {id="utilities/print/display-visibility" label="print-invisible und print-visible"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `print-visible` | `beim Drucken: visibility: visible` | — |
| `print-hidden` | `beim Drucken: display: none` | — |
| `print-invisible` | `beim Drucken: visibility: hidden` | — |
| `print-only` | `am Bildschirm: display: none` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Im Ausdruck ausblenden

`print-hidden` macht ein Element und seine Nachfahren im Ausdruck unsichtbar. `print-visible-none` ist ein weiterer Name für `print-invisible` und hat dieselbe Wirkung.

```html
<header>
  <nav class="print-hidden">Seitennavigation</nav>
</header>
```

### Untergeordnetes Element im Ausdruck sichtbar machen

`print-visible` macht einen Nachfahren des mit `print-invisible` ausgeblendeten Blocks wieder sichtbar. Nur dieser Nachfahre erscheint im Ausdruck.

```html
<aside class="print-invisible">
  <p>Hinweis für die Bildschirmansicht</p>
  <p class="print-visible">Angaben für den Ausdruck</p>
</aside>
```

## Einschränkungen

- Ein unsichtbares Element behält seinen Platz auf der Seite. Die Klassen derselben Familie für `display` (`print-block` und weitere) blenden das Element hingegen bereits am Bildschirm aus. Siehe [Elemente im Drucklayout anzeigen](/de/utilities/print/display-print/).
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Elemente im Drucklayout anzeigen](/de/utilities/print/display-print/)
- [Sichtbarkeit eines Elements](/de/utilities/layout/visibility/)
