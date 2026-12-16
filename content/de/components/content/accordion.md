---
title: "Akkordeon"
description: "Klappen Sie Inhaltsabschnitte über ihre Überschriften auf und zu."
profile: reference
---

# Akkordeon

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Ein Akkordeon klappt Inhaltsabschnitte unter ihren Überschriften auf und zu. Damit lässt sich eine lange Seite mit eigenständigen Abschnitten wie Fragen und Antworten, Details oder Einstellungen verkürzen, ohne die Überschriftenstruktur zu verlieren. Wichtige Meldungen und der einzige nächste Handlungsschritt sollten immer sichtbar bleiben.

## Beispiel

:::example {id="components/accordion/overview" label="Akkordeon mit zwei Abschnitten"}
:::

## HTML-Struktur

`article.sf-accordion` enthält die Überschrift `sf-accordion-heading`. Darin steht die Schaltfläche `sf-accordion-trigger` mit der Beschriftung `sf-accordion-title` und dem Symbol `sf-icon`. Auf die Überschrift folgt das Panel `sf-accordion-content`.

- Überschrift – echter `<h2>`…`<h6>` der gewünschten Ebene für die Seitenstruktur; CSS entfernt bei ihm Abstände und Schriftart.
- Knopf – nativer `<button type="button">` mit `aria-expanded`. Skript verbindet ihn mit der Palette: weist `id` und `aria-controls` dem Knopf zu, der Palette mit `role="region"` hingegen `aria-labelledby`.
- Die geschlossene Palette erhält das Attribut `hidden` und die Klasse `hidden`; die geöffnete – nicht. Das Anfangszustands ist der HTML-Code, danach bestimmt ein Skript den Zustand.
- Das Skript bevölkert das `sf-icon`-Symbol mit `chevron_right`, oder mit `add` und `remove` für die Plus/Minus-Variante.
- Das Skript initialisiert Akkordeonen auf Seite laden und wenn neue Akkordeonen eingefügt werden.

## Varianten

### Oberfläche

`sf-accordion--outline`, `sf-accordion--flush` • [Bezug](#css-klassen)

Standardmäßig ist ein Akkordeon eine eigenständige gefüllte Karte. Verwenden Sie `sf-accordion--outline` für ein Akkordeon auf einer vorhandenen Oberfläche. Es fügt eine Umriss und lässt den Hintergrund transparent. Verwenden Sie `sf-accordion--flush` für dichte Listen in einem gemeinsamen Container. Es entfernt den Hintergrund und Eckradius, so dass nur ein unterer Teiler.

:::example {id="components/accordion/appearance" label="Oberflächen des Akkordeons"}
:::

### Größe

`sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1` • [Bezug](#css-klassen)

Ohne eine Größenklasse haben Überschriften eine großzügige Polsterung für Textseiten. In einer dichten Schnittstelle wie einem Eigenschaften-Panel oder Sidebar, fügen Sie `sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1`, `sf-accordion--size-2`, oder `sf-accordion--size-3` zu jedem `.sf-accordion`, um es mit der Steuergrößenskala auszurichten.

- Überschrift genau der Höhe des Steuerelements – Feld oder Knopf – und wächst nur dann, wenn der lange Header umgebrochen wird;
- Die Überschrift verwendet die Schriftgröße und Linienhöhe für ihre Größe. Der Chevron ist eine Linie hoch.
- Horizontale Kopfpolsterung entspricht der Größe der Polsterung, und der Panelinhalt richtet sich nach dem Überschriftstext.

Größe wird nicht vererbt: Ein eingebetteter Akkordeon ohne Größeklasse bleibt standardmäßig. Die Größeklasse definiert Abstände, daher setzen Sie die Werte für die Variablen der Abstände danach.

:::example {id="components/accordion/sizes" label="Akkordeongrößen"}
:::

### Symbol

`sf-accordion--plus-minus` • [Bezug](#css-klassen)

Der Pfeil steht als letztes Symbol am Ende der Kopfzeile. Bei einem geschlossenen Abschnitt zeigt er nach unten, bei einem offenen nach oben. Ein nach rechts gerichteter Pfeil ist der Baumansicht vorbehalten. Markieren Sie ein Symbol vor der Überschrift mit `sf-accordion-lead`, damit es sich nicht mitdreht. Eine kurze Zusammenfassung wie „2 ausgewählt“ oder „Kurier“ steht in `sf-accordion-summary` vor dem Pfeil und erhält die Hinweisfarbe. Verwenden Sie den Pfeil für Menüs, Hierarchien und aufeinanderfolgende Schritte. Für Fragen und ergänzende Angaben zeigt `sf-accordion--plus-minus` ein Plus am geschlossenen und ein Minus am geöffneten Abschnitt.

:::example {id="components/accordion/icon" label="Winkelpfeil und Plus-/Minus-Zeichen"}
:::

### Nur ein geöffneter Abschnitt

Standardmäßig öffnet sich jeder Abschnitt unabhängig voneinander. Ein `.sf-accordion-group` Container mit `data-mode="single"` hält einen Abschnitt gleichzeitig offen. Das Öffnen eines anderen schließt den vorherigen Abschnitt. Legen Sie jede Akkordeon direkt in den Container.

:::example {id="components/accordion/single" label="Nur ein geöffneter Abschnitt"}
:::

### Akkordeon innerhalb eines Abschnitts

Ein verschachteltes Akkordeon zeigt unabhängig von seiner eigenen Darstellungsvariante nur Trennlinien. Es erhält weder Füllung noch Rahmen oder zusätzlichen seitlichen Abstand. Überschriften und Text richten sich so am Text des äußeren Abschnitts aus. Beschränken Sie die Verschachtelung auf eine Ebene. Für tiefere Strukturen eignet sich eine [Baumansicht](/de/components/navigation/tree/). Im Beispiel haben die äußeren Abschnitte ein Symbol vor dem Titel und eine kurze Zusammenfassung am Ende der Kopfzeile.

:::example {id="components/accordion/nested" label="Abschnitt mit verschachteltem Akkordeon, Symbol und Zusammenfassung"}
:::

### Einzelner Abschnitt

`sf-accordion--static` • [Bezug](#css-klassen)

Enthält eine `.sf-accordion-group` nur ein `.sf-accordion`, bleibt dessen Inhalt sichtbar. Dasselbe gilt für einen Abschnitt mit `sf-accordion--single`. Die Überschrift erhält anstelle einer Schaltfläche ein `span.sf-accordion-trigger` mit `data-sf-accordion-static`, das Wurzelelement die Klasse `sf-accordion--static`. Pfeil, Hover-Effekt und Haltepunkt in der `Tab`-Reihenfolge entfallen. Die Linie unter der Überschrift und die zur Größe passende Höhe der Kopfzeile bleiben erhalten. Sobald ein zweiter Abschnitt hinzukommt, kehrt die Schaltfläche zurück und der erste Abschnitt bleibt offen. Wird er wieder zum einzigen Abschnitt, ist sein Inhalt erneut dauerhaft sichtbar. Soll sich bereits der erste Abschnitt einer später wachsenden Gruppe auf- und zuklappen lassen, setzen Sie an der Gruppe `data-single-section="toggle"`.

:::example {id="components/accordion/single-section" label="Einzelner Abschnitt"}
:::

## Zustände

Der Header handhabt schwebende und gedrückte Zustände automatisch.

### Geöffnet

Wenn ein Abschnitt erweitert wird, hat der Knopf `aria-expanded="true"` und das Panel hat kein `hidden`. Das Skript fügt `active` zur Ziehharmonika hinzu, dreht den Chevron und zeichnet einen Trenner zwischen Kopf und Platte.

:::example {id="components/accordion/state-open" label="Geschlossener und geöffneter Abschnitt"}
:::

### Fokus

Wenn Benutzer auf den Header tab, sitzt der Fokusring in ihm und bleibt sichtbar, wo der Header trifft das Panel. Nur der Header ist hervorgehoben. Das Beispiel verwendet `focus-visible`, die der CSS behandelt wie `:focus-visible`.

:::example {id="components/accordion/state-focus" label="Akkordeonüberschrift mit Tastaturfokus"}
:::

## Barrierefreiheit

- Die Schaltfläche innerhalb der Überschrift stellt die Funktion, den Namen und den `aria-expanded`-Zustand des Abschnitts dar. Drücken Sie Eingabetaste oder Leertaste, um sie umzuschalten.
- Verwenden Sie eine kurze Überschrift, die den Inhalt des Abschnitts beschreibt.
- Wenden Sie `role="region"` auf Panels nur an, wenn es nur wenige Abschnitte gibt. Jedes dieser Panels wird zu einem Seitenmarkierungszeichen.
- Jeder Header ist ein separater Tab-Stopp. Pfeiltasten wechseln keine Abschnitte.
- Der Chevron wird in rechts-nach-links-Layouts gespiegelt. Seine Rotation ist momentan, wenn reduzierte Bewegung aktiviert ist. Im kontrastreichen Modus verwendet der Fokusring die Textfarbe.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-accordion` |
| Bestandteile | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| Modifikatoren | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| Größen | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-accordion`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-accordion-background-color` | Abschnitt füllen in Ruhe. Die Umriss- und Flushvarianten haben keine Ruhefüllung. Hover und gepresste Zustände behalten ihre eigenen Füllungen. | `var(--sf-surface-container)` (abhängig von Darstellung) |
| `--sf-accordion-border-color` | Randfarbe für die Umrissvariante und Unterteilerfarbe für die Flush-Variante. | `var(--sf-outline-variant)` (abhängig von Darstellung) |
| `--sf-accordion-border-width` | Breite dieses Rands oder Teilers und des Teilers unterhalb eines erweiterten Kopfes. | `var(--sf-px)` (abhängig von Darstellung) |
| `--sf-accordion-radius` | Schnitt Eckradius. Flush Abschnitte behalten quadratische Ecken. | `var(--sf-radius--surface)` (abhängig von Darstellung) |
| `--sf-accordion-title-color` | Titelfarbe des Abschnitts im Kopf. | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | Sektion Körper Text Farbe. | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | Farbe des Indikators (chevron oder plus/minus) und das Symbol vor dem Titel. Behinderte Abschnitte verwenden ihre eigene Farbe. | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | Unterhalb eines erweiterten Headers oder des Headers eines einzelnen Abschnitts ist die Farbe des Dividers zu sehen. | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-accordion`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-accordion.sf-accordion--outline`: `calc(var(--sf-accordion--border-width) * 2)` | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## Siehe auch

- [Inhaltsteiler](/de/components/content/content-divider/)
