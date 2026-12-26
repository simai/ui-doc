---
title: "Animationsdauer"
description: "Legt fest, wie lang die Erscheinungsanimation dauert: schnell, normal oder langsam – je nach Token der Themenzeit."
---

# Animationsdauer

Die Klassen `animation-duration-*` legen die Dauer einer CSS-Animation mit einem der drei Zeit-Tokens fest. Kombinieren Sie sie mit [`animation`](/de/utilities/animation/animation-type/), wenn ein Element schneller oder langsamer als üblich erscheinen soll.

## Beispiel

Die drei Beispiele wiederholen dieselbe Animation von links mit unterschiedlicher Dauer. Die Beschriftung ist die Klasse der Dauer; auf den Mustern stehen ebenfalls `animation`, `animation-from-left` und `infinite`.

:::example {id="utilities/animation/animation-duration" label="Drei Animationsdauern"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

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
| `animation-duration-fast` | `--sf-duration-fast` | 0,1 s |
| `animation-duration-normal` | `--sf-duration-normal` | 0,3 s |
| `animation-duration-slow` | `--sf-duration-slow` | 0,5 s |

`animation` dauert bereits `--sf-duration-normal`, weshalb `animation-duration-normal` benötigt wird, um die normale Dauer zurückzugeben, falls sie oben geändert wurde. Kürzere Dauern eignen sich für kleine Elemente – Hinweise, Symbole; längere Dauern für große Blöcke, die einen bemerkbaren Weg durchlaufen.

```html
<div class="animation animation-from-bottom animation-duration-slow">
  Großer Block
</div>
```

### Dauer für das gesamte Projekt

Klassen lesen Zeittokens. Um alle Animationen und Übergänge eines Projekts gleichzeitig zu beschleunigen oder zu verlangsamen, ändern Sie die Zeittokens in der Theme, nicht in den Klassen der Elemente.

## Einschränkungen

- Klassen ändern ausschließlich CSS-Animationen (`animation-duration`). Die Dauer der Übergänge bei Mausbelegung und Fokus werden durch Klassen [dauerübergang](/de/utilities/animation/animation-transition-duration/).
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Art der Animation](/de/utilities/animation/animation-type/)
- [Dauer des Übergangs](/de/utilities/animation/animation-transition-duration/)
