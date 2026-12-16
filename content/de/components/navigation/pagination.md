---
title: "Seitennavigation"
description: "Teilen Sie lange Listen in Seiten auf und ermöglichen Sie den Wechsel zur nächsten, vorherigen oder einer bestimmten Seite."
profile: reference
---

# Seitennavigation

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Die Seitennavigation teilt lange Ergebnislisten auf, kennzeichnet die aktuelle Seite und ermöglicht den Wechsel zu einer benachbarten oder bestimmten Seite. Platzieren Sie sie direkt unter der Liste, zu der sie gehört.

Klassen zeichnen die Nummernzeile und das Seitennummer-Feld. Vorgefertigte Varianten – siehe [Smart-Pagination](/de/smart/navigation/pagination/) (Attribut `appearance`):

| Darstellung | Wie sieht es aus | Wo |
|:---|:---|:---|
| `field` | `⇤ ‹ [3] von 12 › ⇥` | dichte Tabelle |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | Site, Katalog oder Suchergebnisse |
| `arrows` | `‹ Zurück · Seite 3 · Weiter ›` | Seitenzahl ist unbekannt oder ungefähr |
| `cursor` | `Zum Anfang · Weiter ›` | Liste ohne Seitennummern oder letzte Seite |
| `more` | `Weitere anzeigen 20` | Leiste, Auswahl im Fenster |

Die Smart-Komponente enthält auch einen Bereichsanzeiger (-41–60 von 240) und einen Seitengrößenauswahler (-20 pro Seite ▾).

## Beispiel

:::example {id="components/pagination/overview" label="Seitennavigation unter der Liste mit Angabe des Bereichs"}
:::

## HTML-Struktur

`<nav class="sf-pagination">` enthält die Liste `sf-pagination-list` mit den Einträgen `sf-pagination-item`.

- Geben Sie dem `<nav>` root einen `aria-label`. Reservieren Sie die Navigationsregion für Seitensteuerungen. Zur Liste gehören der Bereich (-41–60 von 96) und der Seitengrößenauswahlor (-20 pro Seite ▾). Platzieren Sie sie neben dem `<nav>`.
- Anwenden `list-none m-0 p-0` auf `<ol class="sf-pagination-list">`. Jedes Element enthält eine Seitenzahl oder einen Pfeil. Die Elemente sind 8 px auseinander, oder 4 px bei kompakter Dichte.
- Jede Seitennummer ist ein `sf-page-number` mit den Hilfsklassen `flex items-cross-center content-main-center`. Der Eintrag entspricht einem Bedienelement der ersten Größenstufe. Er ist quadratisch und wird bei längeren Seitennummern breiter.
- Frühere und nächste Pfeile verwenden `sf-icon-button` mit `sf-icon-button--ghost`, `sf-icon-button--on-surface` und `sf-pagination-direction`, um den Pfeil in rechts nach links zu spiegeln.
- Die Komponente hat kein Skript. Die Anwendung oder intelligente Komponente liefert Zahlen, URLs und Navigation.
- Die übrigen Teile der Tabelle mit Klassen – die Anzahl der Zeilen (`sf-pagination-count`), die Markierung der ausgewählten Zeilen, der Bereich – bildet die intelligente Paginierung.

In einer schmalen Spalte, wie einer Seitenleiste oder Telefon-Layout, Seitensteuerungen schrumpfen auf die Breite ihrer Ziffern und die Reihe bleibt auf einer Zeile.

Steht eine Liste direkt auf der Seite, schließt sie unten mit einer Trennlinie ab. In einer Karte, auf grauem Hintergrund, in einem Block mit `bg-surface-*`, einem angedockten Bereich oder einem Dialog übernimmt dessen Kante oder Hintergrund den Abschluss. Die Trennlinie bleibt dort transparent, damit unmittelbar über dem Rahmen keine zweite Linie erscheint. Ihr Platz von einem Pixel bleibt erhalten, die Zeilenhöhe ändert sich also nicht. Die öffentliche Variable `--sf-pagination-divider-color` bestimmt sowohl diese Linie als auch die Linie der Zeile „Mehr anzeigen“. Hat die Seite einen eigenen Rahmen außerhalb der genannten Container, setzen Sie die Variable auf `transparent`:

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## Varianten

### Größe

`sf-pagination--size-1/2` • [Referenz](#css-klassen)

Ohne Modifikator entsprechen Nummern und Pfeile der ersten Größenstufe (40 px). `sf-pagination--size-1/2` verkleinert die gesamte Reihe auf Stufe 1/2 (32 px, Symbolgröße 20 px), etwa unter einer kompakten Tabelle. Verwenden Sie für die Pfeile `sf-icon-button--size-1`. Der Modifikator der Reihe verkleinert sie ebenfalls.

:::example {id="components/pagination/sizes" label="Größen 1 und 1/2"}
:::

### Links zu Seiten

Hat jede Seite eine eigene Adresse, verwenden Sie für Nummern und Pfeile Links (`<a href>`). So funktionieren die Navigation ohne JavaScript, das Öffnen in einem neuen Tab und das Kopieren der Adresse. Die Pfeile sehen wie Symbolschaltflächen aus, sind aber Links mit `rel="prev"` und `rel="next"`. An der ersten bzw. letzten Seite entfällt die Adresse des nicht verfügbaren Pfeils. Dieser erhält `aria-disabled="true"`. Verwenden Sie Schaltflächen, wenn ein Skript die Liste ohne Adressänderung umschaltet. Im Beispiel bleibt die Dokumentationsseite geöffnet, das Beispielskript verschiebt nur die Kennzeichnung der aktuellen Seite.

:::example {id="components/pagination/links" label="Nummern als Links"}
:::

### Großer Wertebereich

`sf-page-number--ellipsis` • [Referenz](#css-klassen)

Für eine lange Strecke, zeigen Sie die erste und letzte Seite, die aktuelle Seite, und seine Nachbarn. Stellen Lücken mit `sf-page-number--ellipsis`. Die Ellipse ist Klartext, erhält keinen Fokus, und hat `aria-hidden="true"` auf seinem Element.

:::example {id="components/pagination/long-range" label="Seitennummern mit Auslassungen"}
:::

### Eingabefeld für die Seitenzahl

Bei langen Listen, etwa in einer Tabellenansicht, steht die aktuelle Seitenzahl in einem Feld zwischen den Navigationspfeilen. Benutzer können eine beliebige Seitenzahl eingeben. `sf-pagination-page-field` enthält ein `sf-input` mit der Klasse `sf-pagination-page-input`. Ist die Gesamtzahl bekannt, folgt ein dezenter Hinweis wie „von 12“ in `sf-pagination-of`. Für die erste, vorherige, nächste und letzte Seite verwenden Sie Symbolschaltflächen mit `sf-pagination-direction`. Den Wechsel zur eingegebenen Nummer übernimmt Ihr Code. Die Smart-Komponente [`<sf-pagination>`](/de/smart/navigation/pagination/) erstellt diese Darstellung selbst. Sie berechnet aus `total` und `page-size` die Anzahl der Seiten, wechselt bei `Enter` zur eingegebenen Seite und meldet den Wechsel mit `sf-page-change`.

:::example {id="components/pagination/page-field" label="Eingabefeld für die Seitenzahl"}
:::

## Zustände

Die Nummer sieht wie eine transparente Schaltfläche aus: im Ruhezustand ohne Hintergrund, unter dem Mauszeiger und beim Klicken – mit Hintergrundfüllung. Diese Zustände zeigt der Komponente selbst.

### Aktuell

Klasse `selected` (oder `aria-current="page"`) hebt die aktuelle Seite mit einer sanften Füllung des Hauptfarbton `--sf-primary-container` ohne Rahmen hervor. Fügen Sie ihr `aria-current="page"` hinzu.

:::example {id="components/pagination/state-current" label="Gewöhnliche und aktuelle Seite"}
:::

### Deaktiviert

Die `disabled` Klasse dimmt eine Zahl. Legen Sie auch das `disabled` Attribut auf der Schaltfläche fest, um es aus der Fokusreihenfolge herauszuhalten. Deaktivieren Sie nicht verfügbare Pfeiltasten auf der ersten oder letzten Seite mit `disabled`, wie im Hauptbeispiel.

:::example {id="components/pagination/state-disabled" label="Deaktiviertes Nummernfeld"}
:::

### Fokus

Die Fokussierung erhält ein Ring-Element über `:focus-visible`. Im Beispiel wird die Fokussierung durch die Klasse `focus-visible` dargestellt, die vom CSS-Component gleichwertig mit dem Pseudoklasse gelesen wird.

:::example {id="components/pagination/state-focus" label="Nummernfeld mit Tastaturfokus"}
:::

## Verwendung

### Frühere Bezeichnungen

Die alte `sf-page-number--circle` Klasse gibt ein Quadrat bis 2027-01-01 und wird in `SF.deprecations` aufgezeichnet. Square ist die einzige Form, so dass `sf-page-number--square` optional ist. Ersetzen Sie jeden      .Found: ... . . . . counter ( `sf-pagination-total`) in `<nav>` mit einem Bereich neben der Reihe.

## Barrierefreiheit

- Verwenden Sie eine `<nav>` root mit einem `aria-label`, wie z.B.     .Result pages , und legen Sie die Seitennummern in eine Liste.
- Markieren Sie die aktuelle Seite mit `selected` und `aria-current="page"`.
- Zahlen: `aria-label` im Format „Seite 4“, Pfeilen – „Vorherige Seite“ und „Nächste Seite“; Ikonen: `aria-hidden="true"`.
- Halten Sie die Ellipse aus der Tab-Ordnung und vor Bildschirmlesern versteckt.
- Enter aktiviert Zahlen und Pfeile. Raum aktiviert auch Tasten. Die Komponente liefert den Fokusring.

## CSS-Klassen

**`sf-pagination`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-pagination` |
| Bestandteile | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| Modifikatoren | `sf-pagination--footer`, `sf-pagination--more` |
| Größen | `sf-pagination--size-1/2` |

**`sf-page-number`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-page-number` |
| Modifikatoren | `sf-page-number--ellipsis`, `sf-page-number--square` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-pagination`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination-actions`: `var(--sf-surface-raised)` | `background-color` |
| `--sf-pagination-actions--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination-actions`: `var(--sf-outline-variant)` | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination-actions`: `var(--sf-gap--groups)` | `gap` |
| `--sf-pagination-actions--padding-block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination-actions`: `var(--sf-space-1)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination-actions`: `var(--sf-space-2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination-actions`: `var(--sf-radius--surface)` | `border-radius` |
| `--sf-pagination-block-size-1` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:root`: `calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))` | — |
| `--sf-pagination-bottom--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-bottom`: `transparent` | `background-color` |
| `--sf-pagination-bottom--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1/2)` | `gap` |
| `--sf-pagination-bottom--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-top` |
| `--sf-pagination-container--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-container`: `transparent` | `background-color` |
| `--sf-pagination-container--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-container--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-container`: `var(--sf-pagination-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-pagination-container--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-count--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-count`: `transparent` | `background-color` |
| `--sf-pagination-count--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-count--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-count`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-count--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-left--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-left`: `transparent` | `background-color` |
| `--sf-pagination-left--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-left`: `var(--sf-space-1)` | `gap` |
| `--sf-pagination-main--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-main`: `transparent` | `background-color` |
| `--sf-pagination-main--border-bottom-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-main`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-main--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-main`: `var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))` | `border-color` |
| `--sf-pagination-main--border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-main`: `solid` | `border-style` |
| `--sf-pagination-main--line-on-place` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-main`: `color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)` | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-bottom` |
| `--sf-pagination-main--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-top` |
| `--sf-pagination-marked--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-marked`: `transparent` | `background-color` |
| `--sf-pagination-marked--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-marked`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-marked-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-pagination-marked-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-marked-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-pagination-marked-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-marked-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-pagination-marked-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-page-input--digits` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-page-field`: `1` | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-top`: `transparent` | `background-color` |
| `--sf-pagination-top--border-bottom-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-top`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-top--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-top`: `var(--sf-pagination-divider-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-pagination-top--border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-top`: `solid` | `border-style` |
| `--sf-pagination-top--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-top`: `calc(var(--sf-space-3) - var(--sf-space-1))` | `padding-bottom` |
| `--sf-pagination-total--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-total`: `transparent` | `background-color` |
| `--sf-pagination-total--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-total--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination .sf-pagination-total`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-total--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-page-number--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-page-number--ellipsis`: `0` | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-page-number--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-page-number--ellipsis`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-page-number--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size` |
| `--sf-page-number--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--space-x` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-width`, `min-inline-size` |

## Siehe auch

- [Schneidungsintelligente Komponente](/de/smart/navigation/pagination/)
- [Icon-Tasten](/de/components/actions/icon-buttons/)
