---
title: "Gestaltung mehrzeiliger Inline-Elemente"
description: "Legt fest, ob Hintergrund, Rahmen, Innenabstand und Ecken eines Inline-Elements über alle Zeilen hinweg oder für jede Zeile einzeln gezeichnet werden."
---

# Gestaltung mehrzeiliger Inline-Elemente

`box-slice` und `box-clone` setzen die Eigenschaft `box-decoration-break`. Bricht ein Inline-Element über mehrere Zeilen um, entstehen einzelne Fragmente. Die Klasse bestimmt, ob die Gestaltung an den Umbruchstellen geteilt oder für jedes Fragment vollständig wiederholt wird. Das eignet sich für hervorgehobene Texte, Beschriftungen und Links mit Hintergrund oder Rahmen.

## Beispiel

Dasselbe Inline-Element mit Hintergrund, Rahmen, Innenabstand und abgerundeten Ecken erstreckt sich über drei Zeilen. Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/layout/box-decoration-break" label="box-slice und box-clone"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `box-slice` | `box-decoration-break: slice` | — |
| `box-clone` | `box-decoration-break: clone` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

`box-slice` ist die Standardeinstellung des Browsers. Er gestaltet das Element als Ganzes und teilt es an den Umbrüchen. Rahmen und abgerundete Ecken erscheinen nur am Anfang der ersten und am Ende der letzten Zeile. An den Umbruchstellen kommt kein seitlicher Innenabstand hinzu.

Mit `box-clone` erhält jedes Fragment einen vollständigen Rahmen, abgerundete Ecken, Innenabstand und Schatten. Auch der Hintergrund beginnt für jedes Fragment neu.

```html
<p class="line-loose">
  <span class="box-clone p-x-2 bg-primary-container color-on-primary-container radius-ui">
    Hervorgehobener Text mit Zeilenumbruch
  </span>
</p>
```

Vertikale Innenabstände eines Inline-Elements vergrößern den Zeilenabstand nicht. Erhöhen Sie bei einem Hintergrund oder Rahmen die Zeilenhöhe, etwa mit [`line-loose`](/de/utilities/typography/line-height/), damit sich die Fragmente nicht überlagern.

## Einschränkungen

- Der Unterschied ist nur bei einem Inline-Element sichtbar, das über mehrere Zeilen umbricht. In einer einzigen Zeile sehen beide Varianten gleich aus.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Zeilenhöhe](/de/utilities/typography/line-height/)
- [Innenabstand](/de/utilities/indents/padding/)
