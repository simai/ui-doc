---
title: "Kontrollkästchen"
description: "Schalten Sie unabhängige Optionen ein oder aus oder wählen Sie mehrere Werte aus einer Liste."
profile: reference
---

# Kontrollkästchen

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Ein Kontrollkästchen schaltet eine unabhängige Option ein oder aus. Mehrere Kontrollkästchen erlauben mehrere Werte aus einer Liste. Verwenden Sie für genau eine Auswahl [Optionsfelder](/de/components/forms/radio/) und für eine sofort wirksame Einstellung einen [Schalter](/de/components/forms/switch/).

## Beispiel

:::example {id="components/checkbox/overview" label="Kontrollkästchen mit Beschriftung"}
:::

## HTML-Struktur

`label.sf-checkbox` enthält zunächst `sf-checkbox-box` mit `<input type="checkbox">` und `sf-icon`, anschließend `sf-checkbox-container` mit der Beschriftung.

- Das umschließende `<label class="sf-checkbox">` gibt dem Kontrollkästchen einen zugänglichen Namen und vergrößert seine Klickfläche. Das Skript erkennt es am Selektor `label.sf-checkbox`.
- Das native `<input type="checkbox">` verwaltet `name`, `value`, `checked` und `disabled`. Es erhält den Tastaturfokus und übermittelt den Wert mit dem Formular. Setzen Sie es direkt in `sf-checkbox-box`. Nur dort blendet das Stylesheet das native Kontrollkästchen aus.
- Das Symbol `sf-icon` steht hinter dem Eingabefeld. Das Skript setzt seinen Inhalt auf `check`, wenn das Kästchen aktiviert ist, und auf `remove` bei einer Teilauswahl. Ohne das Symbol bleibt der Indikator leer.
- Setzen Sie die Beschriftung `sf-checkbox-label` innerhalb von `sf-checkbox-top` oder direkt in `sf-checkbox-container`. Eine zusätzliche Erläuterung gehört in `sf-checkbox-description`.

## Varianten

### Größe

`sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2` • [Klassenreferenz](#css-klassen)

Die Größen `sf-checkbox--size-1/2`, `sf-checkbox--size-1` und `sf-checkbox--size-2` entsprechen denen der Formularfelder, Optionsfelder und Schalter. Eine Größenänderung betrifft den Indikator, die Beschriftung und die Erläuterung. Wählen Sie dieselbe Größe wie für die übrigen Felder und Schaltflächen. In einer Liste richtet sich die Größe nach den Listeneinträgen.

:::example {id="components/checkbox/sizes" label="Größen des Kontrollkästchens"}
:::

### Bestandteile

Jedes Kontrollkästchen benötigt eine Beschriftung als zugänglichen Namen. Für eine Erläuterung verwenden Sie `sf-checkbox-description`. Eine zusätzliche [Hilfe](/de/smart/feedback/help-mark/) fügen Sie mit `sf-help-mark` in `sf-checkbox-top` neben der Beschriftung ein. Ihre Schaltfläche öffnet den Hilfetext und lässt den Auswahlzustand unverändert. Ein einfaches `sf-icon` öffnet keinen Hilfetext. Das Skript verknüpft die Beschriftung und die Erläuterung über `aria-labelledby` und `aria-describedby` mit dem Eingabefeld. Bereits vergebene `id`-Werte bleiben erhalten.

:::example {id="components/checkbox/composition" label="Beschriftung, Erläuterung und Symbol"}
:::

### Position des Indikators

Die Reihenfolge der beiden Elemente in `<label>` bestimmt, wo der Indikator steht. In Formularen steht er üblicherweise am Zeilenanfang. In Einstellungslisten kann er am Zeilenende stehen. Verwenden Sie diese Anordnung dann einheitlich.

:::example {id="components/checkbox/position" label="Position des Indikators"}
:::

## Zustände

Das native Eingabefeld steuert die Zustände. Nur bei einem Fehler benötigt das umschließende Element eine zusätzliche Klasse. Auf das Überfahren mit der Maus und auf das Drücken reagiert die Komponente selbst.

### Aktiviert

Mit `checked` erhält der Indikator die Primärfarbe und zeigt ein Häkchen.

:::example {id="components/checkbox/state-checked" label="Nicht aktiviert und aktiviert" preview=sandbox}
:::

### Gemischter Zustand

Sind nur einige untergeordnete Optionen ausgewählt, zeigt das Kontrollkästchen einen Strich anstelle des Häkchens. Dieser Zustand erzeugt beim Absenden keinen dritten Wert. Ein natives HTML-Attribut dafür gibt es nicht. Setzen Sie `input.indeterminate = true` oder verwenden Sie `data-indeterminate`. Das Skript überträgt dieses Attribut beim Initialisieren einmalig in die Eigenschaft. Weitere Änderungen nehmen Sie mit JavaScript vor.

:::example {id="components/checkbox/state-indeterminate" label="Gemischter Zustand"}
:::

### Deaktiviert

Mit `disabled` erscheinen Indikator und Text in allen Auswahlzuständen abgeschwächt, auch bei einer Teilauswahl. Das Kästchen erhält keinen Fokus und sein Wert wird beim Absenden des Formulars ausgelassen.

:::example {id="components/checkbox/state-disabled" label="Deaktivierte Kontrollkästchen"}
:::

### Fehler

Die Klasse `error` am umschließenden Element gibt dem Indikatorrahmen die Fehlerfarbe. Schreiben Sie die Fehlermeldung in den Erläuterungstext. Das Skript verknüpft ihn mit dem Eingabefeld und setzt dort `aria-invalid="true"`.

:::example {id="components/checkbox/state-error" label="Kontrollkästchen im Fehlerzustand"}
:::

### Fokus

Erhält das Kontrollkästchen mit der Tabulatortaste den Fokus, zeigt der Indikator über `:focus-visible` einen Fokusring. Im Beispiel setzt die Klasse `focus-visible` am Eingabefeld denselben visuellen Zustand.

:::example {id="components/checkbox/state-focus" label="Kontrollkästchen mit Tastaturfokus"}
:::

## Barrierefreiheit

- Legen Sie das sichtbare Etikett in das gleiche `<label>` wie die Eingabe.
- Fassen Sie zusammengehörige Kontrollkästchen in einem `<fieldset>` mit `<legend>` zusammen. Nennen Sie in der Legende die gemeinsame Frage und weisen Sie darauf hin, dass mehrere Antworten zulässig sind. Jedes Kontrollkästchen übermittelt seinen eigenen Wert.
- Beschreiben Sie Fehler im Text, damit Benutzer sie unabhängig von Farbe identifizieren können.
- Wählen Sie Optionen nur vor, wenn es einen spezifischen Grund für die Aufgabe gibt.
- Leertaste schaltet das Kontrollkästchen. Die Komponente liefert einen sichtbaren Fokusanzeiger.
- Ein Indikator am Anfang der Zeile folgt der logischen Startkante und Spiegel in rechts-nach-links Layouts.

:::example {id="components/checkbox/group" label="Gruppe von Kontrollkästchen"}
:::

Ein klassenbasiertes Kontrollkästchen nimmt eine Textzeile ein. Sein Container setzt den Zeilenabstand. Für eine Gruppe mit Standardabstand (40 bei der Größe `1`, 60 mit einer Beschreibung oder 32 in einer kompakten Region), verwenden Sie die [Auswahleingabe](/de/smart/forms/input-choice/) `sf-input-choice` mit `appearance="list"`, oder verwenden Sie intelligente Kontrollkästchen.

## JavaScript

`SF.Checkbox.setState(input, state)` ändert den nativen Kontrollkästchenzustand und zeichnet den Indikator neu.

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

Die Funktion akzeptiert nur `<input type="checkbox">` und die Felder `checked`, `indeterminate` und `disabled`. Sie gibt `false` für ein anderes Element zurück. Sie versendet `change` nicht. Nach Änderung des Wertes versendet die Anwendung das entsprechende Ereignis und aktualisiert ihr Datenmodell.

Die Komponente registriert die `Checkbox` Klasse, die aus ihren Parametern ein Kontrollkästchen baut. `SF.Loader` ist verfügbar, wenn `sf-loader-init` auf `window` feuert. Sobald die Klasse registriert ist, gibt `SF.Loader.ready('Checkbox', callback)` sie an den Callback weiter.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: 'Updates erhalten', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

Zu den Parametern gehören `title`, `description`, `help` (hint icon name), `size` (`1/2`, `1`, oder `2`), `name`, `value`, `checked`, `disabled` und `indeterminate`. Die Komponente gilt `attrs` für die Eingabe und die Klasse von `attrs.class` auf den Wrapper.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-checkbox` |
| Bestandteile | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| Größen | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-checkbox`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-checkbox-background-color` | Füllen Sie das ungecheckte Feld. Kontrollierte, Fehler und deaktivierte Zustände verwenden ihre eigenen Füllungen. | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | Rahmenfarbe eines nicht aktivierten Kontrollkästchens. Bei Auswahl, Hover, Fehler und Deaktivierung gelten jeweils eigene Farben. | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | Randbreite auf allen vier Seiten der Box. | `var(--sf-px)` |
| `--sf-checkbox-radius` | Box Eckradius. | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | Box Breite und Höhe. | `var(--sf-text-height-1)` (abhängig von Größe) |
| `--sf-checkbox-gap` | Abstand zwischen Quadrat und Beschriftung: Abstand in der Zeile, --sf-space-1/2 unabhängig von der Größe (12; in kompakter Anordnung und auf Mobilgeräten 8). | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | Füllung und Rahmen des Quadrats im markierten, unbestimmten oder angeklickten Zustand; im Fehler- oder deaktivierten Zustand anders. | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | Feldgrenze im Fehlerzustand. | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-checkbox`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox--size-1/2`: `var(--sf-checkbox-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-checkbox-box--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-background-color, var(--sf-surface-place))` | `background-color` |
| `--sf-checkbox-box--border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-color, var(--sf-outline))` | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box`: `none` | `box-shadow` |
| `--sf-checkbox-box--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `height` |
| `--sf-checkbox-box--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `width` |
| `--sf-checkbox-container--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-container`: `transparent` | `background-color` |
| `--sf-checkbox-description--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-checkbox-description--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-description--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-checkbox-description--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-description--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-checkbox-label--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-label`: `transparent` | `background-color` |
| `--sf-checkbox-label--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-label`: `var(--sf-on-surface)` | `color` |
| `--sf-checkbox-label--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-label`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-label--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-checkbox-label--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-label`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-label--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-checkbox-top--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-top`: `transparent` | `background-color` |
| `--sf-checkbox-top--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-checkbox .sf-checkbox-top`: `var(--sf-space-1/4)` | `gap` |

## Siehe auch

- [Optionsfelder](/de/components/forms/radio/)
- [Schalter](/de/components/forms/switch/)
- [Checkbox intelligente Komponente](/de/smart/forms/checkbox/)
