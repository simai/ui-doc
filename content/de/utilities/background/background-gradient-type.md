---
title: "Verlaufsart"
description: "Zeichnet einen Hintergrundgradient: linear in Richtung oder Winkel, radial oder konisch, an zwei oder drei Punkten."
---

# Verlaufsart

Die Klassen `bg-gradient-to-*` und `gr-*` erzeugen einen Hintergrundgradient aus den Farben, die den Klassen `from-*`, `via-*`, `to-*` oder `gr1-*`, `gr2-*`, `gr3-*` zugewiesen sind. Wählen Sie `bg-gradient-to-*` für einen linearen Übergang in die angegebene Richtung, `gr-*` für einen linearen, winkelbasierten, radialen oder konischen Gradient. `bg-none` entfernt das Hintergrundbild.

## Beispiel

### Richtung

Linearer Grad von `from-primary` bis `to-tertiary` in acht Richtungen.

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### Art und Anzahl der Punkte

Farben `gr1-primary gr2-tertiary gr3-warning`; Klassen mit `-2` nehmen die ersten zwei Punkte, mit `-3` – alle drei.

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line, gr-radial und gr-conic"}
:::

### Winkel

Linearer Gradient `gr-line-*` verläuft unter einem Winkel von der Variablen `--sf-gradient--angle`, standardmäßig `90deg` – von links nach rechts.

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: linear, ab der Breite `md` – radial, ab der Breite `xl` – konisch.

:::example {id="utilities/background/background-gradient-type-responsive" label="Verlaufsart je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:gr-line-2`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-gradient--color-1` | vom Theme festgelegt |
| `--sf-gradient--color-2` | vom Theme festgelegt |
| `--sf-gradient--color-3` | vom Theme festgelegt |
| `--sf-gradient--angle` | `90deg` |

## Anwendung

### Wie wird ausgewählt?

| Klassen | Was zeichnet? |
| :--- | :--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Linearer Verlauf zu einer Seite oder Ecke des Elements |
| `gr-line-2`, `gr-line-3` | linearer Übergang unter Winkel `--sf-gradient--angle` |
| `gr-radial-2`, `gr-radial-3` | Übergang vom Zentrum zu den Rändern |
| `gr-conic-2`, `gr-conic-3` | Umdrehung um den Mittelpunkt im Kreis |
| `bg-none` | entfernt das Hintergrundbild |

Klassen `bg-gradient-to-*` fügen den fehlenden Punkt hinzu und funktionieren daher sowohl mit zwei als auch mit drei Farben. Bei `gr-*` ist die Zahl im Namen die Anzahl der Punkte, die der Gradient auswählt.

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### Sein Winkel

Den Winkel des linearen Gradienten `gr-line-*` legen Sie in der CSS-Projektvariable fest:

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## Einschränkungen

- Ohne Farbe der Startpunkt (`from-*` oder `gr1-*`) wird der Gradient nicht gezeichnet.
- Bildschirmbreitenpräfixe existieren bei `gr-*`; bei `bg-gradient-to-*` und `bg-none` gibt es keine.
- Gradient-Klassen definieren `background-image` und ersetzen das Hintergrundmuster des entsprechenden Elements.

## Siehe auch

- [Gradientenpunkte](/de/utilities/background/background-gradient-stops/)
- [Hintergrundgradient ](/de/utilities/background/background-gradient-background/)
- [Hintergrundabtastung](/de/utilities/background/background-clip/)
