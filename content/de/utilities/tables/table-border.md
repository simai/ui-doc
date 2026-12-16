---
title: "Tabellenrahmen"
description: "Umrahmt jede Zelle der Tabelle sowie die gesamte Tabelle mit einem Rand."
---

# Tabellenrahmen

Mit `table-border` erhalten Tabellenzellen sichtbare Rahmen.

## Beispiel

Links Tabelle mit der Klasse `table`: Nur horizontale Linien unter den Zeilen. Rechts hinzugefügt `table-border`: Rahmen um jede Zelle.

:::example {id="utilities/tables/table-border" label="table und table table-border"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `table-border` | `.table-border > :not(caption) > * { border-width: var(--sf-px) var(--sf-0) }; .table-border > :not(caption) > * > * { border-width: var(--sf-0) var(--sf-px) }` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-px` | `1px` |
| `--sf-0` | `0` |

## Anwendung

Die Klasse wird auf das Element `table` gesetzt, zusammen mit `table`, der die Farbe der Linien und die Abstände der Zellen definiert:

```html
<table class="table table-border">
  <thead>…</thead>
  <tbody>…</tbody>
</table>
```

Die Linien nehmen den Farbton `--sf-table-border-color` aus der Klasse `table` – standardmäßig die Rolle `outline-variant`. Um die Linien einer Tabelle zu übermalen, legen Sie diese Variable auf der Tabelle fest.

## Einschränkungen

- Das Rahmen besteht aus Zeilen- und Zellgrenzen und ist nur dann vollständig sichtbar, wenn die Grenzen kombiniert sind – im Standardmodus der Tabelle auf der Seite mit der Klasse `table`. Ab `border-separate` werden die Zeilenbegrenzungen nicht gezeichnet.
- Die Klasse wirkt auf direkten Nachfolgern: `thead`, `tbody`, `tfoot` sowie auf ihre Zeichenketten. Die Signatur `caption` erhält keine Rahmenbeziehung.
- Es gibt keine Präfixe für die Bildschirmbreite und den Status.

## Siehe auch

- [Standardwerte für Tabellen](/de/utilities/tables/tables-default-parameters/)
- [Grenzen und Intervalle der Tabelle](/de/utilities/tables/table-border-spacing/)
