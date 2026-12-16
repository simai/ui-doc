---
title: "Rahmenbreite"
description: "Legt die Rahmenstärke zwischen 0 und 10 Pixeln für das gesamte Element, die Achse oder eine der Seiten fest."
---

# Rahmenbreite

Die Klassen `border-{n}` setzen `border-width` für alle Seiten, eine Achse oder eine einzelne Seite. Für übliche Rahmen und Trennlinien verwenden Sie `border-0`, `border-1` oder `border-2`. Die erweiterten Stufen von `3` bis `10` eignen sich für Sonderfälle wie einen dekorativen Rahmen.

## Beispiel

### Skala

Jedem Sample ist eine Klasse der Dicke zugeordnet.

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### Seiten und Achsen

Die Seite des Klassensystems bestimmt die Dicke nur ihrer eigenen Seite.

:::example {id="utilities/border/border-width-sides" label="Rahmenbreite pro Seite und Achse"}
:::

### Bildschirmbreite

Mit dem Präfix der Klassenschirme gilt ab der angegebenen Breite und breiter. Ändern Sie die Fensterbreite: die Strichlinie hat keine Rahmen, ab der Breite `md` ist sie dünn, ab der Breite `xl` ist sie dick. Auf engen Bildschirmen hat die Karte nur die obere und untere Linie, ab der Breite `sm` hat sie einen Rahmen an allen Seiten.

:::example {id="utilities/border/border-width-responsive" label="Rahmenbreite je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{Wert}` | `border-width: var(--sf-a{Wert})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{Wert}` | `border-top-width: var(--sf-a{Wert})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{Wert}` | `border-inline-end-width: var(--sf-a{Wert})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{Wert}` | `border-bottom-width: var(--sf-a{Wert})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{Wert}` | `border-inline-start-width: var(--sf-a{Wert})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{Wert}` | `border-inline-end-width: var(--sf-a{Wert}); border-inline-start-width: var(--sf-a{Wert})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{Wert}` | `border-top-width: var(--sf-a{Wert}); border-bottom-width: var(--sf-a{Wert})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:border-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Anwendung

### Skala

| Klasse | Dicke bei `1rem = 16px` |
| :--- | :--- |
| `border-0` | 0 |
| `border-1` … `border-9` | von 1 bis 9px, Schritt 1px |
| `border-10` | 10px |

Die Skala ist in `rem` definiert und wächst gemeinsam mit dem Kegel.

### Seiten

| Vorlage | Einstellung |
| :--- | :--- |
| `border-top-{n}`, `border-bottom-{n}` | die obere oder untere Seite |
| `border-inline-start-{n}`, `border-inline-end-{n}` | die Seite am Anfang oder am Ende der Zeile |
| `border-x-{n}` | beide Seiten horizontal |
| `border-y-{n}` | die obere und untere Seite |

### Farbe und Stil

Der Framework-Kern setzt für alle Elemente einen durchgezogenen Rahmenstil. Eine Klasse für die Rahmenbreite reicht daher aus, um eine Linie anzuzeigen. Sie übernimmt die Textfarbe, bis Sie eine [Rahmenfarbe](/de/utilities/border/border-color/) setzen.

```html
<div class="border-1 border-outline-variant radius-surface p-3">Kartenansicht</div>
<h2 class="border-bottom-2 border-primary">Abschnitt</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">Zitat</blockquote>
```

### Klasse des Kerns border

`border` umfasst die Rahmen vollständig ohne separate Klassen für Dicke, Farbe und Stil: `border: var(--sf-px) var(--sf-outline-variant) solid` – eine kontinuierliche Rahmen mit einer Breite von einem Pixel in der Farbe des Randes der Bereich, die Grenze, die der Karte oder der Leiste benötigt wird. Die Dicke ist in `--sf-px` angegeben und nicht in der Skala `rem`, weshalb sie nicht mit der Schriftgröße wächst. Die Klasse arbeitet mit den Bildschirmbreitenpräfixen `sm:`, `md:`, `lg:`, `xl:` sowie mit dem Präfix `hover:`.

Entfernt die Rahmen-`border-none` aus der Familie [Stil des Rahmens](/de/utilities/border/border-style/): `border-style: none`. Er hat keinen Präfix, daher wird der Rahmen, der nur auf engen Bildschirmen benötigt wird, mit dem Präfix des selbst `border` definiert.

```html
<div class="border radius-surface p-3">Karte mit Rahmen</div>
<div class="md:border p-3">Framenablage ab der Breite md</div>
```

## Einschränkungen

- Die Seiten horizontal werden logisch bezeichnet: bei Schreibrichtung von rechts nach links werden `inline-start` und `inline-end` vertauscht. Für Browser ohne logische Eigenschaften legt die Ausgabe die physischen Seiten über dem Attribut `dir="rtl"` des Elternelements fest.
- Das Rahmen-Element beeinflusst die Größe des Inhalts: Das Kern-Element setzt `box-sizing: border-box`, während die dicke Rahmenlinie den Platz für den Inhalt verringert.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Farbe der Grenze](/de/utilities/border/border-color/)
- [Stil der Grenze](/de/utilities/border/border-style/)
- [Abgerundete Grenze](/de/utilities/border/border-radius/)
- [Grenzen](/de/guide/size-and-type/borders-and-radii/#rahmen)
