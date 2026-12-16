---
title: "Animationsart"
description: "Zeigt ein Element bei der Darstellung an – entweder durch Transparenz oder durch Verschiebung an einer der Seiten, einmal oder im Kreis."
---

# Animationsart

Die Klasse `animation` blendet ein Element beim Rendern ein. Richtungsklassen ergänzen eine kurze Bewegung von links, rechts oder unten. Mit `infinite` wiederholt sich die Animation endlos. Typische Anwendungsfälle sind neu eingeblendete Karten, Meldungen und Inhaltsblöcke.

## Beispiel

### Richtung

Jeder Proben wird im Kreis wiederholt, um die Bewegung sichtbar zu machen. Die Beschriftung ist eine Klasse, die die Richtung definiert.

:::example {id="utilities/animation/animation-type" label="Einblenden und Einschieben aus drei Richtungen"}
:::

### Einmal und um die Ecke

Ohne `infinite` erfolgt die Animation nur einmal – beim Zeichnen des Elements. Die Schaltfläche „Wiederholen“ entfernt und setzt wieder den Klasse `animation` auf dem linken Beispiel.

:::example {id="utilities/animation/animation-type-repeat" label="Einmalige und endlos wiederholte Animation"}
:::

### Sobald ein Element auf dem Bildschirm erscheint

Bei der Klasse `animation-on-view` wartet die Animation, bis ein Element mindestens 15 % der Bildschirmfläche einholt, und wird dann einmal ausgeführt. Scrollen Sie die Bereich: Die Karten werden schrittweise angezeigt, sobald sie im Bereich auftauchen.

:::example {id="utilities/animation/animation-on-view" label="Animation beim Eintritt in den sichtbaren Bereich"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## Anwendung

### Grundklasse und Richtung

`animation` bestimmt den Namen, die Dauer, die Kurve und das Füllen der Animation; die Klassen `animation-from-*` ändern nur den Namen. Deshalb wird die Richtung immer gemeinsam mit dem Basisklasse festgelegt: Ohne sie ist die Animationsdauer null und es erfolgt keine Bewegung.

```html
<div class="animation">Tritt auf</div>
<div class="animation animation-from-bottom">Steigt von unten auf</div>
```

Kleiner Versatz – 10px bei `1rem = 16px` (Token `--sf-b0`); das Element kommt aus der Transparenz an seine ursprüngliche Position.

### Dauer

Die Animation dauert standardmäßig `--sf-duration-normal` (0,3 s). Andere Dauer werden durch die Klassen [Dauer der Animation](/de/utilities/animation/animation-duration/):

```html
<div class="animation animation-from-left animation-duration-slow">Langsam</div>
```

### Wiederholen

`infinite` wiederholt die Animation unendlich. Er eignet sich für Indikatoren und Samples, aber nicht für Inhalte, die der Mensch liest: das kontinuierliche Bewegen ist störend.

```html
<div class="animation infinite">Wiederholt sich</div>
```

### Sobald ein Element auf dem Bildschirm erscheint

`animation-on-view` werden gemeinsam mit `animation` und gegebenenfalls mit der Richtungsklasse angezeigt. Das Framework-Kernmodul überwacht diese Elemente und startet eine Animation, sobald mindestens 15 % des Elements auf dem Bildschirm sichtbar werden. Ein sehr hoher Block beginnt, sobald sein Rand sichtbar wird. Die Animation wird nur einmal ausgeführt und bei einer Zurückscrollung nicht wiederholt. Elemente, die später auf der Seite hinzugefügt werden, warten ebenfalls auf ihre Reihe.

```html
<div class="animation animation-from-bottom animation-on-view">Tritt bei der Scrollung auf</div>
```

Ohne JavaScript und für den Fall, dass die Bewegungsreduktion in der Systeme aktiviert ist (`prefers-reduced-motion: reduce`), zeigt der Block sofort an, ohne zu warten. Diese Klasse ersetzt `wow` aus den früheren Versionen des Frameworks.

### Später starten

Die Animation beginnt, wenn ein Element mit der Klasse in den Dokument hinein gelangt oder wenn die Klasse auf dem Element angezeigt wird. Um ein Block bei einer Aktion anzuzeigen, fügen Sie die Klasse über ein Skript hinzu; um die Animation zu wiederholen, entfernen Sie die Klasse und setzen sie erneut.

## Einschränkungen

- Ohne `animation-on-view` wartet die Animation nicht darauf, dass das Element im Sichtbereich erscheint: der Block unter dem ersten Bildschirm wird sofort bei der Ladung sichtbar und der Benutzer sieht ihn nicht.
- Physische Richtungen: `animation-from-left` kommt von links und bei rechts-links-Schreibung von rechts.
- Klassen außer dem Warten auf `animation-on-view` berücksichtigen die Systemeinstellung zur Bewegungsreduktion nicht (`prefers-reduced-motion`). Falls die Bewegung keinen Sinn ergeben soll, deaktivieren Sie sie im Projektstil über den Medienabfrage-Style `prefers-reduced-motion: reduce`.
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Dauer der Animation](/de/utilities/animation/animation-duration/)
- [Allgemeine Eigenschaft des Übergangs](/de/utilities/animation/animation-transition-property/)
- [Verschiebung](/de/utilities/transform/transform-translate/)
