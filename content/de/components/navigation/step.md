---
title: "Schrittanzeige"
description: "Zeigen Sie die Schritte eines linearen Ablaufs und die aktuelle Position darin."
profile: reference
---

# Schrittanzeige

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Eine Schrittanzeige kennzeichnet abgeschlossene, aktuelle und kommende Schritte eines vom Benutzer durchlaufenen Vorgangs, etwa Bestellung, Veröffentlichung oder Einrichtung. Verwenden Sie sie ab drei Schritten mit fester Reihenfolge. Für ungeordnete Bereiche eignen sich [Registerkarten](/de/components/navigation/tabs/). Für nummerierte Handlungsanweisungen wie „1. Einstellungen öffnen, 2. …“ verwenden Sie [Anleitungsschritte](/de/components/content/procedure/). Deren Nummern ähneln den Schrittmarkierungen, ohne dass dafür `sf-steps` erforderlich ist.

## Beispiel

:::example {id="components/step/overview" label="Schritte im Bestellvorgang"}
:::

## HTML-Struktur

Die Smart-Komponente [`sf-steps`](/de/smart/navigation/steps/) erzeugt die Schrittanzeige. Bei der klassenbasierten Variante liefert der Server dasselbe HTML. `sf-steps` enthält die Liste `ol.sf-steps-container` mit den Schritten `li.sf-step`. Jeder Schritt enthält `sf-step-body` mit der Markierung `sf-step-marker` und `sf-step-content` mit der Beschriftung `sf-step-container`.

- Der Root `sf-steps` enthält eine Markierung (`sf-steps--marker-number` oder `sf-steps--marker-dot`) und eine Ausrichtung (`sf-steps--layout-row`, `-column` oder `-count`).
- Verwenden Sie einen `ol` mit `role="list"` und einen `aria-label`, der den Prozess bezeichnet.
- Jeder Schritt trägt seinen Zustand `sf-step--state-<Wort>`. Schritte vor dem aktuellen erhalten zusätzlich `sf-step--passed`, sodass die anschließende Linie in der Fortschrittsfarbe erscheint. Markieren Sie den aktuellen Schritt mit `aria-current="step"`.
- Jeder Schritt zieht seinen eigenen Stecker. Separate Trennwände sind unnötig.
- Markieren Sie die dekorative Markierung mit `aria-hidden="true"` und wiederholen Sie den Zustand als `sr-only` Text im Etikett.

## Varianten

### Zustand des Schritts

`sf-step--state-done`, `-current`, `-ahead`, `-error`, `-skipped`, `-running` • [Referenz](#css-klassen)

Marker-Formen unterscheiden Zustände auch ohne Farbe. Abgeschlossene Schritte verwenden ein ausgefülltes Häkchen, der aktuelle Schritt ein gefüllter Marker mit einem getrennten Ring, bevorstehende Schritte eine leere Umriss, Fehler eine Ausrufezeichen in der Fehlerfarbe und übersprungen Schritte eine gestrichelte Umriss. Die intelligente Komponente zeichnet eine Ladeanzeige innerhalb des Markers für einen laufenden Schritt. Eine 2 px primär gefärbte Linie verbindet Schritte bis zum aktuellen, gefolgt von einer dünnen Linie.

:::example {id="components/step/stages" label="Abgeschlossen, übersprungen, fehlerhaft, aktuell und ausstehend"}
:::

### Kennzeichnung

`sf-steps--marker-number`, `sf-steps--marker-dot` • [Referenz](#css-klassen)

Standardmäßig sind die Schritte nummeriert. Punkt für einen einfachen Status und dichte Karten; Formen sind identisch: gefüllt, gefüllt mit Ring, leer.

:::example {id="components/step/markers" label="Nummer und Punkt"}
:::

### Layout

`sf-steps--layout-row`, `sf-steps--layout-column`, `sf-steps--layout-count` • [Referenz](#css-klassen)

Verwenden Sie eine Zeile für drei bis sechs kurze Schritte. Das Spaltenlayout fügt eine `sf-step-text` Zeile unterhalb des Etiketts für eine Datums-, Zeit- oder Fehlererklärung hinzu. In engen Leerzeichen zeigt das Zähllayout       .Schritt 2 von 5 · Versand . Die intelligente Komponente wählt das Layout nach Breite mit `layout="auto"`.

:::example {id="components/step/state-current" label="Spalte mit zweiter Zeile"}
:::

Im Zähllayout enthält der Root `sf-steps-count` oberhalb der versteckten Schrittliste. Sein `sf-steps-count-line` zeigt die Position (-Schritt 2 von 4 ·) und das aktuelle Schrittlabel. Unten befindet sich eine Größe 1/3 [Fortschrittsleiste](/de/components/feedback/progress-bar/).

:::example {id="components/step/count" label="Schritt 2 von 4"}
:::

### Größe

`sf-steps--size-1/2`, `sf-step--size-1/2` • [Referenz](#css-klassen)

Größe 1 ist die Voreinstellung und verwendet einen 24 px Marker. Verwenden Sie `1/2` für eine schmale Platte oder dichte Schnittstelle, mit einem 20 px Marker und kleineren Text. Marker entsprechen der Linienhöhe für ihre Größe, so dass Größe 1 auch einen 20 px Marker bei kompakter Dichte und auf Telefonen verwendet.

:::example {id="components/step/sizes" label="Größen 1/2 und 1"}
:::

## Zustände

### Deaktiviert

Verwenden Sie `sf-step--disabled`, um den Schritt zu dimmen und `aria-disabled="true"` hinzuzufügen.

:::example {id="components/step/state-disabled" label="Deaktivierte Schritte"}
:::

### Zu einem Schritt wechseln

Ein Schritt Benutzer können revisit ist ein natives `button.sf-step-body.sf-step-control`. Es Highlights auf Hover und empfängt einen Tastatur Fokus Ring. Halten Sie den aktuellen Schritt als einfache Inhalte.

:::example {id="components/step/state-focus" label="Abgeschlossener Schritt als Schaltfläche"}
:::

## Barrierefreiheit

- Verwenden Sie eine bestellte `ol` Liste mit einem `aria-label` und markieren Sie den aktuellen Schritt mit `aria-current="step"`.
- Fügen Sie den Zustand als `sr-only` Text innerhalb des Etiketts ein, so dass er unabhängig von der Markerform verfügbar ist.
- Halten Sie den Bildschirm Kopf und Zurück und Weiter Tasten neben den Schritten.
- Die intelligente Komponente `sf-steps` unterstützt die Tastaturauswahl und versendet `sf-steps-change`.

## CSS-Klassen

**`sf-steps`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-steps` |
| Bestandteile | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| Modifikatoren | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| Größen | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-step` |
| Bestandteile | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| Modifikatoren | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| Größen | `sf-step--size-1`, `sf-step--size-1/2` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-steps`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-steps-gap` | Der Abstand zwischen zwei Schritten in einer Reihe: die Linie endet an einer Stelle vor dem nächsten Marker – sofern der Abstand des Schritts nach der Unterschrift. | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | Anschluss zwischen den Schritten nach dem aktuellen. | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | Label und Zahlenfarbe für kommende oder übersprungene Schritte. | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | Umriss eines leeren Markers für einen bevorstehenden oder übersprungenen Schritt. | `var(--sf-outline)` |
| `--sf-steps-step-radius` | Schritt Marker Eckradius. | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | Aktueller Schrittmarkerring (2 px mit 2 px Lücke). | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | Fortschrittsfarbe für fertige und aktuelle Marker und den Anschluss bis zum aktuellen Schritt. | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-steps`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-steps--marker-number .sf-step`: `var(--sf-step--marker)` | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## Siehe auch

- [Tabs](/de/components/navigation/tabs/)
- [Schritte intelligente Komponente](/de/smart/navigation/steps/)
