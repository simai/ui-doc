---
title: "Bereichsregler"
description: "Wählen Sie einen Wert oder zwei Bereichsgrenzen auf einer Skala mit festgelegten Grenzen."
profile: reference
---

# Bereichsregler

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Mit dem Bereichsregler wählen Sie durch Ziehen einen Wert oder die beiden Grenzen eines Bereichs. Er eignet sich für grobe Einstellungen wie Preis, Lautstärke oder Entfernung mit festen Grenzen. Ist Genauigkeit wichtig, ergänzen Sie eine [Mengeneingabe](/de/components/forms/quantity/) oder ein [Textfeld](/de/components/forms/inputs/).

## Beispiel

:::example {id="components/range-slider/overview" label="Lautstärkeregler" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## HTML-Struktur

Verwenden Sie ein leeres `<div class="sf-range-slider">` mit den Einstellungen in `data-*`-Attributen und einem zugänglichen Namen. Das Skript findet die Regler über `.sf-range-slider` und erzeugt Skala, Füllung und Schieber.

- `data-min` und `data-max` setzen die Skalierungsgrenzen (Standards 0 und 100). Stellen Sie `data-start` auf den Anfangswert oder auf zwei Komma-getrennte Zahlen für zwei Daumen.
- `data-step` setzt den Schritt. Ohne ihn ändert sich der Wert kontinuierlich.
- Geben Sie dem Element mit `aria-label` oder `aria-labelledby` einen zugänglichen Namen. Das Skript überträgt ihn auf die Griffe. Bei zwei Griffen geben Sie `data-lower-label` und `data-upper-label` an.
- Das Skript schreibt den aktuellen Wert in `data-value` auf den Block.
- Der Schieberegler liest bei der Initialisierung die Schreibrichtung. In rechts-nach-links-Layouts ist das Minimum rechts.

## Varianten

### Einzelwert oder Wertebereich

Ohne `data-multiple` hat der Schieberegler einen Daumen. Verwenden Sie `data-multiple="true"` mit zwei Zahlen in `data-start` für untere und obere Grenzen. Setzen Sie `data-margin` auf den minimalen Abstand zwischen den Daumen.

:::example {id="components/range-slider/multiple" label="Ein und zwei Schieber"}
:::

### Wertbeschriftung

Legen Sie ein sichtbares Etikett über den Schieberegler und den aktuellen Wert am Ende derselben Zeile, z.B. 5 000–120.000. Verwenden Sie `sf-range-slider-group` als Feld-Wrapper. Seine `sf-range-slider-head` Reihe enthält das `sf-range-slider-name` Label und `sf-range-slider-output` Wert, nach dem [smart slider](/de/smart/forms/range-slider/). Das `data-labelledby` Attribut assoziiert die Daumen mit diesem Label. Fügen Sie Einheiten mit `data-prefix` und `data-suffix` hinzu.

Mit `data-label` bestimmen Sie die Wertanzeige am Griff. `none` blendet sie standardmäßig aus. `tooltip` zeigt den Wert über dem Griff an, während er gezogen wird oder Tastaturfokus hat. `text` zeigt den Wert dauerhaft unter dem Griff und bleibt aus Kompatibilitätsgründen verfügbar. Die Beschriftungen bleiben innerhalb der Skala. Liegen zwei Griffe nahe beieinander, werden ihre Beschriftungen zusammengefasst.

:::example {id="components/range-slider/labels" label="Wertbeschriftung"}
:::

### Position der Beschriftung

Stellen Sie `data-tooltip-position` ein, um den Tooltip über dem Daumen (`top`, Standard) oder unter ihm (`bottom`) anzuzeigen.

:::example {id="components/range-slider/label-position" label="Position der Beschriftung"}
:::

### Füllstand der Skala

Für einen Daumen erstreckt sich die Füllung vom Minimum bis zum Daumen. Verwenden Sie `data-connect="upper"`, um vom Daumen bis zum Maximum für Einstellungen wie z.B. - mindestens zu füllen. Für zwei Daumen spannt die Füllung den Abstand zwischen ihnen.

:::example {id="components/range-slider/connect" label="Füllstand der Skala"}
:::

### Schrittweite und Genauigkeit

Stellen Sie den Schritt mit `data-step` ein, einschließlich exponentieller Notation wie `1e-3`. Der Schritt bestimmt die Dezimalstellen des Etiketts. `data-precision` ändert nur die angezeigte Präzision. Ereignisse und assistive Technologie erhalten den vollen Wert. Zahlen verwenden die Seitensprache, es sei denn, Sie überschreiben sie mit `data-locale`. Verwenden Sie `data-grouping="false"`, um Tausende Separatoren für Werte wie Jahre oder Codes wegzulassen.

:::example {id="components/range-slider/precision" label="Schrittweite und Genauigkeit"}
:::

### Tastaturbedienung

Der Schieberegler ist standardmäßig per Tastatur fokussierbar. Die Pfeiltasten bewegen den Griff um einen Schritt, Pos1 und Ende an die Grenzen der Skala. Bild auf, Bild ab und die Pfeiltasten mit Umschalt bewegen ihn um zehn Schritte oder um den mit `data-page-step` festgelegten Wert. Verwenden Sie `data-keyboard="false"` nur, wenn sich derselbe Wert an anderer Stelle per Tastatur eingeben lässt, etwa in einem benachbarten Eingabefeld. Die Einstellung entfernt den Griff aus der Fokusreihenfolge.

:::example {id="components/range-slider/keyboard" label="Schieber mit und ohne Tastaturbedienung"}
:::

### Schrittmarkierungen

`data-ticks="true"` fügt bei jedem Schritt einen Punkt hinzu, wenn die Skala höchstens zwanzig Schritte hat. Diese dekorativen Markierungen sind vor der unterstützenden Technologie verborgen.

:::example {id="components/range-slider/ticks" label="Schrittmarkierungen"}
:::

## Zustände

Ein Attribut am Block deaktiviert das Element. Fokus, Ziehen und Hover-Zustand behandelt die Komponente selbst.

### Deaktiviert

Das `disabled`-Attribut oder die `disabled`-Klasse auf dem Block verdimmt die Spur und die Daumen. Die Daumen erhalten `aria-disabled="true"` und lassen die Fokus-Ordnung. Das Skript liest diesen Zustand bei der Initialisierung. Um ihn später zu ändern, wird der Schieberegler mit `SF.RangeSlider.unbind` und `SF.RangeSlider.bind` neu initialisiert.

:::example {id="components/range-slider/state-disabled" label="Deaktivierte Schieberegler"}
:::

### Schreibgeschützt

Mit dem Attribut `readonly`, der Klasse `readonly` oder `data-readonly="true"` am umschließenden Element bleiben die Griffe per Tastatur erreichbar. Der Wert lässt sich weder mit der Maus noch mit der Tastatur ändern. Die Griffe erhalten `aria-readonly="true"`.

:::example {id="components/range-slider/state-readonly" label="Schreibgeschützt"}
:::

### Fokus

Beim Taste-Wechsel erhält die Schraube das Fokusring-Element über `:focus-visible`. Die Schraube wird von einem Skript erstellt, weshalb im Beispiel auf sie ein kleines Skript mit der Klasse `focus-visible` gesetzt wird.

:::example {id="components/range-slider/state-focus" label="Schieber mit Tastaturfokus"}
:::

## Barrierefreiheit

- Jeder Daumen ist ein `role="slider"` mit `aria-valuemin`, `aria-valuemax`, `aria-valuenow` und `aria-valuetext` inklusive Präfix und Suffix. Für zwei Daumen sind die Daumengrenzen für den anderen Daumen und `data-margin` verantwortlich.
- Dem Slider muss ein zugängbares Label: `aria-label` oder `aria-labelledby` auf dem Block, und den beiden Schieberegulern – `data-lower-label` und `data-upper-label`.
- Pfeile ändern den Wert um einen Schritt (bei rechts-ein-gehen tauschen sich links-richtig und rechts-richtig aus), Home und End setzen den Cursor an der Grenze.
- Geben Sie ein angrenzendes Feld für präzise Eingaben an.
- Bei `prefers-reduced-motion` bewegen sich die Schieberegler ohne Animation; im Modus der erzwungenen Farben werden Skalierungen und Schieberegler mit Systemfarben dargestellt.

## JavaScript

Der Schieberegler sendet Ereignisse auf seinem Block aus. `detail` enthält `value` (eine Zahl oder ein Zwei-Nummern-Array), `values` (immer ein Array), `handle` (Dumb-Index) und `component` (der Block).

| Ereignis | Anwendungsfall |
|:---|:---|
| `sf-range-slider-start` | Die Schublade wurde angehoben |
| `sf-range-slider-update` | Der Wert ändert sich, während sich der Daumen bewegt. |
| `sf-range-slider-end` | Bewegung beendet |
| `sf-range-slider-set`, `sf-range-slider-change` | Wert festgelegt |
| `change` | Der Benutzer legt den Wert fest. `setValue` versendet dieses Ereignis nicht. |

Im Beispiel filtert die Seite Projekte nach Budget, wenn der Benutzer den Daumen freigibt.

:::example {id="components/range-slider/change" label="Nach Budget filtern" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

Verwenden Sie `SF.RangeSlider`, um den Schieberegler vom Code aus zu steuern.

| Funktion | Funktion |
|:---|:---|
| `SF.RangeSlider.getValue(root)` | Gibt den Wert als Zahl oder als Zwei-Zahlen-Array zurück. |
| `SF.RangeSlider.setValue(root, value)` | Setzt den Wert aus einer Zahl, einem Array oder einem String wie `"20,80"`. |
| `SF.RangeSlider.bind(root)` | Reinitialisiert den Schieberegler, zum Beispiel nach `unbind`, und gibt ihn zurück. |
| `SF.RangeSlider.unbind(root)` | Trennt den Schieberegler und löscht seine Markierung. |

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-range-slider` |
| Bestandteile | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| Größen | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-range-slider`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-range-slider-track-color` | Füllen Sie außerhalb des ausgewählten Teils der Strecke. | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | Füllen Sie für den ausgewählten Teil der Strecke. | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | Daumenkreis in Ruhe. Ein deaktivierter Daumen verwendet seine eigene Farbe. | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | Mitte eines hohlen Daumens. Lassen Sie uns für einen festen Kreis, oder setzen Sie eine Farbe für die Mitte. | `transparent` |
| `--sf-range-slider-value-color` | Farbe des als Text oder in einem Tooltip angezeigten Wertes. | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-range-slider`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-range-slider--hit` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-range-slider .sf-range-slider-touch-area`: `max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))` | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-range-slider--row` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-range-slider--text-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |

## Siehe auch

- [Schienenschieber intelligente Komponente](/de/smart/forms/range-slider/)
