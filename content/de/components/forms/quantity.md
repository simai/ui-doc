---
title: "Mengeneingabe"
description: "Geben Sie eine Zahl direkt ein oder ändern Sie sie mit Schaltflächen um eine festgelegte Schrittweite."
profile: reference
---

# Mengeneingabe

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

Die Mengeneingabe übernimmt Zahlen von der Tastatur oder ändert sie mit Minus und Plus um die festgelegte Schrittweite. Sie eignet sich für Stückzahlen, Plätze, Personen und andere begrenzte Zahlenwerte. Für freien Text verwenden Sie ein [Textfeld](/de/components/forms/inputs/). Mit `sf-quantity--steppers-none` entsteht ein Feld ohne Schaltflächen und mit Einheit direkt hinter der Zahl (`sf-quantity-row`, `sf-quantity-unit`). Die [Smart-Mengeneingabe](/de/smart/forms/quantity/) erzeugt dieses Feld mit `steppers="none"`. Ihr Warenkorbmodus `removable` zeigt am Mindestwert einen Papierkorb anstelle von Minus. Die Seite kann das Entfernen rückgängig machen lassen.

## Beispiel

:::example {id="components/quantity/overview" label="Anzahl der Plätze eingeben" preview=sandbox log="change" log_console=true log_open=false}
:::

## HTML-Struktur

`label.sf-quantity` enthält die Beschriftung `sf-quantity-label` und `sf-quantity-wrap`. Darin stehen die Schaltfläche zum Verringern, das native `<input>` und die Schaltfläche zum Erhöhen.

- Hülle – `<label class="sf-quantity">` mit Dimensions- und Hilfsklassen `flex flex-col`. Der Komponentenskript sucht die Felder nach `.sf-quantity`.
- Die Beschriftung `sf-quantity-text` steht in `sf-quantity-label`. Der Stern `sf-quantity-required` kennzeichnet ein Pflichtfeld. Das Skript verknüpft die Beschriftung über `aria-labelledby` mit dem Feld.
- Von den beiden `sf-quantity-count` Tasten werden die ersten Dekremente und die zweite den Wert erhöht. Verwenden Sie neutrale, niederdrucksarme Icon-Tasten: `sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant` mit `type="button"` und einem individuellen `aria-label`. Ein Hintergrund erscheint nur auf dem Hover. `sf-quantity` dimensioniert die Tasten einen Schritt unterhalb des Feldes unabhängig von der Größenklasse in der Markup.
- `<input type="text">` mit `inputmode="numeric"` oder `"decimal"` hält den Wert und `name`. Setzen Sie die Grenzen und erhöhen Sie sich mit `min`, `max` und `step`. Das Feld verwendet den Typ `text`, so dass es Zahlen in der Seite anzeigen kann.

## Varianten

### Größe

`sf-quantity--size-1/3`, `sf-quantity--size-1/2`, `sf-quantity--size-1`, `sf-quantity--size-2`, `sf-quantity--size-3` • [Klassenreferenz](#css-klassen)

Fünf Stufen, wie ein Textfeld: auf dem Computer 28, 32, 40, 48 und 56 px. Die Höhe des Feldes entspricht der Höhe des Textfelds derselben Stufe; die Größe ändert sich bei der Beschriftung, dem Feld und der Schaltfläche gemeinsam.

:::example {id="components/quantity/sizes" label="Größen der Mengeneingabe"}
:::

### Breite

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Referenz](#css-klassen)

Wählen Sie die Breite nach dem erwarteten Inhalt. `short` entspricht 20 Zeichen für Datum, Zahl oder Code, `medium` 28 Zeichen für Name oder Telefonnummer und `long` 44 Zeichen für Pfad, E-Mail- oder Postadresse. Setzen Sie die Klasse am Wurzelelement `.sf-quantity`. Das Feld bleibt auf diese Breite und auf die Breite seines Containers begrenzt. Bei 16 px Textgröße entsprechen die Stufen 160, 224 und 352 px, in kompakter Darstellung und auf dem Smartphone 140, 196 und 308 px. Ohne Breitenklasse füllt das Feld den Container. Die Smart-Komponente `sf-input-quantity` setzt mit `width="short | medium | long"` dieselbe Klasse, sodass die Breite bereits beim ersten Anzeigen stimmt.

:::example {id="components/quantity/width" label="Breite der Mengeneingabe"}
:::

### Darstellung

`sf-quantity--filled` • [Bezugsklasse](#css-klassen)

Das Standardfeld hat einen dünnen Rand. Für dichte Formen und Platten gibt `sf-quantity--filled` ihm eine klangliche Oberfläche mit einer unteren Linie statt einer umgebenden Grenze, wie `sf-input--filled`. Die Füllung verdunkelt einen Schritt auf dem Hover. Während die Benutzertypen, das Feld zeigt die regelmäßige Grenze. Fehler und deaktivierte Zustände verwenden ihre eigenen Füllungen. Verwenden Sie ein Aussehen in einem Formular.

:::example {id="components/quantity/variants" label="Feld mit Rahmen oder Hintergrund"}
:::

### Grenzwerte und Schrittweite

Stellen Sie `min`, `max` und `step` auf die Eingabe ein, um die Grenzen und den Knopfschritt anzugeben. Jede Schaltfläche wird an der entsprechenden Grenze deaktiviert. Wenn der Fokus das Feld verlässt, wird ein manuell eingegebener Wert in den Bereich eingespannt, ohne einen Schritt zu runden. Ein leeres Feld bleibt leer. Standardmäßig bestimmt `step` die Anzahl der Dezimalstellen.

:::example {id="components/quantity/bounds" label="Ganzzahlige und gebrochene Schrittweite"}
:::

### Zahlenformat

Das Feld formatiert die Anzahl in der Seite. Setzen Sie eine andere Lokalisierung mit `data-locale` im `Intl.NumberFormat` Format. Verwenden Sie `data-precision` für Dezimalstellen und `data-grouping="false"`, um die Zifferngruppierung zu deaktivieren.

:::example {id="components/quantity/formatting" label="Deutsches und englisches Zahlenformat"}
:::

### Eingabemodus

Standardmäßig entfernt das Feld Zeichen, die keine Zahl bilden können. Mit `data-input-mode="strict"` lassen sich ungültige Zeichen weder eintippen noch einfügen. `data-allow-negative="true"` erlaubt ein Minuszeichen, `data-allow-decimal="true"` erlaubt Nachkommastellen. Ohne diese Angabe sind Nachkommastellen zulässig, wenn die Genauigkeit größer als null ist. `data-mask="true"` aktiviert die numerische Eingabemaske des Frameworks. Sie hält den Wert zwischen `min` und `max` und berücksichtigt die eingestellte Anzahl an Nachkommastellen. Tausendertrennzeichen fügt sie nicht ein.

:::example {id="components/quantity/input-modes" label="Strikte Eingabe und Zahlenmaske"}
:::

## Zustände

Die nativen Attribute des Eingabefelds bestimmen den Zustand. Nur zur Fehlerkennzeichnung ist eine Klasse am umschließenden Element nötig. Das Skript aktiviert und deaktiviert die Schaltflächen abhängig von Feldzustand und Wert. Die Komponente reagiert selbst auf das Überfahren mit der Maus.

### An der Grenze

Bei `min` ist die Dekrement-Taste deaktiviert. Bei `max` ist die Inkrement-Taste deaktiviert.

:::example {id="components/quantity/state-boundary" label="An der Grenze"}
:::

### Schreibgeschützt

Das native `readonly` Attribut hält den Wert fokussierbar und zum Kopieren bereit, während beide Tasten deaktiviert werden.

:::example {id="components/quantity/state-readonly" label="Schreibgeschütztes Feld"}
:::

### Nicht verfügbar

Das native `disabled` Attribut dimmt das gesamte Feld und deaktiviert beide Schaltflächen. Der Wert wird aus Formular-Einreichungen weggelassen.

:::example {id="components/quantity/state-disabled" label="Deaktiviertes Feld"}
:::

### Fehler

Mit `error` am umschließenden Element erhält der Rahmen die Fehlerfarbe. Die Minus- und Plusschaltflächen behalten ihre Farbe. Schreiben Sie die Meldung in die Zeile `sf-quantity-hint-text-wrap` mit `data-field-message="error"` unter dem Feld. Die Zeile erhält die Fehlerfarbe. Das Skript setzt am Eingabefeld `aria-invalid="true"` und verknüpft es über `aria-describedby` und `aria-errormessage` mit der Meldung. Ohne Fehler dient dieselbe Zeile als dauerhafte Erläuterung.

:::example {id="components/quantity/state-error" label="Feld im Fehlerzustand"}
:::

### Fokus

Das Feld oder die Schaltfläche im Fokus erhält ein Fokusring – identisch, egal ob über die Tastenkombination Tab oder durch Mausklick. Drücken Sie das Beispielfeld mit der Tastenkombination Tab oder klicken Sie darauf.

:::example {id="components/quantity/state-focus" label="Feld mit Tastaturfokus"}
:::

## Barrierefreiheit

- Die sichtbare Beschriftung bezeichnet das Feld, jede Schaltfläche erhält ihren `aria-label`, der angibt, was sie ändert: „Anzahl der Plätze verringern“.
- Die Tasten und Eingaben befinden sich in der Fokusreihenfolge. Benutzer können den Wert eingeben oder eine Schaltfläche mit Leertaste oder Eingabetaste aktivieren.
- Bildschirmleser geben einen Knopf an, der an seinem Limit deaktiviert ist, als nicht verfügbar. Geben Sie die Grenzen im Etikett oder Hinweis an.
- Beschreiben Sie Fehler in Text, so dass Benutzer sie unabhängig von Farbe identifizieren können. Die Anwendung muss auch den Wert auf dem Server validieren.
- Im erzwungenen Farbmodus verwendet der Fokusring eine Systemfarbe.

## JavaScript

Die Aktivierung einer Schaltfläche ändert den Wert um einen Schritt und sendet ein blubble `change` Ereignis auf der Eingabe. Typing erzeugt Standard-`input` und `change` Ereignisse. Das Zurücksetzen eines Formulars stellt den Ausgangswert des Eingabevorgangs wieder her, es sei denn, ein Reset-Handler bricht das Ereignis ab.

:::example {id="components/quantity/reset" label="Formular zurücksetzen"}
:::

Im Beispiel berechnet die Seite die Bestellsumme auf `change` neu.

:::example {id="components/quantity/total" label="Gesamtbetrag aus der Menge berechnen" preview=sandbox log="change" log_open=false}
:::

Die Komponente registriert die `Quantity` Klasse. `SF.Loader` ist verfügbar, wenn `sf-loader-init` auf `window` feuert. Sobald die Klasse registriert ist, gibt `SF.Loader.ready('Quantity', callback)` sie an den Callback weiter.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: 'Anzahl der Plätze', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: 'Anzahl der Plätze verringern', incrementLabel: 'Anzahl der Plätze erhöhen'},
  });
  document.querySelector('#order').append(field.render());
}));
```

Unterstützt werden `label`, `name`, `value`, `placeholder`, `size` (`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode` (`soft` oder `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon` und `incrementIcon`. Ohne Angaben ist das Feld freiwillig und hat keine Beschriftung. Geben Sie `label` an und bei Pflichtangaben auch `required`. Die Schaltflächen heißen in der Seitensprache „Wert verringern“ und „Wert erhöhen“. Mit `decrementLabel` und `incrementLabel` können Sie genauer benennen, welcher Wert sich ändert.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-quantity` |
| Bestandteile | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| Modifikatoren | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| Größen | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-quantity`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-quantity-background-color` | Feld füllen in Ruhe. Der Fehlerzustand verwendet seine eigene Füllung. | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | Feldgrenze in Ruhe. Hover, gedrückt, Fehler, und behinderte Staaten nutzen ihre eigenen Grenzen. | `var(--sf-outline)` |
| `--sf-quantity-border-width` | Feldrandbreite auf allen Seiten. | `var(--sf-px)` |
| `--sf-quantity-radius` | Eckenradius des Felds. | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | Anzahl Farbe. Der deaktivierte Zustand verwendet seine eigene Farbe. | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | Der Abstand innerhalb des Felds vor „−“ und nach „+“ ist standardmäßig dem Abstand der Knöpfe oben und unten gleich, weshalb sie auf dem gleichen Abstand von allen Rändern stehen. | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))` (abhängig von Größe) |
| `--sf-quantity-padding-block` | Feldpolsterung über und unter dem Inhalt. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` (abhängig von Größe) |
| `--sf-quantity-gap` | Abstand zwischen den Buttons und der Zahl. Wert des Klassenkomponenten; bei sf-input-quantity – 0, die Buttons stehen direkt an der Zahl. | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | Eckradius der Minus- und Plustasten. | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | Feldrahmen bei Fehler. | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-quantity`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-quantity--inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `max(var(--sf-space-1/2), var(--sf-b2))` | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)` | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1`: `calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))` | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap`: `calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-input--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap input`: `transparent` | `background-color` |
| `--sf-quantity-input--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity input`: `var(--sf-quantity-color, var(--sf-on-surface))` | `color` |
| `--sf-quantity-input--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-input--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-input--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-input--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-input--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-label`: `transparent` | `background-color` |
| `--sf-quantity-label--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-quantity-placeholder--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-placeholder--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-placeholder--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-placeholder--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-required--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-required`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-required--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-required--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-required--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-required--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-text`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-wrap--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-quantity-wrap--block-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-ui-1--control-height)` | `height`, `block-size` |
| `--sf-quantity-wrap--border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap`: `none` | `box-shadow` |
| `--sf-quantity-wrap--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-gap, var(--sf-space-2))` | `gap` |
| `--sf-quantity-wrap--line-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |

## Siehe auch

- [Textfelder](/de/components/forms/inputs/)
- [Icon-Tasten](/de/components/actions/icon-buttons/)
