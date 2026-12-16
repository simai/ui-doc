---
title: "Zeilenlänge"
description: "Begrenzt die Breite eines Textblocks auf eine gut lesbare Anzahl von Zeichen."
---

# Zeilenlänge

`measure-*` begrenzt die maximale Breite eines Blocks auf 52, 80 oder 96 Zeichen. Verwenden Sie die Klassen für Artikelabsätze, Beschreibungen und Formulare, damit Zeilen auf breiten Bildschirmen nicht die ganze Breite ausfüllen.

## Beispiel

### Werte

Die Hintergrundfarbe zeigt die Breite des Blocks.

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### Bildschirmbreite

Ändern Sie die Breite des Vorschaufensters. Ab `lg` werden die Zeilen länger.

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:measure`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## Verwendung

Die Breite entspricht einer Stufe der Breitenskala `--sf-measure-*`. Ein Zeichen wird als halbe Grundschriftgröße (`--sf-measure--char`) angesetzt, eine Stufe als N solcher Zeichen. Die Grenze passt sich dadurch an Schriftgröße, Dichte und Browserschriftgröße an, sodass ungefähr gleich viele Zeichen in eine Zeile passen.

| Klasse | Breite | Bei Schriftgröße 16 | Einsatzbereich |
| :--- | :--- | :--- | :--- |
| `measure-narrow` | `--sf-measure-52` | 416 px | Schmale Spalten, Beschriftungen, Text neben Bildern |
| `measure` | `--sf-measure-80` | 640 px | Fließtext |
| `measure-wide` | `--sf-measure-96` | 768 px | Nachschlagetexte und Tabellen im Fließtext |

Die übrigen Breitenstufen von 20, 28, 36, 44 und 64 Zeichen stehen über die Klassen [`w-measure-*`, `max-w-measure-*` und `min-w-measure-*`](/de/utilities/sizes/width/) zur Verfügung.

```html
<article class="measure">
  <p>Absatz eines Artikels…</p>
</article>
```

## Einschränkungen

- Die Klasse setzt ausschließlich `max-width`. Zentrieren Sie den Block bei Bedarf mit den Außenabständen `m-inline-auto` oder über das Layout seines Elternelements.
- Je nach Breite der Buchstaben und bei nichtproportionalen Schriften kann eine Zeile mehr oder weniger Zeichen enthalten als der angegebene Richtwert.

## Siehe auch

- [Schriftgröße](/de/utilities/typography/text-size/)
- [Maximale Breite](/de/utilities/sizes/max-width/)
