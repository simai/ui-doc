---
title: "Mauszeiger"
description: "Legt den Mauszeiger für einen Element fest: Hand, Verbot, Warten, Ziehen, Größe ändern."
---

# Mauszeiger

Die Klassen `cursor-*` setzen `cursor`. Sie legen fest, welche Form der Mauszeiger über einem Element annimmt.

## Beispiel

### Aktionen und Zustände

Positionieren Sie den Mauszeiger auf die Fläche: der Cursor ändert sich in das Aussehen der entsprechenden Klasse.

:::example {id="utilities/interactivity/cursor" label="Mauszeiger für Aktionen und Zustände"}
:::

### Größe durch Ziehen ändern

Mauszeiger für Grenzen und Ecken, an denen gezogen wird, sowie für Spalten- und Zeilenabspaltungen.

:::example {id="utilities/interactivity/cursor-resize" label="Mauszeiger für die Größenänderung"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `cursor-{Wert}` | `cursor: {Wert}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{Wert}-resize` | `cursor: {Wert}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

| Klasse | Wenn |
| :--- | :--- |
| `cursor-pointer` | Element ohne Link oder Knopf, das auf Klick reagiert |
| `cursor-not-allowed` | Die Aktion ist derzeit nicht verfügbar. |
| `cursor-wait`, `cursor-progress` | Lädt; der `progress` Schnittstelle bleibt aktiv |
| `cursor-grab`, `cursor-grabbing` | Element kann verschoben werden; zweiter — während der Verschiebung |
| `cursor-move` | Das Element bewegt sich in jede Richtung. |
| `cursor-text` | Der Text kann ausgewählt oder bearbeitet werden. |
| `cursor-help` | Dem Element ist eine Hinweismeldung zugeordnet. |
| `cursor-zoom-in`, `cursor-zoom-out` | Ein Klick vergrößert oder verkleinert das Bild |
| `cursor-col-resize`, `cursor-row-resize` | Trennungszeichen für Spalten oder Zeilen |
| `cursor-{Seite}-resize` | Grenze oder Winkel, an den gezogen wird: `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`, `ew`, `ns`, `nesw`, `nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">Karte öffnen</div>
<img src="photo.jpg" alt="Foto des Artikels" class="cursor-zoom-in">
```

Der Link mit `href` und der verfügbarer Mauszeiger-Taste definiert die Basis-Schicht des Frameworks; eine Klasse ist hier nicht erforderlich. Die Taste mit der Klasse `cursor-*` übernimmt den Aussehen aus der Klasse.

## Einschränkungen

- Der Cursor ist nur für Maus und Stylus verfügbar; auf einem Touch-Bildschirm zeigt die Klasse nichts an. Übergeben Sie den Cursor nicht mit einem Sinn, der für alle nötig ist.
- `cursor-not-allowed` erlaubt keinen Klick: dem Element fehlt der Attribut `disabled` oder ein Handler, der nichts tut.
- Bei dem Element mit [`pointer-event-none`](/de/utilities/forms/pointer-events/) wird der Mauszeiger nicht angezeigt.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Pointer-Ereignisse](/de/utilities/forms/pointer-events/)
- [Auswahl des Textes](/de/utilities/interactivity/user-select/)
- [Größenänderung](/de/utilities/forms/resize/)
