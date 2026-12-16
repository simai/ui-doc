---
title: "Spaltenspanne"
description: "Gibt an, wie viele Spalten das Grid-Struktur das Element belegt."
---

# Spaltenspanne

Die Klassen `col-span-*` setzen `grid-column`. Sie legen fest, über wie viele Spalten sich eine Karte, ein Formularfeld oder ein Seitenbereich erstreckt.

## Beispiel

### Anzahl der Spalten

Gitter mit sechs Spalten. Jedas Element trägt seine Klasse.

:::example {id="utilities/grid/grid-column" label="col-span-2 … col-span-full und col-auto"}
:::

### Bildschirmbreite

Mit dem Präfix der Klassenspanne gilt ab der angegebenen Breite und breiter. Ändern Sie die Fensterbreite: Auf einem engen Bildschirm nimmt jedes Element die ganze Zeile ein, ab der Breite `md` werden zwei von sechs Spalten beansprucht.

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:col-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `col-span-1` … `col-span-12` — das Element belegt so viele Spalten, beginnend an der Position, an der die Layout-Verteilung es platziert hat.
- `col-span-full` — von der ersten bis zur letzten Spalte des Templates.
- `col-auto` — entfernt die Breite: das Element belegt eine Spalte.

Wo ein Element beginnt und endet, werden die Klassen [`col-start-*`](/de/utilities/grid/grid-column-start/) und [`col-end-*`](/de/utilities/grid/grid-column-end/) definiert.

### Feld des Formulars auf die gesamte Breite

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>Name <input type="text"></label>
  <label>Nachname <input type="text"></label>
  <label class="md:col-span-full">Kommentar <textarea></textarea></label>
</form>
```

## Einschränkungen

- `col-span-*` mehr als die Anzahl der Spalten des Templates fügt Spalten rechts vom Template hinzu und die Gitter wird breiter, als beabsichtigt.
- `col-span-full` umfasst nur die Spalten, die dem Muster [`grid-col-*`](/de/utilities/grid/grid-template-columns/) zugewiesen sind; in einem Netz ohne Muster nimmt ein Element eine Spalte ein.

## Siehe auch

- [Spaltendefinition für Grid](/de/utilities/grid/grid-template-columns/)
- [Anfangsposition der Schachtkolonne ](/de/utilities/grid/grid-column-start/)
- [Endposition der Schalungskolonne ](/de/utilities/grid/grid-column-end/)
- [Größen der Zeile des Gitters](/de/utilities/grid/grid-row/)
