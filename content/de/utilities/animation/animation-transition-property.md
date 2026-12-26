---
title: "Eigenschaften für Übergänge"
description: "Aktiviert einen glatten Übergang für die ausgewählte Gruppe von Eigenschaften – Farbe, Schatten, Transformation, Größen – mit Dauer und Templatkurve."
---

# Eigenschaften für Übergänge

Mit `transition-*` wählen Sie die Eigenschaften für einen fließenden Übergang. Dauer und Zeitfunktion stammen aus dem Theme. Die Klassen eignen sich für Änderungen an Farbe, Schatten, Transformation oder Größe bei Hover, Fokus oder einem Klassenwechsel.

## Beispiel

### Eigenschaftsgruppen

Positionieren Sie den Mauszeiger auf die Beispiele: Bei jedem Anzeigen ändern sich der Textfarbe, der Rahmen, der Schatten und die Skalierung. Die Beschriftung ist die Klasse; nur das, was sie enthält, ändert sich schrittweise, alles andere wechselt abrupt.

:::example {id="utilities/animation/animation-transition-property" label="Eigenschaften, die sich fließend ändern"}
:::

### Größen

Positionieren Sie den Mauszeiger auf die Striche oder navigieren Sie mit der Tastenkombination Tab darauf: sie wächst in Breite und Höhe. Nur die Größe, die im Klasse genannt ist, ändert sich schrittweise.

:::example {id="utilities/animation/animation-transition-property-size" label="Übergang für Breite und Höhe"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: auf einem engen Bildschirm wechselt die Farbe plötzlich ab der Breite `md` – sonst schrittweise.

:::example {id="utilities/animation/animation-transition-property-responsive" label="Übergang je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:transition-none`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## Anwendung

### Auswahl der Gruppe

Abgesehen von `transition-none` legt jede Klasse eine Dauer von `--sf-duration-normal` (0,3 s) und eine Kurve von `--sf-ease-move` fest.

| Klasse | Was sich langsam ändert |
| :--- | :--- |
| `transition` | Farben, Deckkraft, Schatten, Transformationen und Filter |
| `transition-colors` | Farbe des Textes, Hintergrund, Rahmen, Unterstrich, Füllung und Umrandung |
| `transition-opacity` | Transparenz |
| `transition-shadow` | Schatten |
| `transition-transform` | Transformation |
| `transition-all` | alle Eigenschaften |
| `transition-none` | nichts: deaktiviert den Übergang |

Eine enge Gruppe ist für den Browser günstiger und vorhersehbarer als `transition-all`: Sie ändert sich nur schrittweise, was vorgesehen ist.

```html
<button type="button" class="transition-colors hover:color-primary">Knopf</button>
<div class="transition hover:shadow-overlay hover:scale-105">Kartenansicht</div>
```

### Größen und Flexibilität

| Klasse | Was sich langsam ändert |
| :--- | :--- |
| `transition-width`, `transition-height`, `transition-size` | Breite, Höhe, beide |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | Begrenzungen `max-*` |
| `transition-flex`, `transition-flex-basis` | `flex` und `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

`transition-layout` passt zu Panels, die zwischen fester Breite und `flex-1` umschalten.

### Eine andere Dauer

Die Dauer und die Klasse-Kurve werden durch Tokens definiert. Um sie für einen Block zu ändern, müssen Sie den Token auf diesem Block neu definieren:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Einschränkungen

- Die Klassen `duration-*` und `ease-*` definieren die gleichen Eigenschaften wie `transition-*` mit gleicher Spezifität; der Endresultat hängt von der Reihenfolge der Stylesheets ab. Auf einem Element mit `transition-*` ändern Sie die Dauer und die Tokenkurve.
- Ein glatter Übergang ist an den beiden Enden benötigt. Der Übergang zu `auto`, `fit-content`, `max-content` und zurück erfolgt springend.
- Klassen berücksichtigen die systematische Einstellung der Bewegungsreduktion nicht (`prefers-reduced-motion`).
- Das Familienattribut besitzt keinen Präfix.

## Siehe auch

- [Dauer des Übergangs](/de/utilities/animation/animation-transition-duration/)
- [Übergangsfunktion](/de/utilities/animation/animation-transition-timing-function/)
- [Verzögerung des Übergangs](/de/utilities/animation/animation-transition-delay/)
- [Skalierung](/de/utilities/transform/transform-scale/)
