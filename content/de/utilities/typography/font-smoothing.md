---
title: "Schriftglättung"
description: "Wählt unter macOS zwischen Graustufenglättung und der vom System vorgegebenen Schriftglättung."
---

# Schriftglättung

Die Klassen steuern die Schriftglättung in Browsern unter macOS. Verwenden Sie `antialiased` für hellen Text auf dunklem Hintergrund. Durch die Graustufenglättung wirkt die Schrift feiner und die Konturen bleiben klar.

## Beispiel

Beide Beispiele zeigen denselben hellen Text auf dunklem Hintergrund. Der Unterschied ist in macOS-Browsern sichtbar. Auf anderen Systemen sehen beide Beispiele gleich aus.

:::example {id="utilities/typography/font-smoothing" label="antialiased und smoothing"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

`antialiased` aktiviert die Graustufenglättung, `smoothing` stellt die Einstellung des Browsers wieder her. Die Einstellung wird vererbt. Setzen Sie die Klasse daher auf einen Container, etwa ein dunkles Panel:

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## Einschränkungen

- `-webkit-font-smoothing` und `-moz-osx-font-smoothing` wirken nur unter macOS. Unter Windows, Linux, iOS und Android ändern die Klassen die Darstellung nicht.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Schriftstärke](/de/utilities/typography/font-weight/)
