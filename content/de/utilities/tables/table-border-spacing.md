---
title: "Tabellenrahmen und Zellabstände"
description: "Führt die Zusammenführung der Grenzen benachbarter Zellen oder die Aufteilung von Zellen sowie die Eingabe des Abstands zwischen ihnen durch."
---

# Tabellenrahmen und Zellabstände

`border-collapse` führt angrenzende Tabellenrahmen zusammen. Mit `border-separate` bleiben die Rahmen getrennt. In diesem Modus bestimmen die Klassen `border-spacing-*` den Abstand zwischen den Zellen.

## Beispiel

### Gemeinsame und getrennte Grenzen

Jeder Zelle gehört ihre eigene Rahmen an. Die Rahmen der Nachbarn verschmelzen bei `border-collapse` zu einer Linie, bei `border-separate` bleibt jeder Zelle ihr eigener Rahmen.

:::example {id="utilities/tables/table-border-spacing" label="border-collapse und border-separate"}
:::

### Skala von Intervallen

Der Abstand zwischen den Zellen auf der Skala. Unter jeder Tabelle – eine Klasse.

:::example {id="utilities/tables/table-border-spacing-scale" label="Werte für border-spacing"}
:::

### Entlang einer Achse

`border-spacing-x-*` verschiebt die Spalten, `border-spacing-y-*` — die Zeilen.

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x und border-spacing-y"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{Wert}` | `border-spacing: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{Wert}` | `border-spacing: var(--sf-space-{Wert}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{Wert}` | `border-spacing: 0 var(--sf-space-{Wert})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; ab lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; ab lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; ab lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); ab lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); ab lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); ab lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); ab lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); ab lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); ab lg: var(--sf-e0)` |

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-space-1\/4)`.

## Anwendung

Der Intervall funktioniert nur im Modus der getrennten Grenzen, weshalb `border-spacing-*` gemeinsam mit `border-separate` gesetzt werden müssen:

```html
<table class="border-separate border-spacing-2">…</table>
```

Sobald es auf der Seite eine Tabelle mit der Klasse [`table`](/de/utilities/tables/tables-default-parameters/) gibt, erhalten alle `table`-Elemente den Stil `border-collapse: collapse`. Mit `border-separate` schalten Sie für eine Tabelle auf getrennte Rahmen um.

Skalierung der Intervalle – identisch mit den Abständen und auf großen Bildschirmen größer:

| Klasse | Bis `lg` | Ab `lg` |
| :--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px | 4px |
| `border-spacing-1/3` | 8px | 8px |
| `border-spacing-1/2` | 8px | 12px |
| `border-spacing-1` | 12px | 16px |
| `border-spacing-2` | 16px | 20px |
| `border-spacing-3` | 16px | 24px |
| `border-spacing-4` | 24px | 32px |
| `border-spacing-5` | 32px | 40px |
| `border-spacing-6` | 32px | 48px |
| `border-spacing-7` | 40px | 56px |
| `border-spacing-8` | 48px | 64px |

Die Werte sind in `1rem = 16px` angegeben.

## Einschränkungen

- `border-spacing-x-*` legt den Horizontallintervall fest und setzt das Vertikalintervall auf Null, `border-spacing-y-*` – im Gegenteil. Deshalb werden `border-spacing-x-4 border-spacing-y-2` nicht addiert: Ein einziger Klasseneinstellung gilt. Für verschiedene Intervalle an den Achsen legen Sie `border-spacing` entsprechend fest.
- Bis zur Breite `lg` ergeben die benachbarten Stufen `1/3` und `1/2`, `2` und `3`, `5` und `6` denselben Abstand.
- Klassen gelten nur für Tabellen und Elemente mit `display: table` und `inline-table`.
- Vorlagen für die Breite des Bildschirms und den Status existieren nicht.

## Siehe auch

- [Grenzen der Tabelle](/de/utilities/tables/table-border/)
- [Standardwerte für Tabellen](/de/utilities/tables/tables-default-parameters/)
- [Tabelle-Vorlage](/de/utilities/tables/table-layout/)
