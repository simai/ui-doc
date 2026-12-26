---
title: "Füllregel"
description: "Legt die Regel für die Füllung von SVG fest: Wie werden verschachtelte und sich schneidende Konturen ausgefüllt?"
---

# Füllregel

`fill-nonzero` und `fill-evenodd` setzen `fill-rule`. Die Regel entscheidet, welche Bereiche sich überschneidender oder verschachtelter Pfade als innen gelten. Mit `fill-evenodd` wechseln sich gefüllte und ausgesparte Bereiche bei jeder Kreuzung ab.

## Beispiel

### Regeln

Quadrat mit eingebettetem Quadrat und Fünfstrahl-Stern, der mit einem Kontur gezeichnet ist.

:::example {id="utilities/svg/svg-fill-rule" label="fill-nonzero und fill-evenodd"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `fill-nonzero` | `fill-rule: nonzero` | — |
| `fill-evenodd` | `fill-rule: evenodd` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Welche Regel wählen?

| Klasse | Was färbt aus? |
| :--- | :--- |
| `fill-nonzero` | Alles, was vom Kontur eingeschlossen ist, mit Berücksichtigung der Umfangsrichtung – Standardwert |
| `fill-evenodd` | Bereiche, die von einer ungeraden Anzahl von Konturen umgeben sind: ein eingebetteter Kontur wird ein Loch. |

```html
<svg class="svg-4 fill-primary fill-evenodd" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M10 10h100v100h-100z M40 40h40v40h-40z"/>
</svg>
```

Die Eigenschaft erbt: Die Klasse auf `<svg>` wirkt auf alle Figuren innerhalb.

## Einschränkungen

- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Füllungsfarbe](/de/utilities/svg/svg-fill-color/)
