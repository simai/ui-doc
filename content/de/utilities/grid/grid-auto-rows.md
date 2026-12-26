---
title: "Automatische Zeilenhöhe"
description: "Legt die Höhe der Zeilen fest, die die Gitternetzwerk selbst erstellt, ohne ein Vorlageformat."
---

# Automatische Zeilenhöhe

Die Klassen `auto-rows-*` setzen `grid-auto-rows`. Sie steuern die Höhe der Zeilen, die das Grid beim Hinzufügen weiterer Elemente automatisch anlegt. Damit lassen sich beispielsweise gleich hohe Zeilen erzeugen oder das Strecken auf die Containerhöhe verhindern.

## Beispiel

### Zeilenhöhe

Gitter mit drei Spalten auf einem Block mit angegebener Höhe; im zweiten Element zwei Textzeilen. Beschriftung über dem Beispiel – Containerklasse.

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:auto-rows`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `auto-rows` — nach dem Inhalt; die freie Höhe des Containers wird den Zeilen zugeteilt. Dies ist der Standardwert.
- `auto-rows-min` und `auto-rows-max` — im Inhalt ohne Dehnung; die freie Höhe bleibt unten.
- `auto-rows-fr` — Zeilen gleicher Höhe: die höchste bestimmt die Höhe aller.

### Karten gleicher Höhe

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>Kurzprofil</article>
  <article>Karte mit langem Beschreibung in mehreren Zeilen</article>
  <article>Kartenansicht</article>
</div>
```

## Einschränkungen

- Klassen gelten nur für Zeilen außerhalb des Musters [`grid-row-*`](/de/utilities/grid/grid-template-rows/).

## Siehe auch

- [Automatische Spaltenbreite der Tabelle](/de/utilities/grid/grid-auto-columns/)
- [Gitterzeile-Vorlage](/de/utilities/grid/grid-template-rows/)
- [Automatisches Netzgenerierung](/de/utilities/grid/grid-auto-flow/)
