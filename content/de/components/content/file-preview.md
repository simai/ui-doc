---
title: "Dateivorschau"
description: "Zeigen Sie bei einem Dateianhang Dateityp oder Vorschaubild, Name, Größe und verfügbare Aktionen."
profile: reference
---

# Dateivorschau

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

Die Dateivorschau zeigt eine ausgewählte oder angehängte Datei als Zeile mit Typsymbol oder Vorschaubild, Namen, Größe und Aktionen. Verwenden Sie sie in Anhangslisten oder vor dem Absenden eines Formulars. Für Übertragungsfortschritt und erneutes Hochladen verwenden Sie den [Dateiupload](/de/components/forms/file-upload/).

## Beispiel

:::example {id="components/file-preview/overview" label="Dateivorschau"}
:::

## HTML-Struktur

Die Bestandteile von `sf-file-preview` stehen in einer Zeile. Auf den Symbolhalter `sf-file-preview-holder` mit `sf-icon` folgt der Hauptbereich `sf-file-preview-main` mit Dateiname `sf-file-preview-name` und Größe `sf-file-preview-size`. Am Ende stehen die Aktionen `sf-file-preview-actions`.

- Zeigt den Dateinamen als Text an. Das klassenbasierte Markup umhüllt einen langen Namen in zwei Zeilen und verkürzt das Ende mit einer Ellipse. Die intelligente Komponente reißt die Mitte, um die Erweiterung sichtbar zu halten.
- Im Holder – Symbol der Dateiart: `picture_as_pdf` für PDF, `table_chart` für Tabelle, `image` für Bild. Im Namen – Art, Größe und Datum durch „ · “.
- Die ausgewählte Datei beim Absenden des Formulars mit dem „Entfernen“-Symbol entfernen; bereits gespeicherte Datei mit der „Löschen“-Schaltfläche und einer Bestätigungslücke entfernen.
- Verwenden Sie native [icon-Buttons](/de/components/actions/icon-buttons/) für Aktionen und geben Sie den Dateinamen in jeden zugänglichen Namen ein.
- Der Aktionsblock ist optional. Ohne ihn zeigt die Vorschau den Icon-Container und den Namen an.
- Die Komponente hat keinen JavaScript eigenen. Die Anwendung übernimmt das Löschen und Downloads.
- Der Loader erkennt `sf-file-preview` Markup und lädt die Komponentenstile.

## Varianten

### Darstellung

`sf-file-preview--chip`, `sf-file-preview--tile` • [Bezug](#css-klassen)

Ohne Modifikator erscheint die Dateivorschau als Zeile einer Dateiliste. `sf-file-preview--chip` kennzeichnet einen Anhang in einer Nachricht. Der umrandete Chip ist 48 px hoch (auf dem Smartphone 44 px) und höchstens 18rem breit. Der Vorschaubereich misst 32 px. Unter dem einzeiligen Dateinamen stehen Typ und Größe. Das Schließsymbol hat Größe 1/2. `sf-file-preview--tile` eignet sich für eine Medienbibliothek. Auf das Bild im Format 4:3 folgen ein einzeiliger Dateiname und eine Zeile mit Dateityp und Schaltflächen der Größe 1/2.

:::example {id="components/file-preview/looks" label="Dateianhang und Kachel"}
:::

### Vorschaubild

In der Schublade steht ein Symbol für eine Datei oder für Bilder eine Miniatur `<img class="sf-file-preview-thumbnail">`: Sie füllt den Hafen mit Ausschnitten an den Rändern.

:::example {id="components/file-preview/thumbnail" label="Dateitypsymbol und Vorschaubild"}
:::

### Oberfläche

`sf-file-preview--surface` • [Bezug](#css-klassen)

Ohne Modifikator ist die Zeile transparent und integriert sich in die Liste oder das Feld. `sf-file-preview--surface` verleiht ihr eine eigene Hintergrundfarbe und einen inneren Abstand – für eine einzelne Datei auf der Seite.

:::example {id="components/file-preview/surface" label="Oberfläche"}
:::

### Kompakte Darstellung

`sf-file-preview--compact` • [Bezug](#css-klassen)

Die kompakte Ansicht zeigt nur den Dateityp Container `sf-file-preview-extension`, geeignet für ein dichtes Anbringungsraster oder Eingabefeld. Der Name ist optisch verborgen, so geben Sie den Container `role="img"` und setzen Sie `aria-label` auf den Dateinamen.

:::example {id="components/file-preview/compact" label="Kompakte Vorschau von drei Dateien"}
:::

## Zustände

### Deaktiviert

Die Klasse `disabled` oder `aria-disabled="true"` dämpft die ganze Zeile. Aktionsknöpfe erhalten zusätzlich den native `disabled`: die Klasse auf der Zeile blockiert sie nicht.

:::example {id="components/file-preview/disabled" label="Nicht verfügbare Datei"}
:::

### Wird geladen

Legen Sie beim Upload einen [Fortschrittsindikator](/de/components/feedback/progress-bar/) (`sf-file-preview-progress`) mit dem Prozentsatz unter dem Namen ein. Fügen Sie `aria-busy="true"` in die Zeile und lassen Sie nur die Absageaktion verfügbar.

:::example {id="components/file-preview/uploading" label="Datei wird hochgeladen"}
:::

### Fehler

`sf-file-preview--error` • [Bezug](#css-klassen)

Wenn ein Upload fehlschlägt, geben Sie die Zeile `sf-file-preview--error` an, erklären Sie die Ursache in `sf-file-preview-error` unter dem Namen und bieten Retry (`sf-file-preview-retry`) und Delete an. Verwenden Sie Wörter, um den Fehler neben der Farbe zu erklären.

:::example {id="components/file-preview/error" label="Dateiupload fehlgeschlagen"}
:::

## Barrierefreiheit

- Fügen Sie die Aktion und den Dateinamen in jede Schaltfläche ein, die zugänglich ist, z.B.       .Löschen Report.pdf. . .
- Ausblenden des Typ-Symbols (`aria-hidden="true"`) und geben Sie neben einem sichtbaren Namen `alt=""` ein Miniaturbild.
- Markieren Sie eine Liste von Dateien mit `<ul>` und `<li>` Elementen.
- Nach dem Löschen der Datei fokussiere den Cursor auf die benachbarte Datei oder auf die Schaltfläche zum Auswählen von Dateien und informiere über das Ergebnis im Statusbereich.
- Im kontrastreichen Modus haben der Icon-Container und die Oberfläche einen Rand in der Textfarbe.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-file-preview` |
| Bestandteile | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| Modifikatoren | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-file-preview`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-file-preview-background-color` | Zeilenfüllung. Transparent in Ruhe, oder die Containerfarbe mit `surface`. | `transparent`, je nach Oberflächenvariante |
| `--sf-file-preview-padding` | Zeilenpolsterung. Keine in Ruhe, oder ein Abstand Schritt mit `surface`. | `var(--sf-space-0)`, je nach Oberflächenvariante |
| `--sf-file-preview-radius` | Ecken der Zeile | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | Gap zwischen Thumbnail, Name und Aktionen. | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | Quadrat der Miniatur. | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | Thumbnail füllen Sie hinter dem Symbol. | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | Datei-Symbol im Thumbnail. | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-file-preview`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview.sf-file-preview--chip`: `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-holder`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-name`: `var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-name`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-size`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-size`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-size`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-height-1/2)` | `line-height` |

## Siehe auch

- [Datei herunterladen](/de/components/actions/download-file/)
- [Datei hochladen](/de/components/forms/file-upload/)
- [Dateivorschau intelligente Komponente](/de/smart/content/file-preview/)
