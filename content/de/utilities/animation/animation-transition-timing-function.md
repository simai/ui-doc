---
title: "Zeitfunktion für Übergänge"
description: "Legt fest, wie der Übergang beschleunigt und abgebaut wird: gleichmäßig, mit Beschleunigung, mit Verzögerung oder mit beidem."
---

# Zeitfunktion für Übergänge

Die Klassen `ease-*` setzen `transition-timing-function`. Die Zeitfunktion bestimmt, wie sich der Fortschritt über die Dauer des Übergangs verteilt. Damit kann eine Bewegung langsam beginnen, sanft auslaufen oder gleichmäßig verlaufen.

## Beispiel

Positionieren Sie den Mauszeiger auf die Spur oder navigieren Sie mit der Tastenkombination Tab darauf. Alle Punkte erfolgen mit einer Verzögerung von 0,5 s (`duration-slow`); Beschriftung – Klasse der Kurve.

:::example {id="utilities/animation/animation-transition-timing-function" label="Vier Zeitfunktionen im Vergleich"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## Anwendung

### Auswahl der Kurve

| Klasse | Wann nehmen? |
| :--- | :--- |
| `ease-linear` | Gleichmäßige Veränderung: Fortschrittsindikator, Drehbewegung |
| `ease-in` | Element verlässt den System: Beschleunigung ohne Bremsung |
| `ease-out` | Element kommt: schneller Start, sanfter Stopps |
| `ease-in-out` | Verschiebung an Ort: sanft am Anfang und am Ende |

```html
<div class="duration-normal ease-out hover:shadow-overlay">Kartenansicht</div>
```

### Themenkurven

Klassen `transition-*` und Klasse `animation` verwenden Themenkurven, nicht diese Klassen: `--sf-ease-move` und `--sf-animation`. Für ihre Regeln bietet das Thema zusätzliche `--sf-ease-enter` (Erscheinung) und `--sf-ease-exit` (Verschwinden); Klassen dafür gibt es nicht, sie werden im CSS-Projekt eingebunden.

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## Einschränkungen

- `ease-*` und die Klassen `transition-*` definieren eine Eigenschaft mit gleicher Spezifität; das Ergebnis hängt von der Reihenfolge der Stylesheets ab. Platzieren Sie sie nicht auf demselben Element.
- Die Kurve wirkt ausschließlich auf Übergänge. Sie hat keinen Einfluss auf die CSS-Animation des Klassen `animation`.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Dauer des Übergangs](/de/utilities/animation/animation-transition-duration/)
- [Verzögerung des Übergangs](/de/utilities/animation/animation-transition-delay/)
- [Allgemeine Eigenschaft des Übergangs](/de/utilities/animation/animation-transition-property/)
