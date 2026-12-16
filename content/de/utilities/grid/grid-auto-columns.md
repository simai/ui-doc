---
title: "Automatische Spaltenbreite"
description: "Legt die Breite der Spalten fest, die das Gitter selbst erstellt, ohne ein Vorlage zu verwenden."
---

# Automatische Spaltenbreite

Die Klassen `auto-cols-*` setzen `grid-auto-columns`. Sie bestimmen die Breite der Spalten, die das Grid zusätzlich zu seiner Spaltenvorlage anlegt. In Verbindung mit `grid-flow-col` eignen sie sich für Schaltflächenleisten, Registerkarten oder Kartenreihen mit variabler Länge.

## Beispiel

### Spaltenbreiten

Gitter mit `grid-flow-col` ohne Spaltenvorlage: Jedas Element erhält eine eigene Spalte. Die Bezeichnung über dem Beispiel – Klasse des Containers.

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:auto-cols`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `auto-cols` — nach dem Inhalt, der freie Platz wird zwischen den Spalten aufgeteilt. Dies ist der Standardwert.
- `auto-cols-min` — nach dem längsten Wort: der Text wird umgesetzt, die Spalten sind die dichtesten.
- `auto-cols-max` — nach dem Text ohne Umbrüche; freies Platz bleibt.
- `auto-cols-fr` — Spalten gleicher Breite, unabhängig von der Anzahl.

### Knöpfe mit gleicher Breite

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">Zurück</button>
  <button type="button">Arbeitsschritt speichern</button>
  <button type="button">Darauf folgt</button>
</div>
```

## Einschränkungen

- Klassen wirken nur auf Spalten außerhalb des Templates: bei `grid-col-*` gelten sie den Spalten, die durch die Elemente rechts vom Template hinzugefügt wurden.

## Siehe auch

- [Automatisches Netzgenerierung](/de/utilities/grid/grid-auto-flow/)
- [Automatischer Zeilenabstand der Gitterstruktur](/de/utilities/grid/grid-auto-rows/)
- [Spaltendefinition für Grid](/de/utilities/grid/grid-template-columns/)
