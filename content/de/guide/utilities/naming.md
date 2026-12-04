---
title: "Aufbau eines Klassennamens"
description: "Die Namen der Hilfsklassen folgen einem festen Schema."
---

# Aufbau eines Klassennamens

Die Namen der Hilfsklassen folgen einem festen Schema. Wenn Sie es kennen, erkennen Sie auch ohne Referenz, welche Eigenschaft eine Klasse ändert und unter welchen Bedingungen sie gilt.

## Allgemeines Namensschema

Ein Klassenname setzt sich aus mehreren Teilen zusammen. Nur die Eigenschaft und ihr Wert sind zwingend erforderlich.

```text
[-][Voraussetzung:][Beschränkung-]Eigenschaft[-Parameter]-Wert
```

| Teil | Beispiel | Was bedeutet |
| :--- | :--- | :--- |
| Minuszeichen | `-m-2` | Negatives Wert |
| Voraussetzung | `md:`, `hover:`, `cq-md:` | Unter welchen Bedingungen gilt die Regel (vgl. [Voraussetzungen für die Anwendung](/de/guide/utilities/conditions/)) |
| Beschränkung | `min-`, `max-` | Untere oder obere Grenze der Eigenschaft |
| Eigenschaft | `p`, `w`, `bg`, `gap` | Welche Eigenschaft wird geändert? |
| Parameter | `x`, `top`, `inline-start` | Achse, Seite oder Ecke |
| Wert | `2`, `1/2`, `c4`, `primary` | Welwert wird verwendet (siehe [Werte](/de/guide/utilities/values/)) |

Beispiele für die Analyse:

| Klasse | Auffassung |
| :--- | :--- |
| `p-2` | innerer Abstand an allen Seiten, Stufe `2` der Skalenschritte |
| `md:p-x-4` | von `md` – innerer Abstand entlang der Zeilenachse, Stufe `4` |
| `max-w-screen` | maximale Breite – Breite des Fensters |
| `radius-top-inline-end-2` | Abrundung des oberen Eckpunkts an der Seite des Endes der Zeile, Stufe `2` |
| `hover:bg-primary` | beim Hinzufügen — Hintergrundfarbe `primary` |
| `-lg:m-2` | von `lg` — negativer äußerer Abstand der Stufe `2` |

## Eigenschaftsname oder Abkürzung

Meist enthält der Klassenname den Namen der CSS-Eigenschaft oder einen leicht erkennbaren Teil davon. Beispiele sind `overflow-y-auto`, `opacity-5`, `rotate-45` und `order-first`. Für häufig verwendete Eigenschaften gibt es Abkürzungen:

| Bezeichnung | Eigenschaft | Beispiel |
| :--- | :--- | :--- |
| `m`, `p` | `margin`, `padding` | `m-auto`, `p-2` |
| `w`, `h` | `width`, `height` | `w-full`, `h-screen` |
| `bg` | Hintergrund | `bg-primary`, `bg-cover` |
| `color` | Farbe des Textes | `color-on-surface` |
| `z` | `z-index` | `z-8`, `z--1` |
| `col`, `row` | Anordnung in Gitter und Abstände | `col-span-2`, `row-gap-1` |
| `items`, `self`, `content` | Ausrichtung in Flex und Grid | `items-cross-center` |

Wenn ein Wert eine Eigenschaft eindeutig bestimmt, wird der Namen der Eigenschaft ganz weggelassen. So sind die Klassen für Darstellung (`block`, `flex`, `grid`, `hidden`), Positionierung (`static`, `relative`, `absolute`, `sticky`, `fixed`), Schriftfamilie (`sans`, `serif`, `mono`), Schriftart (`bold`, `italic`) und Textablauf (`truncate`) konstruiert.

Abkürzungen werden nicht automatisch generiert. Bei der Breite gibt es `w-`, bei der Transparenz der kurzen Form gibt es jedoch `o-` – es gibt nur `opacity-`. Der genaue Name müssen Sie im Handbuch der Werkzeuge überprüfen.

## Parameter für Achsen, Seiten und Ecken

Der Parameter klärt, zu welchem Teil des Elements die Eigenschaft gehört. Er steht direkt nach dem Eigenschaftsname.

**Achsen.** `x` – horizontale Achse, `y` – vertikale Achse: `overflow-x-auto`, `gap-y-2`, `scale-x-2`. Zur Ausrichtung werden in Flex und Grid die Ausrichtungsachsen verwendet: `main` – Hauptachse (in Richtung des Flusses), `cross` – Querachse. So sind `items-cross-center` und `self-main-end` ausgelegt.

**Seiten.** Vertikale Seiten werden physikalisch bezeichnet als `top`, `bottom`. Horizontale Seiten werden logisch bezeichnet als `inline-start` (Anfang der Zeile) und `inline-end` (Ende der Zeile). Im Dokument von links nach rechts ist der Anfang der Zeile links; im Dokument von rechts nach links ist der Anfang der Zeile rechts.

```html
<p class="p-inline-start-2 m-bottom-1">…</p>
```

Die horizontalen Seiten und die Ausrichtung werden ausschließlich durch logische Namen geschrieben: `p-inline-start-*`, `m-inline-end-*`, `inline-start-0`, `text-start`, `float-inline-start`. Physikalische Namen wie `left` und `right` existieren bei diesen Tools nicht. Dafür gibt es den Grund in [Thema und Richtung des Schreibens – keine Bedingungen](/de/guide/utilities/conditions/#farbschema-und-schreibrichtung).

Beide Seiten der Achse verfügen über ein paar Parameter. Bei der inneren Abstandsfläche handelt es sich um `x` und `y` (`p-x-2`, `p-y-2`), bei der äußeren um `inline` und `block` (`m-inline-auto`, `m-block-2`). Beide Varianten sind logisch: `p-x-2` bestimmt ebenfalls `padding-inline-start` und `padding-inline-end`. Das Paar `m-x-*` und `p-inline-*` existiert nicht.

**Winkel.** Ein Winkel wird durch zwei Seiten definiert: zuerst die vertikale, dann die logische horizontale – `radius-top-inline-start-2`, `radius-bottom-inline-end-1/2`. Die ganze Seite wird durch ein einziges Wort beschrieben: `radius-top-2`, `radius-inline-end-2`.

Der Parameter unterscheidet sich vom Wert dadurch, dass danach immer ein Wert folgt. In `p-top-2` ist das Wort `top` ein Parameter. In `bg-top` oder `text-start` ist das gleiche Wort ein Wert.

## Grenzen mit `min-` und `max-`

Grenze definiert den Grenzwert der Eigenschaft und wird **vor** dem Eigenschaftsname gesetzt: `min-w-0`, `min-w-fit`, `max-w-full`, `max-w-screen`, `max-h-screen`.

```text
max-w-screen
│   │ └──── Wert
│   └────── Eigenschaft
└────────── Beschränkung
```

Dieses Limit unterscheidet sich vom Wert mit ähnlicher Bezeichnung: im `w-min` ist das Wort `min` – Wert („Breite nach dem minimalen Inhalt“), im `min-w-0` hingegen ein Limit.

## Negative Werte

Negatives werden mit einem Minus **vor der ganzen Klasse** angegeben, einschließlich der Bedingung: `-m-2`, `-m-top-1`, `-translate-x-1`, `-lg:m-2`. Ein Minus ist nur dann erlaubt, wo ein negatives Wertesinn besteht: bei externen Abständen, Positionen oder Verschiebungen. Ein negativer innerer Abstand existiert nicht.

Besonderer Fall – `z--1`: Hier wird der Minuszeichen dem Wert selbst zugeordnet (`z-index` mit dem Wert `-1`), daher folgt es nach dem Bindestrich.

## Sonderzeichen in Klassennamen

In der Benutzeranweisung treten Kolons (`md:p-2`) und Schrägstriche (`w-1/2`) auf. In dem Attribut `class` werden sie so geschrieben wie sie sind. Im CSS-Selektor und in `querySelector` müssen sie escaped werden: `.md\:p-2`, `.w-1\/2`.

**Siehe auch:** [Werte](/de/guide/utilities/values/) – Werte; [Aktionsschaltbedingungen](/de/guide/utilities/conditions/) – Bedingungen; [Thema und Schreibrichtung – keine Bedingungen](/de/guide/utilities/conditions/#farbschema-und-schreibrichtung) – logische Seiten.
