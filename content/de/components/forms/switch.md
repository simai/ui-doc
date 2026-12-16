---
title: "Schalter"
description: "Schalten Sie eine Einstellung sofort ein oder aus, ohne das Formular abzusenden."
profile: reference
---

# Schalter

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Ein Schalter aktiviert oder deaktiviert eine Einstellung unmittelbar nach der Betätigung. Wird der Wert erst mit dem Formular übermittelt, verwenden Sie ein [Kontrollkästchen](/de/components/forms/checkbox/).

## Beispiel

:::example {id="components/switch/overview" label="Schalter mit Beschriftung"}
:::

## HTML-Struktur

`label.sf-switch` enthält `sf-switch-toggler` mit `<input type="checkbox">` und `sf-switch-inner` sowie `sf-switch-container-wrap` für Beschriftung und Erläuterung.

- Hülle – `<label class="sf-switch">` mit einer Größe-Klasse: Sie bietet ein beschreibendes Label und eine klickbare Fläche. Der Komponentenskript findet die Schalter über `label.sf-switch`.
- Das native `<input type="checkbox" role="switch">` in `sf-switch-toggler` verwaltet `name`, `value`, `checked` und `disabled`, erhält den Fokus und übermittelt den Wert mit dem Formular. CSS macht das Eingabefeld transparent und dehnt es über die gesamte Schalterspur aus.
- `sf-switch-inner` ist der Daumen. Dieses dekorative Element erhält `aria-hidden="true"`.
- Text – in `sf-switch-container-wrap`: Beschriftung `sf-switch-text` innerhalb von `sf-switch-container` und `sf-switch-top`, Hinweis – `sf-switch-description`.
- Ein klassenbasierter Schalter nimmt eine Textzeile ein. Sein Container setzt den Zeilenabstand in einer Einstellungsliste. Für Standardabstand (40 bei der Größe `1`, 60 mit einer Beschreibung oder 32 in einer kompakten Region) stack [smart switches](/de/smart/forms/switch/) (`sf-switch`) in einer Spalte ohne Lücke.

:::example {id="components/switch/settings-list" label="Einstellungsliste"}
:::

## Varianten

### Größe

`sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2` • [Klassenreferenz](#css-klassen)

Die drei Größen `sf-switch--size-1/2`, `sf-switch--size-1` und `sf-switch--size-2` entsprechen den Feldern, Kontrollkästchen und Funktasten. Die Gleishöhe entspricht der Linienhöhe des Etiketts in jeder Größe. Passen Sie die anderen Felder und Tasten in der Form an.

:::example {id="components/switch/sizes" label="Schaltergrößen"}
:::

### Länge der Spur

`sf-switch--short` • [Bezugsklasse](#css-klassen)

Die Schalterspur ist normalerweise doppelt so lang wie hoch. Für kompakte Einstellungslisten verkürzt `sf-switch--short` sie auf das Anderthalbfache ihrer Höhe.

:::example {id="components/switch/track" label="Normale und kurze Schalterspur"}
:::

### Symbol im Schieber

`sf-switch-icon--off`, `sf-switch-icon--on` • [Bezugsklasse](#css-klassen)

Platzieren Sie das Symbol in `sf-switch-inner`. Es ist kein Modifikator erforderlich. Ein einzelner `sf-icon` ist in beiden Positionen sichtbar. Um Symbole zu tauschen, wenn der Schalter den Status ändert, geben Sie ihnen die Klassen `sf-switch-icon--off` und `sf-switch-icon--on`. Icons sind dekorativ.

:::example {id="components/switch/icons" label="Symbol im Schieber"}
:::

### Bestandteile

Der Schalter benötigt eine Beschriftung als zugänglichen Namen. Für eine Erläuterung verwenden Sie `sf-switch-description`. Eine [Hilfe](/de/smart/feedback/help-mark/) fügen Sie mit `sf-help-mark` neben der Beschriftung in `sf-switch-top` ein. Diese separate Schaltfläche öffnet den Hilfetext, ohne die Einstellung umzuschalten. Das Komponentenskript verknüpft Beschriftung und Erläuterung mit dem Eingabefeld. Für zustandsabhängige Erläuterungen setzen Sie am umschließenden Element sowohl `data-sf-switch-on-text` als auch `data-sf-switch-off-text`. Bei jedem Umschalten setzt das Skript den passenden Text ein.

:::example {id="components/switch/composition" label="Bestandteile"}
:::

### Position

Die Reihenfolge der Teile innerhalb des `<label>` bestimmt die Position des Schalters. Legen Sie es am Anfang in typischen Formen oder am Ende in Einstellungszeilen. Legen Sie `sf-switch-container-wrap` für eine Endposition zuerst und fügen Sie `content-main-between` zum Wrapper hinzu.

:::example {id="components/switch/position" label="Position"}
:::

## Zustände

Das native Eingabefeld bestimmt den Zustand. Das Skript hält die Klassen `active` und `disabled` am umschließenden Element mit ihm synchron. Bei `active` verschiebt sich der Griff und die Symbole wechseln. Beim Überfahren und Drücken reagiert die Komponente selbst.

### Eingeschaltet

Das native `checked` Attribut füllt den Track mit der Primärfarbe und verschiebt den Daumen an das logische Ende.

:::example {id="components/switch/state-checked" label="Aus- und eingeschaltet"}
:::

### Deaktiviert

Der native `disabled` dämpft die Schaltfläche, den Schieberegler und den Text in jeder Position; der Schalter erhält keinen Fokus und wird nicht mit der Form übermittelt.

:::example {id="components/switch/state-disabled" label="Deaktivierte Schalter"}
:::

### Fokus

Wenn der Benutzer Tab drückt, um den Schalter zu fokussieren, gibt `:focus-visible` dem Track einen Fokusring. Das Beispiel wendet die Klasse `focus-visible` auf die Eingabe an, die die Komponente auf die gleiche Weise wie `:focus-visible` ausgibt.

:::example {id="components/switch/state-focus" label="Schalter mit Tastaturfokus"}
:::

## Barrierefreiheit

- Mit `role="switch"` am Eingabefeld erkennen Screenreader den Schalter und geben seinen Zustand als „ein“ oder „aus“ aus.
- Die Bezeichnung bezieht sich auf die Einstellung, nicht auf die Aktion: „Benachrichtigungen“, nicht „Benachrichtigungen aktivieren“. Sie befindet sich innerhalb desselben `<label>`, wie der Input.
- Ein Schalter wendet seine Einstellung sofort an. Verwenden Sie ein Kontrollkästchen, wenn die Änderung eine Bestätigung oder Formular-Einreichung erfordert.
- Wechselt mit Leertaste; sichtbarer Fokus zeichnet den Komponenten. Im Modus der erzwungenen Farben werden die Leiste und der Schieberegler mit Systemfarben gezeichnet.
- Daumen und Icons sind vor der Hilfstechnologie verborgen. Der Input vermittelt den Zustand.
- Mit `prefers-reduced-motion` bewegt sich der Daumen ohne Animation. In rechts-nach-links-Layouts bewegt er sich in die entgegengesetzte Richtung.

## JavaScript

`SF.Switch.setState(input, state)` aktualisiert den nativen Schalterzustand und zeichnet den Wrapper neu.

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

Die Funktion akzeptiert nur `<input type="checkbox">` und die Felder `checked` und `disabled`. Sie gibt `false` für ein anderes Element zurück. Sie versendet `change` nicht. Das Script verarbeitet Formular zurücksetzen automatisch.

Die Komponente registriert die `Switch` Klasse, die einen Schalter von ihren Parametern baut. `SF.Loader` ist verfügbar, wenn `sf-loader-init` auf `window` feuert. Sobald die Klasse registriert ist, gibt `SF.Loader.ready('Switch', callback)` sie an den Callback weiter.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: 'Auto speichern', on: 'Ein', off: 'Aus', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

Zu den Parametern gehören `title` (oder `label`), `description`, `help` (hint icon name), `size` (`1/2`, `1` oder `2`), `name`, `value`, `checked`, `disabled`, und das Paar `on` und `off` (Beschreibungen für die beiden Positionen). Die Komponente gilt `attrs` für die Eingabe und die Klasse von `attrs.class` für den Wrapper.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-switch` |
| Bestandteile | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| Modifikatoren | `sf-switch--short` |
| Größen | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-switch`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-switch-background-color` | Track fill wenn aus. An, gedrückt, und deaktiviert Staaten verwenden ihre eigenen fills. | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | Schienengrenze in Ruhe. Hover und behinderte Staaten nutzen ihre eigenen Grenzen. | `var(--sf-outline)` |
| `--sf-switch-border-width` | Breite der Spurgrenze. Die Thumb-Position wird vom äußeren Rand gemessen, so dass sie an ihrem Platz bleibt. | `var(--sf-px)` |
| `--sf-switch-radius` | Kurvenradius verfolgen. | `var(--sf-radius-circle)` |
| `--sf-switch-color` | Labelfarbe. Der deaktivierte Zustand verwendet seine eigene Farbe. | `var(--sf-on-surface)` |
| `--sf-switch-gap` | Abstand zwischen Pfad und Beschriftung: Abstand in der Zeile, --sf-space-1/2 unabhängig von der Schriftgröße (12; in kompakter Darstellung und auf Mobilgeräten 8). | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-switch`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch--size-1/2`: `var(--sf-switch-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch.sf-switch--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-container`: `transparent` | `background-color` |
| `--sf-switch-container--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-container`: `var(--sf-switch-color, var(--sf-on-surface))` | `color` |
| `--sf-switch-container--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-switch-container--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-container--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-container`: `var(--sf-a0)` | `gap` |
| `--sf-switch-container--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-switch-container-wrap--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-container-wrap`: `transparent` | `background-color` |
| `--sf-switch-container-wrap--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-container-wrap`: `var(--sf-space-0)` | `gap` |
| `--sf-switch-description--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-switch-description--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-switch-description--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-switch-description--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-description--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-switch-inner--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-inner`: `var(--sf-on-surface-variant)` | `background-color` |
| `--sf-switch-inner--border-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-inner`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-switch-inner--direction` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `[dir=rtl] .sf-switch .sf-switch-inner`: `-1` | `transform` |
| `--sf-switch-inner--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-inner`: `0px` | `transform` |
| `--sf-switch-inner--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `width` |
| `--sf-switch-toggler--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `var(--sf-switch-background-color, var(--sf-surface-place))` | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-color, var(--sf-outline))` | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `solid` | `border-style` |
| `--sf-switch-toggler--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-width, var(--sf-px))` | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler`: `none` | `box-shadow` |
| `--sf-switch-toggler--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `var(--sf-switch--track-height)` | `height` |
| `--sf-switch-toggler--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-top` |
| `--sf-switch-toggler--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))` | `width` |
| `--sf-switch-top--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch .sf-switch-top`: `transparent` | `background-color` |
| `--sf-switch-top--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-switch.sf-switch--size-1/2 .sf-switch-top`: `var(--sf-space-1/4)` | `gap` |

## Siehe auch

- [Checkbox](/de/components/forms/checkbox/)
- [Smart-Komponente schalten](/de/smart/forms/switch/)
