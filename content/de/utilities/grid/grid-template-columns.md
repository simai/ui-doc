---
title: "Spaltenvorlage"
description: "Teilt den Grid-Container in die angegebene Anzahl Spalten mit gleicher Breite."
---

# Spaltenvorlage

Die Klassen `grid-col-*` setzen `grid-template-columns`. In einem [Grid-Container](/de/utilities/layout/display/) mit `grid` teilen sie den Platz in gleich breite Spalten. Die Elemente werden der Reihe nach auf diese Spalten verteilt.

## Beispiel

### Anzahl der Spalten

Unterschrift über dem Muster – Klasse des Containers.

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### Bildschirmbreite

Mit dem Präfix der Spaltenbreite gilt ab der angegebenen Breite und breiter. Ändern Sie die Fensterbreite: auf einem engen Bildschirm eine Spalte, ab der Breite `sm` zwei, ab der Breite `lg` vier.

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### Geschachtelte Netzwerk

`grid-col-subgrid` nimmt die Spalten der Elternnetzwerk: die Elemente des eingebetteten Blocks werden genau an die Spalten des Elterns angeordnet.

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{Wert}` | `grid-template-columns: repeat({Wert}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{Wert}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{Wert})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:grid-col-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## Anwendung

### Wie wird ausgewählt?

- `grid-col-1` … `grid-col-12` — Spalten gleicher Breite. Ein Element belegt mehrere Spalten mit den Klassen [`col-span-*`](/de/utilities/grid/grid-column/).
- `grid-col-none` — entfernt den Vorlage: Säulen werden automatisch erstellt, ihre Breiten werden durch Klassen [`auto-cols-*`](/de/utilities/grid/grid-auto-columns/).
- `grid-col-subgrid` — für den Block, der selbst in dem Gitter liegt und mehrere Spalten einnimmt.

### Kartennetzwerk

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>Kartenansicht</article>
  <article>Kartenansicht</article>
  <article>Kartenansicht</article>
</div>
```

### Zwölf Säulen

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">Leiste</aside>
  <main class="col-span-12 md:col-span-9">Inhalt von Pseudoelementen</main>
</div>
```

## Einschränkungen

- Säulen werden definiert als `minmax(0, 1fr)`: Ein langes Wort oder eine breite Abbildung verlässt die Säule nicht, sondern übertritt sie.
- Die Breiten der Spalten werden pro Klasse nicht festgelegt: Alle Spalten des Templates sind gleich.
- Die Spalten gehen in Richtung der Schrift: bei `dir="rtl"` ist die erste Spalte rechts.

## Siehe auch

- [Größe der Spalte des Gitters](/de/utilities/grid/grid-column/)
- [Gitterzeile-Vorlage](/de/utilities/grid/grid-template-rows/)
- [Intervalle zwischen den Elementen](/de/utilities/grid-and-flexbox-utilities/gap/)
- [Anzeigetyp eines Elements](/de/utilities/layout/display/)
