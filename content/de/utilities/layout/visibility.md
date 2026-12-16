---
title: "Sichtbarkeit von Elementen"
description: "Blendet ein Element aus, ohne seinen Platz im Layout freizugeben, und macht es wieder sichtbar."
---

# Sichtbarkeit von Elementen

`visible` und `invisible` setzen die Eigenschaft `visibility`. Ein unsichtbares Element wird nicht gezeichnet und reagiert nicht auf Klicks. Sein Platz bleibt erhalten, sodass benachbarte Elemente beim Aus- und Einblenden an ihrer Position bleiben.

## Beispiel

In jedem Beispiel trägt der zweite Block die darüber angegebene Klasse. Das dritte Beispiel zeigt zum Vergleich [`hidden`](/de/utilities/layout/display/), das auch den Platz des Elements freigibt.

:::example {id="utilities/layout/visibility" label="visible, invisible und hidden"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:visible`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

### Ausblenden, ohne benachbarte Elemente zu verschieben

Mit `invisible` bleibt der Platz des Elements frei. Das eignet sich etwa für eine Schaltfläche, die nur zeitweise sichtbar ist, ohne das Layout zu verschieben.

```html
<button type="button" class="invisible">Speichern</button>
```

### Ab einer bestimmten Bildschirmbreite anzeigen

`visible` hebt `invisible` auf. Mit einem Breakpoint-Präfix gilt die Klasse ab der angegebenen Breite:

```html
<div class="invisible md:visible">Sichtbar ab md</div>
```

### Wann eignen sich invisible, hidden und sr-only?

- `invisible` macht das Element unsichtbar und hält seinen Platz im Layout frei.
- [`hidden`](/de/utilities/layout/display/) blendet das Element aus und gibt seinen Platz frei.
- [`sr-only`](/de/utilities/interactivity/sr-only/) blendet das Element nur visuell aus. Screenreader lesen es weiterhin vor.

## Einschränkungen

- `invisible` verbirgt das Element auch vor Screenreadern. Mit der Tastatur lässt es sich nicht mehr fokussieren.
- Ein Kind mit `visible` bleibt innerhalb eines Elternelements mit `invisible` sichtbar.
- Diese Klassen unterstützen keine Zustandspräfixe. `hover:visible` und vergleichbare Klassen sind daher nicht verfügbar.

## Siehe auch

- [Darstellung mit display](/de/utilities/layout/display/)
- [Visuell verborgene Inhalte](/de/utilities/interactivity/sr-only/)
- [Deckkraft](/de/utilities/filters/opacity/)
