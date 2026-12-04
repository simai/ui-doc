---
title: "Abbildung"
description: "Zeigen Sie Bilder, Videos oder Illustrationen mit Beschriftung. Bestimmen Sie Seitenverhältnis und Einpassung im Rahmen."
profile: reference
---

# Abbildung

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Eine Abbildung zeigt ein Bild, Video oder eine Illustration in einem definierten Seitenverhältnis und mit einer Beschriftung darunter. Sie eignet sich für beschriftete Bilder oder einheitliche Bildrahmen in Artikeln und Galerien. Die Komponente basiert auf den nativen Elementen `figure` und `figcaption` und hat kein eigenes JavaScript.

## Beispiel

:::example {id="components/figure/overview" label="Abbildung im Format 16:9 mit Beschriftung"}
:::

## HTML-Struktur

`<figure class="sf-figure">` enthält `<div class="sf-figure-media">` mit dem Bild sowie optional eine Beschriftung in `<figcaption class="sf-figure-caption">`.

- `.sf-figure` erzeugt eine Spalte mit einer kleinen Lücke zwischen den Medien und der unteren Bildunterschrift.
- `.sf-figure-media` ist der Medienrahmen. Er klammert seinen Inhalt an die abgerundeten Oberflächenecken. Ein verschachtelter `img`, `video`, `svg`, `canvas`, `iframe` oder `picture` füllt seine Breite.
- `.sf-figure-caption` ist eine optionale Bildunterschrift in kleinem Seitentext mit der Rolle `--sf-on-surface-variant`. Fügen Sie nach der Zeile - ·-, zum Beispiel -Warehouse nach der Renovierung ein Fotoguthaben hinzu · Foto von Alex Parker.-

Geben Sie dem Bild `width` und `height` an, damit die Seite vorab Platz für es reserviert. Bei einem nur dekorativen Bild ist der `alt`-Text leer.

Der `content.figure`-Inhaltsblock verwendet diese Komponente (`props.ratio`: `auto`, `1/1`, `4/3`, `3/2`, `16/9`, `21/9`; `props.fit`: `cover` oder `contain`). `content.media` verwendet sie auch für Bilder. Siehe [Inhaltsblöcke](/de/guide/layouts/content-and-data/content-types/).

## Varianten

### Seitenverhältnis und Einpassung

`sf-figure--ratio-1x1`, `sf-figure--contain` • [Bezug](#css-klassen)

Ohne Verhältnis gesetzt, folgt der Rahmen dem Media-Seitenverhältnis. Verwenden Sie `sf-figure--ratio-1x1`, `-4x3`, `-3x2`, `-16x9`, oder `-21x9` für ein festes Verhältnis. Die Medien füllen den Rahmen und beschneiden an den Kanten. Mit `sf-figure--contain` bleibt das gesamte Bild sichtbar und der verbleibende Bereich nimmt die Rahmenfüllung (`--sf-surface-container`). Verwenden Sie es, um ein Logo oder Diagramm intakt zu halten.

:::example {id="components/figure/ratios" label="Dasselbe Bild in fünf Seitenverhältnissen"}
:::

:::example {id="components/figure/contain" label="Ausfüllen und Einpassen"}
:::

### Beschriftung auf dem Bild

`sf-figure--caption-over`, `sf-figure--caption-plate` • [Bezug](#css-klassen)

Standardmäßig steht die Bildunterschrift unter dem Bild. Für eine Beschriftung direkt auf dem Bild gibt es zwei Varianten. Mit `sf-figure--caption-over` steht weißer Text am unteren Rand auf einem dunklen Verlauf, der nach oben ausläuft. `sf-figure--caption-plate` legt einen gleichmäßig dunklen Streifen hinter den Text und eignet sich für lange Beschriftungen und unruhige Motive. Beide Varianten erreichen in beiden Farbschemata auf hellen und dunklen Bildern ein Kontrastverhältnis von 4,5:1. Benötigt die Beschriftung mehr Höhe als das Bild, wächst die Abbildung mit.

:::example {id="components/figure/caption-over" label="Beschriftung auf dem Bild"}
:::

### Beschriftung mit Autorenangabe

:::example {id="components/figure/author" label="Bildunterschrift mit Fotonachweis"}
:::

### Ohne Bild

`sf-figure--expressive` • [Bezug](#css-klassen)

Ein Medienrahmen ohne Bild zeigt die einfarbige Fläche `--sf-surface-container`. Auf der dekorativen Stufe (über `sf-figure--expressive` an der Abbildung oder `data-sf-style="expressive"` an der Seite bzw. am Container) entsteht ein Titelbild: Ein diagonaler Verlauf führt von einem Farbton der Fläche zur nächsten Stufe. Der auf der Abbildung oder einem übergeordneten Element gesetzte Farbton `sf-hue-<Name>` hat Vorrang, andernfalls gilt die Primärfarbe. Auf der Standardstufe `data-sf-style="strict"` bleibt die Fläche einfarbig.

:::example {id="components/figure/placeholder" label="Platzhalter und Titelbild ohne Bilddatei"}
:::

### Kachel

`sf-figure--tile`, `sf-figure--ratio-auto` • [Bezug](#css-klassen)

`sf-figure--tile` stellt ein Bild als Kachel dar, etwa in einer Galerie, beim Datei-Upload oder in einer Chatvorschau. Standardmäßig sind alle Kacheln quadratisch (1:1). Wählen Sie mit einer Formatklasse ein anderes gemeinsames Seitenverhältnis oder mit `sf-figure--ratio-auto` das Originalformat jedes Bildes. Form, Hintergrund und Eckenradius stehen bereits vor dem Laden fest, sodass die Inhalte beim Nachladen an ihrer Position bleiben. `sf-figure-grid` füllt die verfügbare Breite mit Spalten. Standardmäßig sind mindestens zwei Spalten vorgesehen, mit einer Kachelmindestbreite von 160 px. `sf-figure-grid--s` verwendet 96 px und mindestens drei Spalten, `sf-figure-grid--l` 240 px und mindestens eine Spalte. Der Abstand beträgt 8 px.

:::example {id="components/figure/tiles" label="Kacheln im Raster"}
:::

## Barrierefreiheit

Die Beschriftung ist mit dem Bild der native Layout-Struktur `figure` und `figcaption` verknüpft. Im Modus der erzwungenen Farben wird die Rahmenlinie in der Farbe `CanvasText` gezeichnet.
## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-figure` |
| Bestandteile | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| Modifikatoren | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-figure`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-figure-background-color` | Medienblock füllen, sichtbar um ein enthaltenes Bild oder Video. | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | Medienrahmen Randfarbe. | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | Medienrahmenrandbreite. Kein Rand erscheint, bis eine Breite gesetzt ist. | `var(--sf-0)` |
| `--sf-figure-radius` | Media Frame Eckradius. | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | Farbe der Unterschrift | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | Abstand zwischen Medien und Bildunterschrift: 8 bei allen Breiten, oder 4 in kompakter Dichte. | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-figure`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-figure--on` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))`: `var(--sf-style--expressive, 0)` | `background-size` |
| `--sf-figure--ramp` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-figure.sf-figure--caption-over > .sf-figure-caption`: `calc(var(--sf-space-4) * 4)` | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-figure--ratio-1x1`: `1 / 1` | `aspect-ratio` |
| `--sf-figure-grid--columns` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-figure-grid`: `2` | `grid-template-columns` |
| `--sf-figure-grid--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-figure-grid`: `var(--sf-space-1/3)` | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-figure-grid`: `var(--sf-f0)` | `grid-template-columns` |
