---
title: "Hintergrundgröße"
description: "Skalier das Hintergrundbild: nach der Größe des Elements, vollständig innerhalb des Elements oder bis zur Breite der Skala."
---

# Hintergrundgröße

`bg-auto`, `bg-cover`, `bg-contain` und `bg-size-*` setzen `background-size`. Mit `bg-cover` füllt das Bild die Fläche aus, mit `bg-contain` bleibt das ganze Bild sichtbar. Über `bg-size-*` wählen Sie eine Größe von der Skala.

## Beispiel

### Schlüsselwörter

`bg-auto` zeichnet das Bild in seinem ursprünglichen Maßstab, `bg-cover` füllt den Element und schneidet das Überschreitende ab, `bg-contain` legt das Bild vollständig ein und lässt Felder leer.

:::example {id="utilities/background/background-size" label="bg-auto, bg-cover und bg-contain"}
:::

### Prozente und Skala

`bg-size-{Prozentsatz}` gibt der Breite des Bildes in Prozent der Breite des Elements an, `bg-size-{Stufe}` – die Breite gemäß der Skalierung. Die Höhe passt sich an die Verhältnisse des Bildes an.

:::example {id="utilities/background/background-size-scale" label="bg-size-25 … bg-size-100, bg-size-e0, bg-size-f0"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `bg-auto` | `background-size: auto` | — |
| `bg-cover` | `background-size: cover` | — |
| `bg-contain` | `background-size: contain` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:bg-auto`.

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

### Wie wird ausgewählt?

| Klasse | Wirkung |
| :--- | :--- |
| `bg-auto` | eigener Bildgröße – der Wert des Browsers als Standardwert |
| `bg-cover` | füllt den Element vollständig aus, die Kanten des Bildes werden abgeschnitten. |
| `bg-contain` | Das Bild ist vollständig sichtbar, an den Rändern bleiben Abstandbereiche übrig. |
| `bg-size-0` … `bg-size-100` | Breite in Prozent der Breite des Elements |
| `bg-size-a0` … `bg-size-i9` | Breite gemäß Größenskala |

### Die Umhüllung

```html
<div class="bg-cover bg-center h-f8"
     style="background-image: url(/images/cover.jpg)"></div>
```

### Musterfliesen

Die Skaleneinstellung bestimmt den Schritt der Pflastersteine unabhängig vom Dateigröße:

```html
<div class="bg-repeat bg-size-c6" style="background-image: url(/images/tile.svg)"></div>
```

### Bildschirmbreite

Mit dem Präfix der Klasse wird die Breite definiert und ist mindestens so breit wie angegeben: `bg-contain md:bg-cover` zeigt das Bild vollständig auf einem engen Bildschirm und füllt den Block auf einem breiten Bildschirm aus.

## Einschränkungen

- `bg-size-*` legt einen Wert fest – die Breite; eine Höhe für die Klassen besteht nicht.
- Skala `bg-size-a0` … `bg-size-i9` ist in `rem` definiert und wächst mit dem Kegel.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Stand des Hintergrunds](/de/utilities/background/background-position/)
- [Wiederholung des Hintergrunds](/de/utilities/background/background-repeat/)
- [Ursprüngliche Hintergrundregion](/de/utilities/background/background-origin/)
