---
title: "Abstand der Unterstreichung"
description: "Rückt die Unterstreichung vom Text ab, damit sie die Unterlängen der Buchstaben nicht schneidet."
---

# Abstand der Unterstreichung

`decoration-offset-*` legt den Abstand zwischen Text und Unterstreichung fest. Vergrößern Sie ihn, wenn die Linie Unterlängen schneidet oder als Gestaltungselement deutlich unter dem Text stehen soll.

## Beispiel

Die Beispiele zeigen unterstrichenen Text mit unterschiedlichen Abständen zur Linie. Darüber steht jeweils die verwendete Klasse.

:::example {id="utilities/text-formatting/text-decoration-offset" label="Abstandsskala"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Verwendung

Der Abstand wirkt nur bei einer Unterstreichung. Verwenden Sie die Klasse an einem Element mit `underline` oder an einem Link. `decoration-offset-auto` stellt den vom Browser gewählten Abstand wieder her.

```html
<a class="underline decoration-offset-2" href="/de/">Dokumentation</a>
```

In Verbindung mit der Linienstärke `decoration-*` kann der Abstand einen aktiven Menüeintrag deutlich hervorheben.

## Einschränkungen

- Die Linien von `overline` und `line-through` behalten ihre Position.
- Die Werte der Skala sind in `rem` angegeben und skalieren nicht mit der Schriftgröße. Bei sehr großer Schrift wirkt derselbe Abstand daher kleiner.

## Siehe auch

- [Textdekoration](/de/utilities/text-formatting/text-decoration/)
- [Linienstärke](/de/utilities/text-formatting/text-formatting-thickness/)
