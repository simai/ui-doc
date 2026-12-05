---
title: "Ländervorwahl"
description: "Erfassen Sie Telefonnummern mit Vorwahl, Flagge und Eingabemaske für das ausgewählte Land."
profile: reference
---

# Ländervorwahl

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

Das Feld erfasst eine Telefonnummer mit internationaler Vorwahl. Eine Flagge zeigt das gewählte Land, die Länderliste ermöglicht einen Wechsel und die Eingabemaske formatiert die Nummer nach den Regeln des Landes. Steht das Land bereits fest, genügt ein [Textfeld](/de/components/forms/inputs/) mit Eingabemaske.

## Beispiel

:::example {id="components/country-code/overview" label="Telefonnummer mit Länderauswahl"}
:::

## HTML-Struktur

`label.sf-country-code` enthält die Beschriftung `sf-country-code-label`, den Rahmen `sf-country-code-field` mit der Länderschaltfläche `sf-country-code-left` und `<input type="tel">` sowie den Hinweis `sf-country-code-hint`.

- Verwenden Sie `<label class="sf-country-code">` mit einer Größenklasse und den `flex flex-col` Utilities. Legen Sie die `data-*` Konfigurationsattribute auf diesen Wrapper. Das Skript findet Felder mit `.sf-country-code`.
- Verwenden Sie `sf-country-code-left` mit einem leeren `sf-country-code-flag-icon` und einem `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>` Pfeil für den Länderauswahlschalter. Das Skript zeichnet die Flagge und gibt dem Knopf die `button` Rolle und einen zugänglichen Namen.
- Das native `<input type="tel">` besitzt die Telefonnummer einschließlich seines Rufcodes, zusammen mit `name` und `required`. Es beteiligt sich an `FormData`, Validierung und Formularrückstellungen. Das Skript hält den Rufcode als Benutzertypen bereit.
- Liste der Länder `sf-country-code-list` wird vom Skript aus dem Referenzdokument mit 243 Ländern erstellt; Namen werden auf der Sprache `data-locale` oder der Seite verwendet.
- Setzen Sie das erste Land mit `data-iso2` mit einem ISO 3166-1 Code wie `RU`. Stellen Sie `data-max-items` auf die Anzahl der Länder, die aus dem Verzeichnis angezeigt werden sollen.

## Varianten

### Länderauswahl

`sf-country-code--fixed-dial-code` • [Bezugsklasse](#css-klassen)

Mit `data-multi-country="true"` (der Standardeinstellung) öffnet sich die Länderliste. `data-multi-country="false"` behebt das Land mit `data-iso2` oder `data-dial-code`. Das Skript entfernt den Pfeil, fügt `sf-country-code--fixed-dial-code` zum Wrapper hinzu und macht die Flagge nicht interaktiv. Verwenden Sie ein festes Land, wenn das Formular nur Zahlen aus diesem Land akzeptiert.

:::example {id="components/country-code/modes" label="Länderauswahl"}
:::

Entspricht die eingegebene Vorwahl keinem Land, setzt das Skript am umschließenden Element `sf-country-code--unknown`. Anstelle der Flagge erscheint ein leerer Rahmen. Die Länder-Schaltfläche kennzeichnet die Vorwahl als unbekannt.

### Größe

`sf-country-code--size-1/3`, `sf-country-code--size-1/2`, `sf-country-code--size-1`, `sf-country-code--size-2`, `sf-country-code--size-3` • [Klassenreferenz](#css-klassen)

Die fünf Größen, von `sf-country-code--size-1/3` bis `sf-country-code--size-3`, entsprechen Textfeldern. Das Feld ist so groß wie ein Knopf der gleichen Größe. Skalierung skaliert das Etikett, den Rahmen, die Flagge und die Liste zusammen.

:::example {id="components/country-code/sizes" label="Größen des Felds für die Ländervorwahl"}
:::

### Eingabemaske

Ohne Maske bleibt die Nummer wie eingegeben. `data-use-mask="true"` formatiert sie mit der gewählten Country-Maske. Ändernde Länder ändern die Maske und bewahren den eingegebenen Teil der Nummer auf. `data-mask-style="brackets"` setzt den Träger oder die Area Code in Klammern. Um eine benutzerdefinierte Maske für jedes Land zu verwenden, setzen Sie `data-mask-pattern` zusammen mit `data-use-country-masks="false"`.

:::example {id="components/country-code/masks" label="Feld ohne Eingabemaske und mit Ländermaske"}
:::

### Eigene Länderliste

Um die Länderauswahl einzuschränken, legen Sie im umschließenden Element eine eigene Liste an. `sf-country-code-list` enthält `sf-country-code-items` und darin die Einträge `sf-country-code-item` mit `data-iso2`, `data-code` und optional `data-mask-pattern`. Der sichtbare Text eines Eintrags ist zugleich sein zugänglicher Name. In der Maske steht `0` für eine Ziffer. Schreiben Sie wie im Verzeichnis auch die Ziffern der Ländervorwahl als Nullen. Die Maske ersetzt die Nullen der Reihe nach durch die Ziffern des Werts. Eine beschränkte Auswahlliste validiert die Nummer nicht. Welche Länder zulässig sind, muss der Server prüfen.

:::example {id="components/country-code/countries" label="Liste mit zwei Ländern"}
:::

## Zustände

Das native Feld steuert Verfügbarkeit und Fokus. Fehler kennzeichnet `error` am umschließenden Element. Bei geöffneter Liste setzt das Skript selbst `open`. Auch die Reaktion auf das Überfahren mit der Maus übernimmt die Komponente.

### Geöffnete Liste

Klicken Sie auf die Flagge oder drücken Sie Enter, Space oder eine Pfeiltaste auf der Land-Taste, um die Liste zu öffnen. Der Wrapper erhält `open`. Wählen Sie ein Land, drücken Sie Escape, klicken Sie außerhalb des Feldes, oder verschieben Sie den Fokus weg, um es zu schließen.

:::example {id="components/country-code/state-open" label="Geöffnete Länderliste"}
:::

### Nicht verfügbar

Mit dem nativen Attribut `disabled` am Eingabefeld erscheinen Rahmen, Flagge und Text gedämpft. Das Skript setzt am umschließenden Element die Klasse `disabled` und deaktiviert die Schaltfläche für die Länderauswahl.

:::example {id="components/country-code/state-disabled" label="Deaktiviertes Feld"}
:::

### Fehler

Die Klasse `error` am umschließenden Element gibt dem Feldrahmen und der Hinweiszeile `sf-country-code-hint` die Fehlerfarbe. Der Hinweis dient dann als Fehlermeldung. Verknüpfen Sie ihn über `aria-describedby` mit dem Eingabefeld und setzen Sie am Feld `aria-invalid="true"`.

:::example {id="components/country-code/state-error" label="Ungültige Nummer"}
:::

### Fokus

Klicken oder Drücken von Tab gibt die gleiche Fokus-Anzeige wie ein Textfeld: ein 2 px Rand innerhalb des Feldes in der Fokusfarbe gezeichnet. Die Land-Taste und Listenelemente haben ihre eigenen Tastatur Fokusgrenzen. Klicken Sie auf das Beispielfeld oder drücken Sie Tab, um es zu fokussieren.

:::example {id="components/country-code/state-focus" label="Feld mit Tastaturfokus"}
:::

## Barrierefreiheit

- Der Land-Button ist ein `role="button"` mit `aria-haspopup="listbox"`, `aria-expanded` und ein zugänglicher Name, der das ausgewählte Land identifiziert, wie z.B.      .Land: Kanada. . . Die Liste ist ein `role="listbox"` und jedes Element ist ein `role="option"` mit `aria-selected`.
- Pfeile, Home und End verschieben den Fokus durch die Liste, die Buchstabenabfrage sucht den Staat nach dem Namen, Enter oder Leerzeichen wählen ihn, Escape schließt die Liste und gibt den Fokus an die Schaltfläche zurück.
- Geben Sie dem Feld ein sichtbares Etikett. Das Skript verbindet das Etikett und den Hinweis an die Eingabe.
- Enthält ein Pflichtfeld nur die Ländervorwahl, gilt es im Browser als leer. Das Skript zeigt die Validierungsmeldung an, bis auf die Vorwahl mindestens eine Ziffer folgt.
- Das Sternchen und der Pfeil sind vor der Hilfstechnologie verborgen.

## JavaScript

Die Auswahl eines Landes ändert den Wert des Feldes und erzeugt daraufhin pop-up-Ereignisse `input` und `change`. Der Formularreset setzt die ursprünglichen Nummer und das Land zurück und schließt die Liste ohne zusätzliche Ereignisse.

:::example {id="components/country-code/form" label="In einem Formular" preview=sandbox log="input change" log_console=true log_open=false}
:::

`SF.CountryCode.setState(target, state)` ändert den Feldzustand. Als `target` übergeben Sie das umschließende Element oder ein beliebiges Element darin. Unterstützte Eigenschaften sind `value`, `disabled` und `open`. Mit `iso2` oder `dialCode` wählen Sie ein Land aus. Änderungen an `value` und an der Länderauswahl lösen `input` und `change` aus.

:::example {id="components/country-code/set-state" label="Land per Code setzen" preview=sandbox log="change" log_open=true}
:::

Die Komponente registriert die `CountryCode` Klasse. `SF.Loader` ist verfügbar, wenn `sf-loader-init` auf `window` feuert. Sobald die Klasse registriert ist, gibt `SF.Loader.ready('CountryCode', callback)` sie an den Callback weiter.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: 'Telefon', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

Parameter: `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `required`, `disabled`, `open`, `locale`, `iso2`, `dialCode`, `multiCountry`, `useMask`, `useCountryMasks`, `maskPattern`, `maskStyle` (`native` oder `brackets`), `showCode`, `maxItems`, `countries` (eigene Liste mit `iso2`, `dialCode`, `maskPattern` und `label`) sowie `flagBase`. Ohne eigene Angaben verwendet die Klasse die Beschriftung `Label` und einen russischen Platzhalter. Geben Sie beide Texte ausdrücklich an.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-country-code` |
| Bestandteile | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| Modifikatoren | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| Größen | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-country-code`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-country-code-background-color` | Feldbelegung im Ruhezustand. | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | Feldgrenze in Ruhe. Hover, Fokus, Fehler und behinderte Staaten nutzen ihre eigenen Grenzen. | `var(--sf-outline)` |
| `--sf-country-code-radius` | Eckenradius des Felds. | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | Telefonnummer Farbe in Ruhe. Der deaktivierte Zustand verwendet seine eigene Farbe. | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | Füllen Sie die offene Länderliste. | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-country-code`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-country-code-field--border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-border-color, var(--sf-outline))` | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-country-code-flag--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-flag`: `transparent` | `background-color` |
| `--sf-country-code-flag--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-country-code-flag--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-height-1/3)` | `height` |
| `--sf-country-code-flag--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `width` |
| `--sf-country-code-flag-icon--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-flag-icon`: `transparent` | `background-color` |
| `--sf-country-code-flag-icon--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-text-size-6)` | `font-size` |
| `--sf-country-code-flag-icon--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-country-code--flag-height)` | `height` |
| `--sf-country-code-flag-icon--opacity` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code:has(input:disabled) .sf-country-code-flag-icon`: `var(--sf-opacity-60)` | `opacity` |
| `--sf-country-code-flag-icon--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `calc(var(--sf-country-code--flag-height) * 1.4)` | `width` |
| `--sf-country-code-hint--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-hint`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-hint--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-hint`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-hint--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-hint--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-hint`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-hint--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-input--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field input`: `transparent` | `background-color` |
| `--sf-country-code-input--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code input`: `var(--sf-country-code-color, var(--sf-on-surface))` | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-input--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-input--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-input--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-input--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 input`: `calc(var(--sf-px) * 0)` | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-space-1/4)` | `padding-inline-start` |
| `--sf-country-code-item--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-item`: `transparent` | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-item`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-item--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-item--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-item--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-item--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-country-code-item--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-height-1)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-top` |
| `--sf-country-code-label--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-label`: `transparent` | `background-color` |
| `--sf-country-code-label--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-country-code-left--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-left`: `transparent` | `background-color` |
| `--sf-country-code-list--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.open .sf-country-code-list`: `var(--sf-country-code-list-background-color, var(--sf-surface-popup))` | `background-color` |
| `--sf-country-code-list--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.open .sf-country-code-list`: `var(--sf-shadow-overlay)` | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-top` |
| `--sf-country-code-placeholder--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-placeholder--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-placeholder--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-placeholder--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-required--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-required`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-required--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-required--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-required--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-required--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-row--block-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-text`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code .sf-country-code-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-height-1/2)` | `line-height` |

## Siehe auch

- [Textfelder](/de/components/forms/inputs/)
- [Flagge](/de/components/content/flag/)
- [Land ruft Code intelligente Komponente](/de/smart/forms/country-code/)
