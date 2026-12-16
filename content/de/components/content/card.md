---
title: "Karte"
description: "Fassen Sie Inhaltsblöcke auf einer gemeinsamen Fläche mit Hintergrund, dünnem Rahmen und abgerundeten Ecken zusammen."
profile: reference
---

# Karte

:badge[sf-card]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

Eine Karte fasst zusammengehörige Inhalte wie Überschrift, Absatz, Liste und Aktion auf einer eigenen Fläche mit dünnem Rahmen und abgerundeten Ecken zusammen. So lassen sich beispielsweise ein Katalogartikel, ein Tarif oder ein Beitrag vom Rest der Seite abheben. Die Komponente benötigt kein eigenes JavaScript.

## Beispiel

:::example {id="components/card/overview" label="Karte mit Überschrift"}
:::

## HTML-Struktur

Platzieren Sie die Inhaltsblöcke in `<div class="sf-card">`.

- Blocks innerhalb stehen in einer Spalte mit einem Abstand — Abstand des Textes im Rhythmus des Inhalts (`--sf-content--space-text`).
- Die Karte setzt Kinderränder zurück, so dass Überschriften und Absätze nicht ihren üblichen Seitenabstand hinzufügen.
- Die Karte hat keine Semantik. Falls ihr Inhalt eine Einzelartikel oder eine einzelne Link ist, wird dieser Element innerhalb der Karte platziert, nicht auf der Karte.

Der `content.card`-Inhaltsblock verwendet diese Komponente (`props.variant`: `default` oder `plain`). Ein `content.grid` mit Karten ordnet sie in Spalten an. Siehe [Inhaltsblöcke](/de/guide/layouts/content-and-data/content-types/).

## Varianten

### Ohne Rahmen

`sf-card--plain` • [Bezug](#css-klassen)

Verwenden Sie `sf-card--plain`, um das Spaltenlayout ohne Füllung, Rahmen oder Polsterung zu halten. Dies funktioniert für ein Kartenraster, das keine Frames benötigt.

:::example {id="components/card/plain" label="Karte mit und ohne Rahmen"}
:::

### Bestandteile

Verwenden Sie gewöhnliche Inhaltsblöcke innerhalb der Karte, wie eine Überschrift, Absätze, eine Liste und eine Schaltfläche. Sie bilden eine Spalte mit der Standard-Textlücke. Die Karte benötigt keine speziellen Teile. Verwenden Sie `sf-button--full-width` für eine Schaltfläche voller Breite.

:::example {id="components/card/composition" label="Tarifkarte"}
:::

### Kartenraster

Ein Raster legt Karten in einer Spalte auf einem Telefon und in zwei oder drei Spalten in größeren Größen. Markieren Sie eine Sammlung von ähnlichen Karten als `ul` Liste. Link die Überschrift so ein Bildschirmleser kündigt den Titel anstelle der gesamten Karte.

:::example {id="components/card/grid" label="Artikelliste mit drei Karten"}
:::

## Barrierefreiheit

Im erzwungenen Farbmodus verwendet der Rand `CanvasText`.
## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-card` |
| Bestandteile | `sf-card-header` |
| Modifikatoren | `sf-card--plain` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-card`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-card-background-color` | Ausfüllen der Karten. | `var(--sf-surface-card)` |
| `--sf-card-color` | Farbe des Textes der Karte. | `var(--sf-on-surface)` |
| `--sf-card-border-color` | Farbe der Kartenrandlinie | `var(--sf-outline-variant)` |
| `--sf-card-border-width` | Kartenrandbreite. | `var(--sf-px)` |
| `--sf-card-radius` | Eckenradius der Karte. | `var(--sf-radius--surface)` |
| `--sf-card-padding-block` | Polsterung über und unter dem Inhalt. | `var(--sf-space-2)` |
| `--sf-card-padding-inline` | Padding nach links und rechts des Inhalts. | `min(var(--sf-space-2), 8%)` |
| `--sf-card-gap` | Abstand zwischen den Inhaltsblöcken. | `var(--sf-content--space-text)` |
| `--sf-card-title-size` | Kartentitel Schriftgröße. | `var(--sf-heading-6--size)` |
| `--sf-card-title-weight` | Titel der Karte Schriftgewicht. | `var(--sf-text--font-weight-6)` |

```css
.sf-card {
  --sf-card-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-card`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-card--radius` | `var(--sf-card-radius, var(--sf-radius--surface))` | `border-radius`, `border-start-start-radius`, `border-start-end-radius` |

## Siehe auch

- Rezepte: [„Kartenformular“](/de/recipes/edit/record-card/), [„Dashboard mit Kacheln“](/de/recipes/notify/dashboard/), [„Einstellungsformular“](/de/recipes/edit/settings-form/)
