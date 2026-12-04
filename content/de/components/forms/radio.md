---
title: "Optionsfelder"
description: "Wählen Sie genau eine Option aus einer Gruppe sich gegenseitig ausschließender Optionen."
profile: reference
---

# Optionsfelder

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

Optionsfelder erlauben genau eine Auswahl aus einer Gruppe, deren Einträge gleichzeitig sichtbar sind. Verwenden Sie für unabhängige Optionen [Kontrollkästchen](/de/components/forms/checkbox/) und für lange Listen eine Auswahlliste.

## Beispiel

:::example {id="components/radio/overview" label="Gruppe von Optionsfeldern"}
:::

## HTML-Struktur

`label.sf-radio-button` enthält zunächst `sf-radio-button-box` mit `<input type="radio">` und `sf-radio-button-mark`, anschließend `sf-radio-button-container` mit der Beschriftung.

- Hülle – `<label class="sf-radio-button">` mit Klassen für die Größen: Sie bietet ein beschreibbares Namen und eine klickbare Fläche. Der Komponentenskript findet die Radioknöpfe über `label.sf-radio-button`.
- Das native `<input type="radio">` verwaltet `name`, `value`, `checked` und `disabled`, erhält den Fokus und übermittelt den Wert mit dem Formular. Alle Optionsfelder einer Gruppe erhalten denselben `name`. Platzieren Sie das Eingabefeld direkt in `sf-radio-button-box`. Nur dort blendet CSS das native Element aus.
- `sf-radio-button-mark` zeichnet den Punkt in der ausgewählten Taste. Dieses dekorative Element erhält `aria-hidden="true"`.
- Text – in `sf-radio-button-container`: Beschriftung `sf-radio-button-text` innerhalb von `sf-radio-button-top` oder direkt im Container, Hinweis – `sf-radio-button-description`.
- Ein klassenbasiertes Optionsfeld belegt eine Textzeile. Den Zeilenabstand der Gruppe bestimmt der Container. Eine fertige Gruppe mit Standardabständen (40 bei Größe `1`, 60 mit Erläuterung, 32 in kompakten Bereichen) erhalten Sie mit der [Auswahlkomponente](/de/smart/forms/input-choice/) `sf-input-choice` und `appearance="list"` oder mit Smart-Optionsfeldern.

## Varianten

### Größe

`sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2` • [Klassenreferenz](#css-klassen)

Die drei Größen `sf-radio-button--size-1/2`, `sf-radio-button--size-1` und `sf-radio-button--size-2` entsprechen den Formularfeldern, Checkboxen und Schaltern. Anzeige, Beschriftung und Beschreibungsskala zusammen. Passen Sie die Felder und Schaltflächen in der gleichen Form an.

:::example {id="components/radio/sizes" label="Größen des Optionsfelds"}
:::

### Bestandteile

Das erforderliche Label gibt dem Button einen zugänglichen Namen. Fügen Sie eine Beschreibung mit `sf-radio-button-description` hinzu. Platzieren Sie für einen Hinweis in `sf-radio-button-top` neben dem Label einen [help button](/de/smart/feedback/help-mark/) (`sf-help-mark`). Dieser separate Button öffnet den Hinweis, ohne die Auswahl zu ändern. Das Skript verknüpft das Label und die Beschreibung mit der Eingabe.

:::example {id="components/radio/composition" label="Beschriftung, Erläuterung und Symbol"}
:::

### Position des Indikators

Die Reihenfolge der Elemente in `<label>` bestimmt die Position des Indikators. In Formularen steht er meist am Anfang der Zeile, in Einstellungslisten auch am Ende. Für die zweite Anordnung setzen Sie `sf-radio-button-container` an die erste Stelle und ergänzen am umschließenden Element die Klasse `content-main-between`.

:::example {id="components/radio/position" label="Position des Indikators"}
:::

## Zustände

Das native Eingabefeld bestimmt alle Zustände. Nur ein Fehler benötigt eine Klasse am umschließenden Element. Das Skript hält dort die Klassen `active` und `disabled` mit dem Feld synchron. Die Komponente reagiert selbst auf das Überfahren mit der Maus.

### Ausgewählt

Das native `checked` Attribut färbt den Ring mit der Primärfarbe und zeigt einen Punkt an. Die Auswahl einer Taste löscht alle anderen Tasten mit dem gleichen `name`.

:::example {id="components/radio/state-checked" label="Nicht ausgewählt und ausgewählt"}
:::

### Deaktiviert

Der native `disabled` dämpft den Indikator und den Text in allen Zuständen der Auswahl; die Schaltfläche erhält keinen Fokus und wird nicht mit der Form übermittelt.

:::example {id="components/radio/state-disabled" label="Deaktivierte Optionsfelder"}
:::

### Fehler

Die Klasse `error` am umschließenden Element gibt dem Indikatorrahmen die Fehlerfarbe. Schreiben Sie die Fehlermeldung in den Erläuterungstext. Das Skript verknüpft ihn mit dem Eingabefeld und setzt dort `aria-invalid="true"`.

:::example {id="components/radio/state-error" label="Optionsfeld im Fehlerzustand"}
:::

### Fokus

Erhält das Optionsfeld mit der Tabulatortaste den Fokus, zeigt der Indikator über `:focus-visible` einen Fokusring. Im Beispiel setzt die Klasse `focus-visible` am Eingabefeld denselben visuellen Zustand.

:::example {id="components/radio/state-focus" label="Optionsfeld mit Tastaturfokus"}
:::

## Barrierefreiheit

- Wrap the group in a `<fieldset>` with a `<legend>`. Die Legende gibt die gemeinsame Frage an, wie im obigen Beispiel.
- Legen Sie das sichtbare Etikett in das gleiche `<label>` wie die Eingabe.
- Die Tastenkombination Tab verschiebt den Fokus in eine Gruppe auf die ausgewählte Schaltfläche, Pfeiltasten wechseln den Auswahlstand innerhalb der Gruppe – das Verhalten des Browsers für eine einzelne `name`.
- Beschreiben Sie Fehler im Text, damit Benutzer sie unabhängig von Farbe identifizieren können.
- Der Indikator am Anfang der Zeile steht logisch am Anfang und spiegelt sich beim Rechtsauf Links-Schreiben. Im Modus der festgelegten Farben wird der Indikator mit Systemfarben gezeichnet.

## JavaScript

`SF.Radio.setState(input, state)` aktualisiert die nativen Funktasten `checked` und `disabled` Eigenschaften und zeichnet die gesamte Gruppe neu.

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

Die Funktion akzeptiert ausschließlich `<input type="radio">`; für andere Elemente gibt sie `false` zurück. Das Ereignis `change` wird nicht erzeugt. Der Formularreset wird vom Skript selbst überwacht.

Der Komponente wird die Klasse `Radio` registriert. `SF.Loader` tritt beim Ereignis `sf-loader-init` auf `window` auf; `SF.Loader.ready('Radio', callback)` übermittelt die Klasse, sobald sie registriert ist.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: 'Kurier', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

Zu den Parametern gehören `title`, `description`, `help` (hint-Symbolname), `size` (`1/2`, `1`, oder `2`), `name`, `value`, `checked` und `disabled`. Mit `type: 'font'` baut die Klasse eine ganze Gruppe von Beispielfliesen auf. Setzt `count` auf die Kachelnzahl, `text` auf die Probe, `value` und `description` auf Arrays von Werten und Beschreibungen und `checked` auf die ausgewählte Kachelnzahl. Die Komponente wendet `attrs` auf die Eingabe und die Klasse von `attrs.class` auf den Wrapper an.

## CSS-Klassen

**`sf-radio-button`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-radio-button` |
| Bestandteile | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| Größen | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| Element | CSS-Klassen |
|:---|:---|

**`sf-radio-group`**

| Element | CSS-Klassen |
|:---|:---|

**`sf-radio-text`**

| Element | CSS-Klassen |
|:---|:---|

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-radio-button`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-radio-button-background-color` | Ring füllen. Fokus hat seine eigene Füllung. | `transparent` |
| `--sf-radio-button-border-color` | Ringfarbe des nicht ausgewählten Optionsfelds. Bei Auswahl, Hover, Fehler und Deaktivierung gelten eigene Farben. | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | Dicke des Rings | `var(--sf-px)` |
| `--sf-radio-button-color` | Label Farbe in Ruhe. Der deaktivierte Zustand verwendet seine eigene Farbe. | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | Ringbreite und Höhe. | `var(--sf-text-height-1)` (abhängig von Größe) |
| `--sf-radio-button-gap` | Abstand zwischen Kugel und Beschriftung: Abstand in der Zeile, --sf-space-1/2 auf jedem Größensatz (12; in kompakter Anordnung und auf Mobilgeräten 8). | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | Ringrand und Punkt füllen, wenn ausgewählt. Der deaktivierte Zustand verwendet seine eigenen Farben. | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | Radio-Knopf-Ring im Fehlerzustand. | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-radio-button`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-radio-button--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-wrap--type-font:hover`: `transparent` | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button--size-1/2`: `var(--sf-radio-button-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-radio-button-box--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-background-color, transparent)` | `background-color` |
| `--sf-radio-button-box--border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `solid` | `border-style` |
| `--sf-radio-button-box--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-width, var(--sf-px))` | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box`: `none` | `box-shadow` |
| `--sf-radio-button-box--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-box`: `var(--sf-a0)` | `gap` |
| `--sf-radio-button-box--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-container`: `transparent` | `background-color` |
| `--sf-radio-button-description--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-radio-button-description--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-description--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-radio-button-description--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-description--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-radio-button-mark--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark`: `var(--sf-radio-button-checked-color, var(--sf-primary))` | `background-color` |
| `--sf-radio-button-mark--border-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-mark`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-radio-button-mark--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--height) / 2)` | `height` |
| `--sf-radio-button-mark--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--width) / 2)` | `width` |
| `--sf-radio-button-text--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-text`: `transparent` | `background-color` |
| `--sf-radio-button-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-text`: `var(--sf-radio-button-color, var(--sf-on-surface))` | `color` |
| `--sf-radio-button-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-radio-button-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-radio-button-top--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button .sf-radio-button-top`: `transparent` | `background-color` |
| `--sf-radio-button-top--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top`: `var(--sf-space-1/4)` | `gap` |

## Siehe auch

- [Segmentierte Steuerung](/de/smart/actions/segmented/) für die Auswahl eines Typs Stil oder andere kurze Optionen mit Fliesen.
- [Checkbox](/de/components/forms/checkbox/)
- [Schalter](/de/components/forms/switch/)
- [Smart-Komponente für Optionsfelder](/de/smart/forms/radio/)
