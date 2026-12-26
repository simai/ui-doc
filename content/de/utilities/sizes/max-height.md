---
title: "Maximale Höhe"
description: "Begrenzt die Höhe des Elements von oben: in Schritten der Skalierung, der Höhe des Elternelements, der Fenstergrenze oder der Inhaltshöhe."
---

# Maximale Höhe

Klassen der maximalen Höhe bestimmen die Eigenschaft `max-height`: Ein Element wächst an der Inhaltshöhe, bleibt jedoch nicht über dem festgelegten Wert. Verwenden Sie sie für scrollbare Listen, Panels und Dropdown-Menüs, die außerhalb der Grenzen nicht hinausgehen dürfen.

## Beispiel

### Skala der Größen

Die Klassen `max-h-a0` bis `max-h-i9` ziehen den Grenzwert der Skala. Die Liste oberhalb des Grenzwerts wird gesteuert – dazu steht nebenher `overflow-auto`.

:::example {id="utilities/sizes/max-height" label="Grenze der Skalierung nach Größenordnung"}
:::

### Höhe des Elterns und Null

Punktierte Rahmen – Eltern mit Höhe `h-e6`. Ohne Grenze überschreitet die Liste den Eltern, mit `max-h-full` wird sie innerhalb des Elterns ausgefahren. `max-h-0` mit `overflow-hidden` verdeckt den Inhalt vollständig.

:::example {id="utilities/sizes/max-height-full" label="max-h-full und max-h-0"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird die Breite ab der angegebenen Breite und größer definiert. Ändern Sie die Fensterbreite: ab der Breite `md` wird die Liste höher angezeigt.

:::example {id="utilities/sizes/max-height-responsive" label="Breite des Bildschirms"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `max-h-full` | `max-height: 100%` | — |
| `max-h-screen` | `max-height: 100vh` | — |
| `max-h-min` | `max-height: -webkit-min-content; max-height: -moz-min-content; max-height: min-content` | — |
| `max-h-max` | `max-height: -webkit-max-content; max-height: -moz-max-content; max-height: max-content` | — |
| `max-h-fit` | `max-height: -webkit-fit-content; max-height: -moz-fit-content; max-height: fit-content` | — |
| `max-h-px` | `max-height: 1px` | — |
| `max-h-0` | `max-height: 0` | — |
| `max-h-{Wert}` | `max-height: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:max-h-full`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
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

## Anwendung

### Den passenden Wert wählen

- Drehliste oder -leiste – Grenze der Skala der Größen zusammen mit `overflow-auto`.
- Block innerhalb des Elterns mit definiertem Höhe – `max-h-full`.
- Der Block, der nicht höher als das Fenster sein darf, z. B. der Inhalt eines Dialogfensters – `max-h-screen`.
- `max-h-min`, `max-h-max` und `max-h-fit` begrenzen die Höhe durch den Inhalt: dort, wo die Höhe sonst ausgedehnt wäre, beispielsweise in Flex- und Grid-Layouts.
- `max-h-px` und `max-h-0` komprimieren das Element auf einen Pixel und auf Null.

```html
<ul class="max-h-f0 overflow-auto">
  <li>…</li>
</ul>

<div class="max-h-screen overflow-auto">Inhalt des Dialogs</div>
```

### Breite des Bildschirms

```html
<div class="max-h-e0 md:max-h-f0 overflow-auto">…</div>
```

## Einschränkungen

- Die maximale Höhe allein erzeugt weder einen Scrollbereich noch schneidet sie Inhalt ab. Ohne zusätzliche [Überlaufklasse](/de/utilities/layout/overflow/) kann der Inhalt über den Elementrand hinausragen.
- `max-h-full` ist nicht aktiv, wenn die Höhe des Elternelements nicht festgelegt ist.
- `max-h-screen` — Höhe des Fensters (`100vh`). Auf mobilen Browsern kann sie größer als das sichtbare Bereich sein, solange die Adressleiste angezeigt ist.
- Die minimale Höhe ist größer als der Grenzwert.
- Das Familie besitzt keine Zustandspräfixe und negative Werte.

## Siehe auch

- [Höhe](/de/utilities/sizes/height/)
- [Minimale Höhe](/de/utilities/sizes/min-height/)
- [Überschreitung des Elements](/de/utilities/layout/overflow/)
- [Größenskala](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala)
