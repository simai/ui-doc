---
title: "Ladeindikator"
description: "Zeigen Sie einen laufenden Vorgang an, wenn weder Dauer noch Fortschrittsanteil bekannt sind."
profile: reference
---

# Ladeindikator

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Der Ladeindikator zeigt einen laufenden Vorgang an, dessen Fortschritt in Prozent unbekannt ist. Ist der Anteil bekannt, verwenden Sie einen [Fortschrittsbalken](/de/components/feedback/progress-bar/). Für ein Formular oder eine Karte mit vorhersehbarem Aufbau eignet sich ein [Ladeplatzhalter](/de/components/feedback/skeleton/).

Der Spinner ist die Standardladeanzeige in SIMAI Framework. Bei jedem Größenschritt entspricht er einem Button-Symbol im gleichen Schritt und kann es ohne Einstellung ersetzen, wie in einer [loading-Taste](/de/components/actions/buttons/#wird-geladen).

## Beispiel

:::example {id="components/spinner/basic" label="Ladeindikator mit Beschriftung"}
:::

## HTML-Struktur

Für den Ladeindikator genügt ein leerer Block `sf-loader-container` mit Attributen. Das Skript ergänzt `sf-loader--loading-indicator` mit dem SVG-Bogen und die Beschriftung `sf-loader--text`.

- Setze `data-infinite="true"`, um die Animation zu wiederholen, während der Spinner auf der Seite ist. Ohne sie läuft die Animation einmal und stoppt. Setze dieses Attribut, wenn die Dauer unbekannt ist.
- `data-label` setzt das sichtbare Etikett unter den Indikator. Durch das Auslassen von `data-label` oder das Leerlassen wird der Spinner vor Bildschirmlesern versteckt.
- `data-label-hidden="true"` hält das Etikett nur für Bildschirmleser verfügbar. Siehe [nur Bildschirmleseretikett](#beschriftung-nur-für-screenreader).
- `data-delay` setzt eine Verzögerung in Millisekunden. Siehe [Delay anzeigen](#anzeigeverzögerung).
- Der Block zentriert seinen Inhalt horizontal.
- Größe mit der `sf-loader--size-…` Klasse einstellen. Der Standardgröße-Schritt ist `1`.

Der Spinner hat ein Aussehen: einen festen Längenbogen, der etwa ein Drittel des Rings bedeckt und bei einer Umdrehung pro Sekunde rotiert. Die alten `data-variant` Werte `breathing`, `comet` und `dots`, der `sf-loader--circles` Teil, und das `data-sf-spinner` Attribut bleiben bis zum 1. Januar 2027 unterstützt, und machen denselben Bogen wieder. Lassen Sie sie in neuem Markup. Der SIMAI-Logo-Splashscreen beim Seitenladen ist ein separates Feature.

## Varianten

### Größe

`sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1` • [Klassenreferenz](#css-klassen)

Die fünf Größenstufen sind `sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1`, `sf-loader--size-2` und `sf-loader--size-3`. In jeder Stufe entspricht der Durchmesser des Ladeindikators dem Symbol `sf-button` derselben Größe. Die Strichstärke entspricht ebenfalls der des Symbols. Die Größenklasse passt auch die Schriftgröße der Beschriftung an.

| Stufe | Durchmesser auf schmalen Bildschirmen | Durchmesser auf Bildschirmen breiter als 60rem |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Nehmen Sie die Stufe des Elements, neben dem sich der Spinner befindet: Schaltflächen, Felder, Listenzeilen. Für die Wartezeit einer ganzen Zone eignen sich `2` und `3`.

:::example {id="components/spinner/sizes" label="Größen des Ladeindikators"}
:::

### Farbe

Ein alleinstehender Ladeindikator verwendet die dezente Farbe `on-surface-variant` der Oberfläche. Die Beschriftung darunter hat dieselbe Farbe. Die Textfarbe eines übergeordneten Elements ändert sie nicht. Innerhalb einer Schaltfläche, Symbolschaltfläche, eines Badges oder eines Dialogs übernimmt der Indikator die Farbe dieses Elements. Mit einer Farbklasse am Indikator selbst (`color-primary`) oder über `--sf-spinner-color` lässt sie sich überschreiben. Verwenden Sie auf farbigen Flächen deren Textfarbe, etwa `color-on-primary`, damit der Bogen sichtbar bleibt.

:::example {id="components/spinner/color" label="Farbe des Ladeindikators"}
:::

## Zustände

### Anzeigeverzögerung

`data-delay` legt fest, wie lange der Spinner wartet, bevor er sichtbar wird, von 0 auf 60000 Millisekunden. Er reserviert während der Verzögerung Platz, um ein Blinken während eines kurzen Wartens zu vermeiden. Ein leerer `data-delay` wartet eine Sekunde. Mit `data-delay="0"` oder ohne Attribut erscheint der Spinner sofort. Aktivieren Sie die Schaltfläche im Beispiel, um beide Spinner gleichzeitig in das Markup einzufügen.

:::example {id="components/spinner/delay" label="Anzeigeverzögerung"}
:::

### Beschriftung nur für Screenreader

Kombinieren Sie `data-label-hidden="true"` mit `data-label`, um das Label visuell zu verstecken und gleichzeitig einen benannten Spinner für Bildschirmleser verfügbar zu halten.

:::example {id="components/spinner/label-hidden" label="Sichtbare und ausgeblendete Beschriftung"}
:::

## Barrierefreiheit

- Geben Sie die Region, die Daten `aria-busy="true"` erwartet, bis das Laden beendet ist.
- Screenreader lesen den Ladeindikator mit Beschriftung als gewöhnlichen Text. Soll die Beschriftung beim Einblenden angekündigt werden, setzen Sie `data-announce="true"`. Das Skript ergänzt dann `role="status"` und `aria-live="polite"`.
- Ein nicht markierter Spinner wird vor Bildschirmlesern ausgeblendet. Verwenden Sie benachbarten Text oder `aria-busy`, um den Ladezustand zu vermitteln.
- Beim Systemeinstellungsverfahren zur Reduzierung der Bewegung drehen sich nichts und es entstehen keine Bögen: Das ganze Ringelement wird mit 32 % des Farbton des Spinner ausgefüllt, damit die ruhende Bogen nicht als abgeschlossene Anteil wahrnehmbar ist.

## JavaScript

Das Skript findet `.sf-loader-container` Blöcke auf Seitenlast und in anschließend eingefügt Markup. Nach Änderung der Attribute, neu zeichnen Sie den Spinner mit `SF.Spinner.render(element)`.

Die Komponente registriert die `Spinner` Klasse. `SF.Loader` ist verfügbar, wenn `sf-loader-init` auf `window` feuert. `SF.Loader.ready('Spinner', callback)` gibt die Klasse an den Callback weiter, sobald er registriert ist.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: 'Wird geladen', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

Die Parameter spiegeln die Attribute `label`, `infinite`, `announce`, `labelHidden` und `delay` wider. Ein auf diese Weise gebauter Spinner erscheint standardmäßig nach einer Sekunde (`delay: 1000`). Verwenden Sie `delay: 0`, um es sofort anzuzeigen. Das Standard-Ladeetikett folgt der Seitensprache, z.B.       .Loading... . Sie können Ihre eigene liefern. Die Klasse `sf-loader--size-…` setzt den Durchmesser und die Hubbreite, standardmäßig auf die Größe `1`. Die Komponente versendet keine Ereignisse.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Bestandteile | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| Modifikatoren | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| Größen | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-loader-container`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-spinner-color` | Arc Farbe. Wenn unset, ein Standalone Spinner verwendet die gedämpfte Oberfläche Textfarbe. Innerhalb eines Knopfes oder eines anderen Elements, es nimmt dieses Element . | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | Ring unter dem Bogen, einschließlich seiner Farbe und Deckkraft. Der Ring hat keine separate Deckkraft Einstellung. | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | Anzeigemaße. Defaults auf die entsprechende Symbolgröße. | `var(--sf-text-height-1)` (abhängig von Größe) |
| `--sf-spinner-stroke-width` | Ringhubbreite in Einheiten des 24-Einheiten-Symbolrasters. | `2` |
| `--sf-spinner-gap` | Abstand zwischen Indikator und Etikett. | `var(--sf-space-1/2)` (abhängig von Größe) |
| `--sf-spinner-text-color` | Text unter dem Symbol. Der Indikator verwendet `currentColor`: alleinstehend die sekundäre Textfarbe der Oberfläche, innerhalb einer Schaltfläche oder eines anderen Bedienelements dessen Textfarbe. | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-loader`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-loader--look-accent` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader--look-comet` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-dash` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `30 70` | `stroke-dasharray` |
| `--sf-loader--look-dots` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-motion` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-cycle-duration)` | `animation-duration` |
| `--sf-loader--look-motion-easing` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `linear` | `animation-timing-function` |
| `--sf-loader--look-spin` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `sf-loader-svg-rotate` | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-arc-duration)` | `animation-duration` |
| `--sf-loader--look-track` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader-arc-duration` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | — |
| `--sf-loader-comet-duration` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | — |
| `--sf-loader-cycle-duration` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `calc(var(--sf-duration-slow) * 6)` | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `calc(var(--sf-duration-slow) * 4)` | — |
| `--sf-loader-stroke-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `var(--sf-spinner-stroke-width, 2)` | `stroke-width` |
| `--sf-loader-svg-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `height` |
| `--sf-loader-svg-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `width` |
| `--sf-loader-text-gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `var(--sf-spinner-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-loader-text-line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-loader-text-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-loader-track-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-loader-container`: `var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))` | `stroke` |

## Siehe auch

- [Fortschrittsbalken](/de/components/feedback/progress-bar/)
- [Skeleton](/de/components/feedback/skeleton/)
- [Spinner Smart-Komponente](/de/smart/feedback/spinner/)
