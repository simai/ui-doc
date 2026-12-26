---
title: "Verschiebung"
description: "Verschiebt das Element horizontal und vertikal um einen Schritt der Skala, um die Hälfte oder den vollen eigenen Umfang – ohne die Tastaturverteilung zu ändern."
---

# Verschiebung

Die Klassen `translate-x-*` und `translate-y-*` verschieben ein Element auf der horizontalen oder vertikalen Achse. Sein Platz im Layout bleibt dabei erhalten.

## Beispiel

### Hauptskala

Punktlinie – Position des Elements ohne Versatz. Beschriftung – Klasse; feine Skala – von 1px bis 1rem.

:::example {id="utilities/transform/transform-translate" label="Verschiebung auf der Grundskala"}
:::

### Die Hälfte und der gesamte Umfang

`*-half` verschiebt das Element um die Hälfte seiner eigenen Breite oder Höhe, `*-full` — um die ganze.

:::example {id="utilities/transform/transform-translate-half" label="Um die halbe oder ganze Größe verschieben"}
:::

### Erweiterte Skala

Klassen mit dimensionalen Token im Namen (`b6`, `c6`, `d0` …) verschieben sich um die genaue Größe des Tokens.

:::example {id="utilities/transform/transform-translate-ext" label="Verschiebung auf der erweiterten Skala"}
:::

### Beim Hinzufügen

Der Präfix `hover:` verschiebt das Element, solange der Zeiger darüber ist; ein negativer Versatz beim Hinzufügen wird als `-hover:translate-*` geschrieben. Positionieren Sie den Zeiger auf die Proben; Glätte ergibt die Klasse `transition-transform`.

:::example {id="utilities/transform/transform-translate-hover" label="Verschiebung beim Überfahren"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `translate-x-0` | `--sf-translate-x: var(--sf-a0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-0` | `--sf-translate-y: var(--sf-a0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-0` | `--sf-translate-x: calc(0rem - var(--sf-a0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-0` | `--sf-translate-y: calc(0rem - var(--sf-a0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-1` | `--sf-translate-x: var(--sf-px); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-1` | `--sf-translate-y: var(--sf-px); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-1` | `--sf-translate-x: calc(0rem - var(--sf-px)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-1` | `--sf-translate-y: calc(0rem - var(--sf-px)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-2` | `--sf-translate-x: var(--sf-a2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-2` | `--sf-translate-y: var(--sf-a2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-2` | `--sf-translate-x: calc(0rem - var(--sf-a2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-2` | `--sf-translate-y: calc(0rem - var(--sf-a2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-3` | `--sf-translate-x: var(--sf-a4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-3` | `--sf-translate-y: var(--sf-a4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-3` | `--sf-translate-x: calc(0rem - var(--sf-a4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-3` | `--sf-translate-y: calc(0rem - var(--sf-a4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-4` | `--sf-translate-x: var(--sf-a6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-4` | `--sf-translate-y: var(--sf-a6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-4` | `--sf-translate-x: calc(0rem - var(--sf-a6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-4` | `--sf-translate-y: calc(0rem - var(--sf-a6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-5` | `--sf-translate-x: var(--sf-a8); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-5` | `--sf-translate-y: var(--sf-a8); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-5` | `--sf-translate-x: calc(0rem - var(--sf-a8)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-5` | `--sf-translate-y: calc(0rem - var(--sf-a8)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-6` | `--sf-translate-x: var(--sf-b0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-6` | `--sf-translate-y: var(--sf-b0); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-6` | `--sf-translate-x: calc(0rem - var(--sf-b0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-6` | `--sf-translate-y: calc(0rem - var(--sf-b0)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-7` | `--sf-translate-x: var(--sf-b2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-7` | `--sf-translate-y: var(--sf-b2); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-7` | `--sf-translate-x: calc(0rem - var(--sf-b2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-7` | `--sf-translate-y: calc(0rem - var(--sf-b2)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-8` | `--sf-translate-x: var(--sf-b4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-8` | `--sf-translate-y: var(--sf-b4); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-8` | `--sf-translate-x: calc(0rem - var(--sf-b4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-8` | `--sf-translate-y: calc(0rem - var(--sf-b4)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-9` | `--sf-translate-x: var(--sf-b6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-9` | `--sf-translate-y: var(--sf-b6); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-9` | `--sf-translate-x: calc(0rem - var(--sf-b6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-9` | `--sf-translate-y: calc(0rem - var(--sf-b6)); transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-half` | `--sf-translate-x: 50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-half` | `--sf-translate-y: 50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-half` | `--sf-translate-x: -50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-half` | `--sf-translate-y: -50%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-x-full` | `--sf-translate-x: 100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `translate-y-full` | `--sf-translate-y: 100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-x-full` | `--sf-translate-x: -100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |
| `-translate-y-full` | `--sf-translate-y: -100%; transform: translate(var(--sf-translate-x, 0), var(--sf-translate-y, 0))` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:translate-x-0`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-a0` | `0rem` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b6` | `1rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## Anwendung

### Skalen

| Wert | Verschiebung |
| :--- | :--- |
| `0` … `9` | `0`, 1px, 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px |
| `half` | 50 % des eigenen Umfangs |
| `full` | 100 % des eigenen Umfangs |
| `a0` … `i9` | Größe des Dimensions-Tokens `--sf-<Wert>` |

Die Werte in Pixeln sind angegeben bei `1rem = 16px`. Der positive Klassenschieber verschiebt nach rechts oder nach unten, eine Klasse mit Minus vorangestellt verschiebt sich nach links oder nach oben: `-translate-x-4`.

### Verschiebung entlang zweier Achsen

Klassen `x` und `y` sind kompatibel: Jede definiert ihre eigene Variable (`--sf-translate-x`, `--sf-translate-y`), während `transform` aus beiden zusammengesetzt wird.

```html
<div class="absolute inset-center -translate-x-half -translate-y-half">
  Im Zentrum des Elternelements
</div>
```

### Die abziehbare Leiste

`-translate-x-full` führt die Leiste an den linken Rand ihres Platzes; die Klasse wird entfernt, und die Leiste wird zurückgebracht:

```html
<aside class="fixed top-0 inline-start-0 h-full transition-transform -translate-x-full">…</aside>
```

## Einschränkungen

- Die Verschiebung setzt den gesamten Wert von `transform`. Kombinieren Sie sie auf demselben Element mit `rotate-*`, `scale-*` oder `skew-*`, setzt sich nur eine der Klassen durch.
- Die Transformation ändert die Tastaturanordnung nicht: die Position des Elements bleibt ihm, und das verschobene Element kann Nachbarn überdecken.
- Physikalisches Alignment: `translate-x-*` verschiebt sich nach rechts und bei Schreibrichtung von rechts nach links werden die logischen Positionsklassen (`inset-center`, `inline-start-0`) vom rechten Rand ausgehend gezählt. Die Zentrierung sowie die aus der obigen Beispiel-Abbildung resultierende Ausblendeleiste sind für die Schreibrichtung von links nach rechts ausgelegt.
- Es gibt nur die Präfixe `hover:` (und `-hover:` für negative Werte); Präfixe für die Bildschirmbreite existieren nicht.

## Siehe auch

- [Positionierung des Elements](/de/utilities/layout/element-position/)
- [Drehung](/de/utilities/transform/transform-rotate/)
- [Allgemeine Eigenschaft des Übergangs](/de/utilities/animation/animation-transition-property/)
