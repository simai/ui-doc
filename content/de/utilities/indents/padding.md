---
title: "Innenabstand"
description: "Gibt den Abstand vom Inhalt zum Rand des Elements an: von allen Seiten, von einer Seite oder einer Achse."
---

# Innenabstand

Die Klassen `p-*` setzen `padding`, den Abstand zwischen Inhalt und Elementrand. Der Innenabstand liegt innerhalb des Rahmens und wird vom Hintergrund bedeckt. Typische Anwendungsfälle sind Karten, Schaltflächen und Tabellenzellen.

## Beispiel

### Abstandsskala

Punktierter Rahmen – Element mit der Klasse, dunkler Block – sein Inhalt. Helle Strich zwischen ihnen – innerer Abstand.

:::example {id="utilities/indents/padding" label="p-0 … p-4"}
:::

### eine Seite oder Achse

`p-top-*` und `p-bottom-*` bestimmen den Abstand oben und unten, `p-inline-start-*` und `p-inline-end-*` – am Anfang und am Ende der Zeile, `p-x-*` und `p-y-*` – direkt auf beiden Seiten der Zeilen- oder Blockachse.

:::example {id="utilities/indents/padding-sides" label="Seiten und Achsen"}
:::

### Anfang und Ende der Zeile

Die Seiten `inline-start` und `inline-end` folgen der Richtung des Textes: bei `dir="rtl"` beginnt die Zeile rechts und der Abstand wechselt dorthin ebenfalls.

:::example {id="utilities/indents/padding-direction" label="p-inline-start bei LTR und RTL"}
:::

### Feste Skala

Klassen des Typs `p-a4`, `p-c4` ziehen ihre Größe aus der Skala `--sf-a0` … `--sf-i9` und ändern sich nicht mit der Bildschirmbreite.

:::example {id="utilities/indents/padding-ext" label="p-a4 … p-d0"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird die Breite ab der angegebenen Breite und größer berücksichtigt. Ändern Sie die Fensterbreite: ab der Breite `md` wächst der Innenseitenabstand innerhalb des Rahmens.

:::example {id="utilities/indents/padding-responsive" label="p-1 md:p-5"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `p-{Wert}` | `padding: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-top-{Wert}` | `padding-top: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-end-{Wert}` | `padding-inline-end: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-bottom-{Wert}` | `padding-bottom: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-x-{Wert}` | `padding-inline-start: var(--sf-space-{Wert}); padding-inline-end: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-y-{Wert}` | `padding-top: var(--sf-space-{Wert}); padding-bottom: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-start-{Wert}` | `padding-inline-start: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:p-0`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; ab lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; ab lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; ab lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); ab lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); ab lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); ab lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); ab lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); ab lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); ab lg: var(--sf-e0)` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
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

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-space-1\/4)`.

## Anwendung

### Welche Skala wählen?

Die Hauptskala `p-0` … `p-8` liest die Tokens `--sf-space-*`. Sie ist mit `m-*`, `gap-*` und `space-*` abgestimmt und wächst von der Breite `lg`. Auf engen Bildschirmen fallen die Skalenschritte teilweise zusammen: `1/3` und `1/2`, `2` und `3`, `5` und `6` weisen denselben Abstand auf.

Eine feste Skala (`p-a0` … `p-i9`) ist erforderlich, wenn der Abstand mit der Größe der gleichen Skala übereinstimmen und unabhängig von der Bildschirmbreite bleiben soll. Sie verfügt über `p-{Größe}` und vier Seiten, besitzt jedoch keine Achs-Klassen `p-x-*` und `p-y-*`.

### Seiten

Für einen Link- und Rechtsabstand verwenden Sie `inline-start`, `inline-end` oder `p-x-*`: dann funktioniert die Formatierung ohne Anpassungen in Schriftsystemen mit rechtsbeginnendem Schreibrichtung.

```html
<div class="p-2">Kartenansicht</div>
<button type="button" class="p-x-3 p-y-1">Knopf</button>
<div class="p-top-4 p-inline-end-1/2">Verschiedene Seiten</div>
<div class="p-e2">Fester Skalensatz</div>
```

### Abstand gemäß Breite des Bildschirms

```html
<section class="p-2 md:p-4">
  Dichter auf engen Bildschirmen, breiter in der Breite md
</section>
```

## Einschränkungen

- Negative inner Abstand sind nicht erlaubt: Der Wert `padding` darf nicht kleiner als null sein.
- Das Familien-Element besitzt keine Zustandspräfixe: `hover:p-1` und ähnliche Klassen existieren nicht.

## Siehe auch

- [Außenabstand](/de/utilities/indents/margin/)
- [Intervalle](/de/utilities/indents/space/)
