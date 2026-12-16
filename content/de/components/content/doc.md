---
title: "Dokumentationsansicht"
description: "Gestalten Sie Beispiele, Quelltexte, einleitende Absätze und Hintergrundflächen für technische Dokumentationen."
profile: reference
---

# Dokumentationsansicht

:badge[sf-doc]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Die Komponente gestaltet die Arbeitsflächen technischer Dokumentation: den Beispielbereich, den Quelltext darunter, den einleitenden Absatz und Hintergründe zur Darstellung von Transparenz. Sie eignet sich für Dokumentationen und Komponentenkataloge. Für Dokumentkarten in Anwendungen verwenden Sie normale Inhaltsflächen und Aktionskomponenten.

## Beispiel

:::example {id="components/doc/overview" label="Beispielbereich"}
:::

## HTML-Struktur

Der Block `sf-doc-example` enthält das Beispiel. Die übrigen Klassen sind voneinander unabhängig und gehören jeweils an das Element, das sie gestalten:

- `sf-doc-example` definiert einen Beispielbereich mit Füllung, Rand, Oberflächenradius und Polsterung. Wenn er anderen Inhalten folgt, erhält er auch einen oberen Rand.
- `sf-doc-pair` umhüllt ein Beispiel und seine Quelle, wobei beide innerhalb der Spaltenbreite gehalten werden.
- `sf-doc-source` zeigt scrollbaren Quellcode auf seiner eigenen Oberfläche an.
- `sf-doc-lead` stilisiert einen Blei-Absatz.
- `sf-doc-checkerboard` und `sf-doc-stripes` bieten nützliche Hintergründe.
- `sf-doc-code` verwendet eine Monospace-Schrift auf Inline-Code ohne Hintergrund, Polsterung oder reduzierte Größe von `code`.
- Das Release Stylesheet unterstützt immer noch `.example`, `.source`, `.t-lead`, `.t-source`, `.bg-stripes`, `.bg-stripes-white`, `.bg-stripes-blue` und `.bg-checkered`. Verwenden Sie `sf-doc-*`-Klassen für neue Markups.

Der Komponente gehört kein eigenes JavaScript: Die Code-Hervorhebung erfolgt mit [Highlight](/de/components/content/highlight/), das Kopieren mit [Clipboard](/de/components/actions/clipboard/).

## Varianten

### Einleitungstext

`sf-doc-lead` verwendet größeren Text in einer sekundären Farbe, um einen Abschnitt vor seinem detaillierten Inhalt einzuführen.

:::example {id="components/doc/lead" label="Einleitungsabsatz"}
:::

### Ergebnis und Quelltext

In `sf-doc-pair` folgt `sf-doc-example` dem `<pre class="sf-doc-source">`: Die unteren Ecken des Beispiels und die oberen Ecken des Quellcodes werden geradlinig, und die beiden Blöcke werden als einheitlich gelesen.

:::example {id="components/doc/source-pair" label="Beispiel und Quelltext"}
:::

### Hintergrund für Bedienelemente

`sf-doc-checkerboard` verwendet ein Kontrollbrett, um Transparenz in einem Bild oder einer Farbe zu zeigen. `sf-doc-stripes` verwendet Streifen, um einen Dienstprogramm- oder leeren Bereich zu markieren.

:::example {id="components/doc/patterns" label="Schachbrett- und Streifenhintergrund"}
:::

## Barrierefreiheit

- Die Komponente behandelt nur die Präsentation. Verwenden Sie die Seitenmarkierung, um Überschriften, Etiketten und Lesereihenfolge zu definieren.
- Der lange Quellcode wird innerhalb eines Blocks gesteuert; geben Sie ihm eine sichtbare Überschrift oder einen Header, falls auf der Seite mehrere Beispiele vorhanden sind.
- Ein Utility-Hintergrund ist dekorativ. Fördern Sie alle Informationen Benutzer müssen im Text lesen.
- Im kontrastreichen Modus haben Bereiche und Hintergründe eine Grenze in der Systemtextfarbe und das Muster wird zu einem soliden Systemhintergrund.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-doc`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-doc-pattern-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-doc-stripes`: `var(--sf-surface-area)` | `background-image` |

## Siehe auch

- [Syntax-Hervorhebung](/de/components/content/highlight/)
- [Kopieren in die Zwischenablage](/de/components/actions/clipboard/)
