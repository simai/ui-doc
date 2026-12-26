---
title: "Zeichenabstand"
description: "Verringert oder vergrößert den Abstand zwischen den Buchstaben."
---

# Zeichenabstand

`tracking-*` legt den Zeichenabstand fest. Ein etwas größerer Abstand eignet sich für kurze Beschriftungen in Großbuchstaben. Bei großen Überschriften kann ein engerer Abstand sinnvoll sein, wenn der normale Satz zu locker wirkt.

## Beispiel

Über jedem Beispiel steht die verwendete Klasse.

:::example {id="utilities/typography/letter-spacing" label="Skala für den Zeichenabstand"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

Die bisherigen Klassennamen und ihre Nachfolger finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## Verwendung

Der Abstand ist in `em` angegeben und skaliert mit der Schriftgröße.

```html
<p class="uppercase tracking-wider text-1/2">Abschnitt</p>
<h1 class="text-12 tracking-tight">Große Überschrift</h1>
```

`tracking-no-tracking` setzt den zusätzlichen Zeichenabstand auf null. Damit können Sie einen vom Elternelement geerbten Wert zurücksetzen.

## Einschränkungen

- In längeren Texten erschwert ein zu großer Zeichenabstand das Erfassen ganzer Wörter. Verwenden Sie ihn vor allem für kurze Beschriftungen.
- Die Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Textgestaltung](/de/utilities/text-formatting/text-formatting-text/)
- [Schriftgröße](/de/utilities/typography/text-size/)
