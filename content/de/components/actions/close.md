---
title: "Schließen-Schaltfläche"
description: "Ein Schließsymbol für Schaltflächen, die Fenster, Panels oder Benachrichtigungen schließen."
profile: reference
---

# Schließen-Schaltfläche

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Mit dieser Schaltfläche schließen Sie ein Fenster, ein Panel oder eine Benachrichtigung. Sie können damit auch ein Tag entfernen. Die folgenden Klassen eignen sich für eigenes Markup. Die [Smart-Komponente zum Schließen](/de/smart/actions/close/) erzeugt dasselbe Markup selbst und gibt der Schaltfläche den zugänglichen Namen „Schließen“.

## Beispiel

:::example {id="components/close/overview" label="Schließen-Schaltfläche"}
:::

## Markup

Das Beispiel zeigt den minimalen Aufbau. Die Elemente sind so verschachtelt: `button.sf-icon-button.sf-icon-button--close` → `span.sf-close` → `span.sf-close-icon`.

- Verwenden Sie ein natives `<button type="button">`. Die Klassen `sf-icon-button sf-icon-button--size-* sf-icon-button--close` bestimmen die Abmessungen der Schaltfläche. Ergänzen Sie `sf-button-close` und die Klassen für Variante und Farbe, etwa `sf-button-close--ghost sf-button-close--on-surface`.
- `sf-close` umschließt das Symbol samt Innenabstand und trägt `aria-hidden="true"`. Das darin liegende Element `sf-close-icon` zeichnet das Kreuz.
- Wählen Sie für das Symbol (`sf-close--size-*`) dieselbe Größenstufe wie für die Schaltfläche (`sf-icon-button--size-*`).
- Das modale Fenster, die Benachrichtigung oder Ihr eigenes Skript übernimmt das Schließen und setzt den Fokus zurück. `sf-close` enthält kein eigenes JavaScript.

## Varianten

### Größe

Für die Schaltfläche stehen die Größenstufen `1/3`, `1/2`, `1`, `2` und `3` zur Verfügung. Orientieren Sie sich an den benachbarten Bedienelementen. Verwenden Sie in einer Titelleiste dieselbe Größe wie für die anderen Fensterschaltflächen und in einem Tag eine kleinere.

:::example {id="components/close/sizes" label="Größen der Schaltfläche"}
:::

### Darstellung

Die Standardvariante `sf-button-close--ghost` zeigt ein Kreuz in der Umgebungsfarbe. Beim Überfahren erscheint eine halbtransparente Fläche in der Form der benachbarten Symbolschaltflächen. Mit `sf-button-close--radius-rounded` wird sie rund. Bei `sf-button-close--plain` wird nur das Kreuz dunkler, bei Tastaturfokus erscheint ein Ring. Diese Variante eignet sich zum Entfernen eines Tags oder einer Zeile. Zum Leeren eines Eingabefelds verwenden Sie die [Symbolschaltfläche ohne Hintergrund](/de/components/actions/icon-buttons/#ohne-hintergrund).

Für Fotos und Videos zeigt `sf-button-close--media` in beiden Farbschemata ein weißes Kreuz auf einem halbtransparenten dunklen Kreis. Ansonsten wählen Sie die Farbe des Kreuzes mit `sf-button-close--on-surface` oder `sf-button-close--on-surface-variant`. Auf einem farbigen Badge übernimmt `sf-button-close--backdrop-color` dessen Textfarbe für das Kreuz und die Fläche beim Überfahren. Im deaktivierten Zustand wird das Kreuz mit halber Deckkraft dargestellt.

Die öffentliche Variable `--sf-close-color` überschreibt die Farbe der Variante. Ohne umgebende Schaltfläche verwendet das Symbol standardmäßig `--sf-on-surface-variant`. Innerhalb einer Schaltfläche ergibt sich die Farbe aus `--on-surface`, `--on-surface-variant` oder der Badge-Farbe.

:::example {id="components/close/appearance" label="Darstellungsvarianten"}
:::

### Symbolgröße

Für das Kreuz selbst reicht die Skala von `1/4` bis `7`. Ein großes Symbol kann etwa in einer großflächigen Medienansicht sinnvoll sein. Die Größe der anklickbaren Fläche bestimmt weiterhin die Schaltfläche.

:::example {id="components/close/glyph-sizes" label="Größen des Schließsymbols"}
:::

## Zustände

Die Schaltfläche reagiert selbst auf das Überfahren mit dem Zeiger und auf das Drücken.

### Deaktiviert

Das native Attribut `disabled` schwächt die Darstellung von Schaltfläche und Symbol ab. Die Schaltfläche erhält keinen Fokus und lässt sich nicht auslösen.

:::example {id="components/close/state-disabled" label="Deaktivierte Schaltfläche"}
:::

### Fokus

Beim Navigieren mit der Tabulatortaste zeigt `:focus-visible` den Fokusring an. Das Beispiel stellt ihn mit der Klasse `focus-visible` dar, die das Stylesheet ebenso berücksichtigt wie die Pseudoklasse.

:::example {id="components/close/state-focus" label="Schließen-Schaltflächen mit Fokus"}
:::

## Barrierefreiheit

- Geben Sie der Schaltfläche mit `aria-label` einen Namen, der das Ziel nennt, etwa „Fenster schließen“ oder „Benachrichtigung schließen“. So lassen sich mehrere Schließen-Schaltflächen auf derselben Seite unterscheiden.
- Blenden Sie das Symbol mit `aria-hidden="true"` für assistive Technologien aus. Fokus, Zustand und Aktion gehören zur Schaltfläche.
- Setzen Sie den Fokus nach dem Schließen auf das Element zurück, das das Fenster oder Panel geöffnet hat.
- Im Modus für hohen Kontrast verwendet das Kreuz die Textfarbe des Systems. Im deaktivierten Zustand verwendet es `GrayText`.

## Klassen

**`sf-close`**

| Element | Klassen |
|:---|:---|
| Block | `sf-close` |
| Bestandteile | `sf-close-icon` |
| Größen | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| Element | Klassen |
|:---|:---|
| Block | `sf-button-close` |
| Modifikatoren | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## Variablen

### Anpassung

Die folgenden öffentlichen Variablen haben stabile Namen. Eine Umbenennung oder Entfernung wird wie bei einem Attribut vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Sie können ihren Wert auf dem Element (`.sf-close`) oder einem Vorfahren festlegen. Sie ändern das Erscheinungsbild im Ruhezustand. Die Stile für Hover, Fokus, Drücken, Deaktivierung und Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-close-color` | Füllfarbe der Maske, die das Kreuz zeichnet. Bei erzwungenen Farben gilt die Systemfarbe. | `var(--sf-on-surface)` |
| `--sf-close-background-color` | Hintergrund unter dem Kreuz. Standardmäßig bleibt er transparent, sodass der Hintergrund der Schaltfläche sichtbar ist. | `transparent` |
| `--sf-close-glyph-size` | Breite und Höhe des Kreuzes. | `var(--sf-text-size-1/3)`; abhängig von der Größenstufe |
| `--sf-close-padding-inline` | Innenabstand am Anfang und Ende der Inline-Achse. | `var(--sf-a4)`; abhängig von der Größenstufe |
| `--sf-close-padding-block` | Innenabstand oberhalb und unterhalb des Kreuzes. | `var(--sf-a4)`; abhängig von der Größenstufe |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### Interner Aufbau

Die übrigen Variablen dienen der internen Umsetzung. Modifikatoren setzen die Werte, die einzelnen Bestandteile lesen sie. Namen und Aufbau können sich mit jeder Version ändern. Verwenden Sie diese Variablen deshalb nicht zur Projektkonfiguration. Die Tabelle nennt die Vorgaben der Basisregeln (`.sf-close` und `.sf-button-close`). Fehlt ein Basiswert, liefern die Modifikatoren den Wert.

| Variable | Standardwert | CSS-Eigenschaft oder Variable |
|:---|:---|:---|
| `--sf-close--padding-bottom` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close--size-1`: `var(--sf-a4)` | `padding-bottom` |
| `--sf-close--padding-inline-end` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-end` |
| `--sf-close--padding-inline-start` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-start` |
| `--sf-close--padding-top` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close--size-1`: `var(--sf-a4)` | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | — |
| `--sf-close-icon---webkit-mask-repeat` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close .sf-close-icon`: `no-repeat` | — |
| `--sf-close-icon---webkit-mask-size` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close .sf-close-icon`: `contain` | — |
| `--sf-close-icon--background-color` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close .sf-close-icon`: `var(--sf-close-color, var(--sf-on-surface-variant))` | `background-color` |
| `--sf-close-icon--font-size` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-close-icon--height` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `height` |
| `--sf-close-icon--mask-image` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | `mask-image` |
| `--sf-close-icon--mask-repeat` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close .sf-close-icon`: `no-repeat` | `mask-repeat` |
| `--sf-close-icon--mask-size` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close .sf-close-icon`: `contain` | `mask-size` |
| `--sf-close-icon--width` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `width` |
| `--sf-button-close--base` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-icon-button.sf-button-close.sf-button-close--plain`: `var(--sf-on-surface)` | `--sf-button-close--ink` |
| `--sf-button-close--ink` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-icon-button.sf-button-close`: `var(--sf-on-surface)` | `--sf-close-icon--background-color` |

## Siehe auch

- [Symbolschaltflächen](/de/components/actions/icon-buttons/)
- [Smart-Komponente zum Schließen](/de/smart/actions/close/)
