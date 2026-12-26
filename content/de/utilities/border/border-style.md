---
title: "Rahmenstil"
description: "Legt den Stil der Rahmenlinie — gestrichelt, punktiert, Punkt, doppelt — für das gesamte Element, die Achse oder eine der Seiten fest."
---

# Rahmenstil

Die Klassen `border-{Stil}` setzen `border-style`. Sie legen fest, ob die Rahmenlinie beispielsweise durchgezogen, gestrichelt, gepunktet oder doppelt gezeichnet wird.

## Beispiel

### Stile

Jedem Sample ist eine Stilklasse zugeordnet; die Dicke und Farbe werden von `border-4` und `border-outline` festgelegt.

:::example {id="utilities/border/border-style" label="Linienarten"}
:::

### Seiten und Achsen

Die Seite ändert den Stil nur für sich selbst; die anderen bleiben strukturiert.

:::example {id="utilities/border/border-style-sides" label="Rahmenstil pro Seite und Achse"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `border-{Wert}` | `border-style: {Wert}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{Wert}` | `border-inline-start-style: {Wert}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{Wert}` | `border-inline-end-style: {Wert}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{Wert}` | `border-top-style: {Wert}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{Wert}` | `border-bottom-style: {Wert}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{Wert}` | `border-inline-start-style: {Wert}; border-inline-end-style: {Wert}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{Wert}` | `border-top-style: {Wert}; border-bottom-style: {Wert}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

| Klasse | Linie |
| :--- | :--- |
| `border-solid` | Ganzlinie – Stil als Standard für alle Elemente |
| `border-dashed` | Striche |
| `border-dotted` | Gepunktete Linie |
| `border-double` | zwei Linien; deutlich durch Dicke `border-3` |
| `border-inset` | eingepresste Rahmen: Oben und linke Seite dunkler als der Rest |
| `border-hidden`, `border-none` | Rahmen gibt es nicht |

Das Kern legt allen Elementen `border-style: solid` zugrunde, weshalb für eine feste Rahmenlinie der Klasse der Dicke ausreichend ist. Der Stil-Klasse dient einer anderen Linie oder um nach einem anderen Stil eine feste Linie wiederherzustellen.

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  Ziehen Sie die Dateien hierher
</div>
```

### Seiten

| Vorlage | Was verändert sich? |
| :--- | :--- |
| `border-top-{Stil}`, `border-bottom-{Stil}` | die obere oder untere Seite |
| `border-inline-start-{Stil}`, `border-inline-end-{Stil}` | die Seite am Anfang oder am Ende der Zeile |
| `border-x-{Stil}` | beide Seiten horizontal |
| `border-y-{Stil}` | die obere und untere Seite |

## Einschränkungen

- Die Seiten horizontal werden logisch bezeichnet: beim Schreiben von rechts nach links werden `inline-start` und `inline-end` vertauscht.
- Bei `border-hidden` und `border-none` besteht ein Unterschied – in den Rahmenzusammenfassungstabellen `hidden` entfernt die Randzelle der benachbarten Zelle.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Grenzendiene](/de/utilities/border/border-width/)
- [Farbe der Grenze](/de/utilities/border/border-color/)
- [Style des Trennzeichens](/de/utilities/divider/divider-style/)
