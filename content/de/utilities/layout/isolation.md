---
title: "Stapelkontext"
description: "Erzeugt einen eigenen Stapelkontext, damit sich Farben innerhalb der Gruppe nicht mit dem äußeren Hintergrund mischen."
---

# Stapelkontext

Die Klasse `isolate` setzt `isolation: isolate`. Das Element bildet einen eigenen Stapelkontext, in dem seine Nachfahren Farben mischen und sich auf der Achse `z` überlagern können. Kombinieren Sie die Klasse mit [`mix-blend-*`](/de/utilities/filters/mix-blend-mode/), um die Farbmischung auf eine Gruppe zu begrenzen oder zu verhindern, dass `z-index` ihrer Nachfahren mit Ebenen außerhalb der Gruppe konkurriert.

## Beispiel

In beiden Beispielen liegt ein Block mit `mix-blend-multiply` innerhalb einer Gruppe auf farbigem Hintergrund. Über jedem Beispiel steht die Klasse der Gruppe. Ohne eigenen Stapelkontext vermischt sich die Farbe mit dem äußeren Hintergrund. Mit `isolate` bleibt die Mischung auf die Gruppe beschränkt.

:::example {id="utilities/layout/isolation" label="isolation-auto und isolate"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:isolate`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

### Farbmischung begrenzen

Setzen Sie `isolate` auf das nächste gemeinsame Elternelement der zu mischenden Ebenen. Innerhalb der Gruppe mischen sich die Ebenen weiterhin miteinander. Der Hintergrund außerhalb der Gruppe bleibt unverändert.

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">Nur innerhalb der Gruppe mischen</div>
  </div>
</div>
```

### z-index begrenzen

Innerhalb eines Elements mit `isolate` werden die [`z-index`](/de/utilities/layout/z-index/)-Werte nur unter seinen Nachfahren verglichen. Eine Ebene in einer Karte mit `isolate` erscheint selbst mit einem höheren `z-index` nicht über dem positionierten Kopfbereich der Seite.

### Standardverhalten wiederherstellen

`isolation-auto` stellt den Standardwert wieder her, bei Bedarf erst ab einem bestimmten Breakpoint:

```html
<div class="isolate md:isolation-auto"></div>
```

## Einschränkungen

- Auch andere Eigenschaften erzeugen einen Stapelkontext, etwa `opacity` kleiner als 1, `transform`, `filter` oder `position` mit `z-index`. Ein auf diese Weise entstandener Stapelkontext bleibt bei `isolation-auto` erhalten.
- `auto` ist ein Alias für `isolation-auto`. Verwenden Sie vorzugsweise `isolation-auto`, da die Kurzform die betroffene Eigenschaft nicht erkennen lässt.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Farbmischung](/de/utilities/filters/mix-blend-mode/)
- [Stapelreihenfolge mit z-index](/de/utilities/layout/z-index/)
