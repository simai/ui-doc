---
title: "Eckenradius"
description: "Rundet die Ecken des Elements vollständig, an den Seiten oder an einem einzigen Eckpunkt – entweder nach einer Skala von Radien oder nach der semantischen Rolle."
---

# Eckenradius

Die Klassen `radius-*` setzen `border-radius` anhand der Radiusskala des Frameworks. Sie können alle Ecken, die zwei Ecken einer Seite oder eine einzelne Ecke abrunden.

## Beispiel

### Skala

Die Stufen gehen vom rechten Winkel zur Kreislinie. Jeder Probe ist eine Klasse zugeordnet, die sie abrundet.

:::example {id="utilities/border/border-radius" label="Skala der Eckenradien"}
:::

### Sinnliche Reichweiten

`radius-ui` — Kontrollwinkel, `radius-surface` — Blockwinkel. Der eingeschlossene Kontrollwinkel ist kleiner als der Winkel des Blocks, in dem er enthalten ist.

:::example {id="utilities/border/border-radius-semantic" label="Semantische Eckenradien und alternative Namen"}
:::

### Seiten

Die Seite der Klasse rundet zwei Ecken dieser Seite ab und lässt die übrigen geraden bleiben.

:::example {id="utilities/border/border-radius-sides" label="Beide Ecken einer Seite abrunden"}
:::

### Winkel

Die Ecke wird durch eine Kurve abgerundet. Die horizontale Seite wird logisch benannt, weshalb bei Schreibrichtung von rechts nach links die Ecke auf die andere Seite übergeht.

:::example {id="utilities/border/border-radius-corners" label="Eine einzelne Ecke abrunden"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: auf engen Bildschirmen sind die Ecken eckig, ab der Breite `md` werden sie abgerundet, ab der Breite `xl` wird die Struktur zu einer Kapselform.

:::example {id="utilities/border/border-radius-responsive" label="Eckenradius je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `radius-{Wert}` | `border-radius: var(--sf-radius-{Wert})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{Wert}` | `border-start-start-radius: var(--sf-radius-{Wert}); border-start-end-radius: var(--sf-radius-{Wert})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{Wert}` | `border-end-start-radius: var(--sf-radius-{Wert}); border-end-end-radius: var(--sf-radius-{Wert})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{Wert}` | `border-start-start-radius: var(--sf-radius-{Wert}); border-end-start-radius: var(--sf-radius-{Wert})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{Wert}` | `border-start-end-radius: var(--sf-radius-{Wert}); border-end-end-radius: var(--sf-radius-{Wert})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{Wert}` | `border-start-start-radius: var(--sf-radius-{Wert})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{Wert}` | `border-start-end-radius: var(--sf-radius-{Wert})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{Wert}` | `border-end-start-radius: var(--sf-radius-{Wert})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{Wert}` | `border-end-end-radius: var(--sf-radius-{Wert})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:radius-0`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; ab lg: var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; ab lg: var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); ab lg: var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); ab lg: var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-radius-1\/3)`.

## Anwendung

### Skala

Die ersten vier Stufen sind unabhängig von der Breite gleich; ab `radius-2` auf Bildschirmen mit der Breite `lg` sind die Winkel größer.

| Klasse | Token | Bis `lg` | Ab `lg` |
| :--- | :--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px | 2px |
| `radius-1/2` | `--sf-radius-1\/2` | 4px | 4px |
| `radius-1` | `--sf-radius-1` | 8px | 8px |
| `radius-2` | `--sf-radius-2` | 12px | 16px |
| `radius-3` | `--sf-radius-3` | 16px | 24px |
| `radius-4` | `--sf-radius-4` | 24px | 32px |
| `radius-rounded` | `--sf-radius-rounded` | 1000px | 1000px |

Die Werte sind angegeben bei `1rem = 16px`. Die Skala ist in `rem` definiert, weshalb die Winkel mit dem Kegel zunehmen.

### Sinnliche Reichweiten

Sie werden nach der Zuweisung, nicht nach der Nummer, entnommen; ihr Wert wird der Skala entnommen.

| Klasse | Token | Wert | Wohin? |
| :--- | :--- | :--- | :--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2` — 4px | Kleiner Kontrol: Feld, Knopf, Schaltfläche |
| `radius-surface` | `--sf-radius--surface` | `radius-1` — 8px | großer Block: Karte, Panel, modales Fenster |

Ein gewöhnlichem Komponenten-Klasse braucht ein Radius-Klasse nicht: Er befindet sich bereits auf seiner semantischen Rolle. Eine Klasse wird genommen, wenn ein konkreter Element von dieser Rolle abweichen soll.

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">Eingerichteter Block</div>
</section>
```

### Seiten und Ecken

Jedes Wert der Skala und jeder sinnbezogenen Radius ist in den Optionen für die Seite und für einen Winkel enthalten. Die horizontalen Seiten werden logisch benannt – `inline-start` und `inline-end` – daher tauschen sie sich bei Schreibrichtung von rechts nach links.

| Vorlage | Was rundet aus |
| :--- | :--- |
| `radius-top-{Wert}` | beide oberen Winkel |
| `radius-bottom-{Wert}` | beide unteren Ecken |
| `radius-inline-start-{Wert}` | beide Winkel von der Zeilenbeginnseite |
| `radius-inline-end-{Wert}` | beide Winkel an der Endstelle der Zeile |
| `radius-top-inline-start-{Wert}` | oben rechts am Anfang der Zeile |
| `radius-top-inline-end-{Wert}` | oben rechts am Ende der Zeile |
| `radius-bottom-inline-start-{Wert}` | Unterer Rand am Anfang der Zeile |
| `radius-bottom-inline-end-{Wert}` | Unterer Rand am Ende der Zeile |

Die Überschrift und der Fuß der Karte werden an ihrer Seite abgerundet, um gemeinsam den Winkel der Karte zu wiederholen:

```html
<div class="radius-top-surface">Kartenkopf</div>
<div class="radius-bottom-surface">Unterabschnitt der Karten</div>
```

### Andere Namen

- `radius-square` — das gleiche wie `radius-0`.

Klassen `radius-round` und `radius-default` wurden entfernt. Statt `radius-round` schreiben Sie `radius-rounded`; anstatt `radius-default` – `radius-surface` für den Block oder `radius-ui` für den Controller.

## Einschränkungen

- Klassen für Seiten und Winkel basieren auf logischen Eigenschaften (`border-start-start-radius` und benachbarte). Für Browser, die diese Funktion nicht unterstützen, legt das Layout physikalische Winkel über dem Attribut `dir="rtl"` des Elternelements fest.
- Das Rundet schneidet den Inhalt nicht ab: Ein Kind, dessen Bild oder Hintergrund außerhalb der Ecken liegt, benötigt `overflow-hidden` auf demselben Element.
- Das Familie besitzt keine Zustandspräfixe: der Radius ändert sich weder beim Hervorheben noch beim Fokus.

## Siehe auch

- [Grenzendiene](/de/utilities/border/border-width/)
- [Farbe der Grenze](/de/utilities/border/border-color/)
- [Grenzen](/de/guide/size-and-type/borders-and-radii/#rahmen)
