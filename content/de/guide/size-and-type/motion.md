---
title: "Bewegung"
description: "Welche Klassen die Variablen für Dauer und Bewegungskurven verwenden und wie Sie das Tempo für das gesamte Projekt oder einen einzelnen Bereich anpassen."
---

# Bewegung

Die Geschwindigkeit und der Charakter der Bewegung im SIMAI Framework werden durch Variablen auf `:root` bestimmt: drei Dauerwerte und vier Kurven. Klassen von Übergängen und Animationen sowie Komponenten lesen diese Variablen, weshalb die Geschwindigkeit an einem Ort variiert.

## Einsatzbereich

Öffnen Sie diese Seite, wenn dem Element ein glatter Übergang benötigt wird, wenn der Projekt-Entwickler das Bewegen im gesamten Interface beschleunigen oder verlangsamen möchte oder wenn der Komponente die gleiche Kurve wie den Framework-Komponenten gewünscht ist.

## Variablen

| Variable | Wert | Verwendung |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | kurzer Reaktionszeit: Farbwechsel, Mauszeigerpositionierung |
| `--sf-duration-normal` | `0.3s` | normale Übergänge; die Klassen werden standardmäßig verwendet |
| `--sf-duration-slow` | `0.5s` | großes Verschieben, große Fläche |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | Kurve der Klasse `animation` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | Bewegung innerhalb der Oberfläche; die Übergangsklassen verwenden diese Kurve |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | Erscheinung: schneller Start und sanfter Stopp |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | Verschwinden: bestimmt Abzug ohne Verzögerung |

Eintreten und Vergehen – unterschiedliche Kurven: eine Schicht, die entlang derselben Kurve verschwindet, wie sie eintritt, scheint langsamer zu sein, als sie tatsächlich ist.

## Eigenschaften mit Übergängen

Das Kern-Element legt keinen Übergang für alle Elemente fest: Sobald eine Klasse nicht vorhanden ist, ändert sich die Eigenschaft sofort. Der Übergang umfasst eine Klasse:

- `transition`, `transition-colors`, `transition-opacity`, `transition-transform` und andere Klassen [Eigenschaften des Übergangs](/de/utilities/animation/animation-transition-property/) nehmen die Dauer `--sf-duration-normal` und die Kurve `--sf-ease-move`;
- `duration-fast`, `duration-normal`, `duration-slow` bestimmen die Dauer einer der Variablen; ohne Klasse des Eigenschaftsübergangs umfasst der Übergang alle Eigenschaften. Auf einen Element mit der Klasse `transition-*` werden sie nicht gesetzt: Beide bestimmen die Dauer, und der Gewinner hängt von der Reihenfolge der Stylesheets ab – ändern Sie die Dauer der Variablen wie im folgenden Beispiel;
- `animation` startet eine animierte, glatte Erscheinung mit der Dauer `--sf-duration-normal` und der Kurve `--sf-animation`; `animation-duration-fast`, `animation-duration-normal` und `animation-duration-slow` ändern ihre Dauer.

Die Kurven der Klassen `--sf-ease-enter` und `--sf-ease-exit` besitzen keine: Sie werden von Komponenten verwendet, die Eingang und Ausgang haben, beispielsweise Benachrichtigungen und die Ausklappleiste. Verwenden Sie sie ebenfalls in Ihrem CSS.

Das Kernsystem schaltet die Bewegung nicht über die Systemeinstellung „Bewegung verringern“ aus. Falls dies für den Projektumfang erforderlich ist, legen Sie bitte eine Regel selbst fest – ein Beispiel hierzu siehe unten.

## Beispiel

Führen Sie den Mauszeiger über die Markierungen: die Farbe ändert sich mit unterschiedlicher Dauer.

:::example {id="guide/fundamentals/motion" label="Dauer"}
:::

Der Übergang in Ihrem CSS – die gleichen Variablen:

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

Die Geschwindigkeit im gesamten Projekt oder in einem Block ändert sich durch das Neudefinieren der Variablen. Alles, was innerhalb von `--sf-duration-normal` gelesen wird, wird langsamer:

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

Bewegung im Systemkonfigurationsprozess:

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
