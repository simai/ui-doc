---
title: "Übergangsdauer"
description: "Legt fest, wie lang der glatte Übergang zwischen den Zuständen eines Elements dauert: schnell, normal oder langsam."
---

# Übergangsdauer

Die Klassen `duration-*` setzen `transition-duration` anhand eines der drei Zeit-Tokens. Damit bestimmen Sie, wie schnell ein Übergang bei Hover, Fokus oder einem Klassenwechsel abläuft.

## Beispiel

Positionieren Sie den Mauszeiger auf die Spur oder navigieren Sie mit der Tastenkombination Tab darauf: Der Punkt folgt dem gleichen Weg, die Dauer ändert sich jedoch. Die Beschriftung enthält die Klasse am Punkt.

:::example {id="utilities/animation/animation-transition-duration" label="Drei Übergangsdauern"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## Anwendung

### Wahl der Dauer

| Klasse | Token | Wert |
| :--- | :--- | :--- |
| `duration-fast` | `--sf-duration-fast` | 0,1 s |
| `duration-normal` | `--sf-duration-normal` | 0,3 s |
| `duration-slow` | `--sf-duration-slow` | 0,5 s |

Schneller Übergang eignet sich für Reaktionen auf Hervorhebung und Klick, normaler für Farb- und Schattierungsumschaltungen, langsamer für große Verschiebungen.

### Kombination mit Zeitfunktion und Verzögerung

Ohne Klasse `transition-*` umfasst der Übergang alle Eigenschaften (Standardwert `transition-property` ist `all`). Die Kurve und die Verzögerung werden den Klassen `ease-*` und `delay-*` hinzugefügt:

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">Link</a>
```

### Dauer der Klassen transition-*

Klassen [Eigenschaften des Übergangs](/de/utilities/animation/animation-transition-property/) bestimmen die Dauer – der Token `--sf-duration-normal`. Um die Dauer für einen solchen Element zu ändern, übergeben Sie den Token auf dem Element oder auf seinem Eltern:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Einschränkungen

- `duration-*` und die Klassen `transition-*` definieren eine Eigenschaft mit gleicher Spezifität. Der Sieger unter den Klassen wird durch die Reihenfolge der Stylesheets bestimmt. Stellen Sie daher keine Klassen auf einen Element, verwenden Sie stattdessen einen Token, wie oben gezeigt.
- Klassen berücksichtigen die systematische Einstellung der Bewegungsreduktion nicht (`prefers-reduced-motion`).
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Allgemeine Eigenschaft des Übergangs](/de/utilities/animation/animation-transition-property/)
- [Übergangsfunktion](/de/utilities/animation/animation-transition-timing-function/)
- [Verzögerung des Übergangs](/de/utilities/animation/animation-transition-delay/)
- [Dauer der Animation](/de/utilities/animation/animation-duration/)
