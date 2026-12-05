---
title: "Dropdown-Liste"
description: "Wählen Sie einen oder mehrere Werte aus einer aufklappbaren Optionsliste."
profile: reference
---

# Dropdown-Liste

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.5]{variant=outline scheme=on-surface size=1/2}

Eine aufklappbare Liste spart Platz und erlaubt die Wahl eines oder mehrerer Werte. Die sichtbare Beschriftung eines Eintrags ist von seinem maschinenlesbaren Wert getrennt. Bei wenigen gleichzeitig sichtbaren Optionen eignen sich [Optionsfelder](/de/components/forms/radio/) oder [Kontrollkästchen](/de/components/forms/checkbox/).

## Beispiel

:::example {id="components/dropdown/overview" label="Stadt auswählen"}
:::

## HTML-Struktur

`sf-dropdown` enthält die Beschriftung `sf-dropdown-label`, das Feld `sf-dropdown-field` und die Liste `sf-list`.

- Das Wurzelelement `sf-dropdown` erhält die Größe `sf-dropdown--size-{Größe}`, die Felddarstellung `sf-dropdown--outlined` oder `sf-dropdown--filled`, die Auswahlansicht `sf-dropdown--text` oder `sf-dropdown--tag` und die Hilfsklassen `flex flex-col`. Legen Sie die Anfangsauswahl in `value` als kommagetrennte maschinenlesbare Werte fest.
- Setzen Sie den Beschriftungstext in `sf-dropdown-text` innerhalb von `sf-dropdown-label`.
- Das Feld `sf-dropdown-field` verwendet die Hilfsklassen `cursor-pointer items-cross-center transition flex relative`. Es enthält drei Elemente. Ein `input` vom Typ `hidden` mit der Klasse `sf-dropdown-hidden-input` und dem Attribut `name` übermittelt die Auswahl mit dem Formular. Hinzu kommen ein sichtbares Textfeld (`input`) mit `placeholder` und die Schaltfläche `sf-icon-button … absolute` mit dem Pfeilsymbol `keyboard_arrow_down`.
- Die Liste `sf-list` enthält `sf-list-container-wrap`, darin `sf-list-container` und darin die Einträge `sf-list-item`. Jeder Eintrag trägt seinen maschinenlesbaren Wert in `data-value` und seine Beschriftung in `sf-list-item-container`.
- Das Skript verknüpft die Schaltfläche mit der Liste, setzt Rollen und Zustände, zeigt die Auswahl im Feld an und löst die zugehörigen Ereignisse aus. Ein zusätzlicher Aufruf ist nicht erforderlich.

## Varianten

### Darstellung des Felds

`sf-dropdown--outlined`, `sf-dropdown--filled` • [Referenz](#css-klassen)

Mit `sf-dropdown--outlined` erhält das Feld einen Rahmen, mit `sf-dropdown--filled` eine getönte Hintergrundfläche. Der Eckenradius des Felds stammt aus `--sf-radius--ui`, der des Listenbereichs aus `--sf-radius--surface`. Ist die gefüllte Variante geöffnet oder fokussiert, erscheint auch sie mit einem Rahmen. Wählen Sie dieselbe Darstellung wie für die übrigen Formularfelder.

:::example {id="components/dropdown/variants" label="Feld mit Rahmen und Feld mit Füllfarbe"}
:::

### Auswahl anzeigen

`sf-dropdown--text`, `sf-dropdown--tag` • [Referenz](#css-klassen)

Mit `sf-dropdown--text` erscheinen die ausgewählten Bezeichnungen als Text, mit `sf-dropdown--tag` als einzelne Tags. Das Attribut `multiple` ermöglicht die Mehrfachauswahl. Bei `sf-dropdown--tag` ist sie standardmäßig aktiv. Das ausgeblendete Feld übermittelt die ausgewählten Werte in diesem Fall als kommagetrennte Zeichenkette.

Um ein Tag zu entfernen, klicken Sie auf sein Schließsymbol oder wählen Sie denselben Eintrag erneut in der Liste aus. Lange Bezeichnungen werden mit Auslassungspunkten gekürzt. Reicht der Platz für die Tags nicht aus, brechen sie in die nächste Zeile um. Die Schaltfläche zum Öffnen bleibt frei.

:::example {id="components/dropdown/tags" label="Beschriftungen in einer Zeile und als Tags"}
:::

### Größe

`sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2` • [Referenz](#css-klassen)

Die drei Größen entsprechen den Formularfeldern: `sf-dropdown--size-1/2`, `sf-dropdown--size-1`, und `sf-dropdown--size-2`. Größe ändert die Höhe, Polsterung, Text, Listenoptionen und schaltet zusammen. Geben Sie Listenelemente die passende `sf-list-item--size-…` Klasse an. Das Release behandelt `1/3` und `3` als `1/2` und `2` und protokolliert eine Konsolenwarnung.

:::example {id="components/dropdown/sizes" label="Größen 1/2, 1 und 2"}
:::

### Breite

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Referenz](#css-klassen)

Wählen Sie die Breite nach dem erwarteten Inhalt. `short` entspricht 20 Zeichen für Datum, Zahl oder Code, `medium` 28 Zeichen für Name oder Telefonnummer und `long` 44 Zeichen für Pfad, E-Mail- oder Postadresse. Setzen Sie die Klasse am Wurzelelement `.sf-dropdown`. Das Feld bleibt auf diese Breite und auf die Breite seines Containers begrenzt. Bei 16 px Textgröße entsprechen die Stufen 160, 224 und 352 px, in kompakter Darstellung und auf dem Smartphone 140, 196 und 308 px. Ohne Breitenklasse füllt das Feld den Container. Die Smart-Komponente `sf-dropdown` setzt mit `width="short | medium | long"` dieselbe Klasse, sodass die Breite bereits beim ersten Anzeigen stimmt.

:::example {id="components/dropdown/width" label="Breite der Auswahlliste"}
:::

### Dichte

In kompakter Dichte (`data-sf-density="compact"` auf dem Bereich oder auf `<html>`) werden Felder und Listenzeilen um eine Stufe niedriger als der Text: Feldstufe 1 – 32 px anstatt 40.

:::example {id="components/dropdown/density" label="Normale und kompakte Abstände"}
:::

### Listeneinträge

Eine Option kann Text (`sf-list-item--text`), ein Symbol (`sf-list-item--icon`), ein Kontrollkästchen (`sf-list-item--checkbox`), einen Avatar (`sf-list-item--avatar`) oder eine Farbswatch (`sf-list-item--color`) enthalten. Verschachtelte Grafiken als Dekoration behandeln. Die gesamte Option erhält Fokus und Auswahl. Der Dropdown liefert die Option Rolle, Tastaturinteraktion und `aria-selected`.

:::example {id="components/dropdown/options" label="Eintragstypen"}
:::

### Flaggen in den Einträgen

Platzieren Sie eine [flag](/de/components/content/flag/) in der Symbolposition von `sf-list-item--icon`. Verwenden Sie `sf-flag sf-flag--rect` mit einem Ländercode in `data-country` und `aria-hidden="true"`. Die ausgewählte Flagge erscheint auch im Feld. Schreiben Sie den Sprachnamen in dieser Sprache und setzen Sie `lang` auf die Option. Flags identifizieren Länder, so geben Sie die regionale Variante im Etikett an, wenn nötig, wie z.B.        .English (UK). .

:::example {id="components/dropdown/language" label="Sprachauswahl"}
:::

Für einen fertigen Site Language Switcher verwenden Sie die [language selector](/de/smart/navigation/language/) Smart-Komponente (`sf-language`). Sie zeigt Sprachen in ihren nativen Namen, Links zum URL für jede Sprache an und schaltet die Seitensprache. Sie verwendet keine Flags.

### Suche

Der randlose `sf-list-search`-Header richtet sein Icon und den Suchtext mit den Symbolen und Etiketten in den Zeilen aus. Unter dem Header läuft ein Full-Breitth-Divider. Der Header bleibt an Ort und Stelle, während die Zeilen scrollen. Filtern nach sichtbarem Label suchen und Maschinenwerte erhalten. Suche nach Listen mit zehn oder mehr Zeilen enthalten. Kurze Listen brauchen ihn nicht. Gleiche Anleitung gilt für `<sf-dropdown>`.

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">search</i>
    <input class="sf-list-search-input" type="text" aria-label="Liste durchsuchen" placeholder="Suche">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="Liste mit Suchfunktion"}
:::

### Gruppen

Starten Sie eine Gruppe mit `sf-list-heading`, die Text in `sf-list-heading-container` enthält. Unter ihr werden Elemente zusammen gelesen, ohne den Gruppennamen für jede Option zu wiederholen.

:::example {id="components/dropdown/groups" label="Einträge nach Gruppen"}
:::

### Eigenes Auslöseelement

Mit einem anderen Steuerelement öffnen Sie die Liste, wie z.B. eine Symboltaste in einer Gruppenvorschrift oder eine Plustaste in einer Symbolleiste. Legen Sie sie in `sf-dropdown-trigger` anstelle von `sf-dropdown-field`. Die Komponente übernimmt die Aktivierung und lässt das Aussehen dem Auslöser zu. `sf-list--free-width` lässt die Liste unabhängig vom Auslöser eine Breite haben.

Im Beispiel ordnet `sf-list-container--grid` die Einträge als Raster mit sechs Einträgen pro Zeile an. Die Spaltenzahl legt `--sf-list-container--columns` fest, die Höhe des scrollbaren Rasters `--sf-dropdown--grid-height`. Jeder Eintrag zeigt ein Bild. Seine Beschriftung bleibt für die Suche und als Hinweis im Attribut `title` erhalten.

:::example {id="components/dropdown/trigger" label="Eigenes Auslöseelement"}
:::

### Position der Liste

Eine offene Liste verwendet die native Popover-Oberschicht, so dass das Schneiden von Containern und Modaldialogen sie nicht behindert. Sie öffnet sich unterhalb des Feldes, dreht sich oben, wenn der Platz begrenzt ist, verschiebt sich nach innen an den Ansichtsfensterkanten und begrenzt seine Höhe auf den verfügbaren Raum. Stellen Sie `portal="false"` ein, um ihn im Seitenfluss zu halten.

:::example {id="components/dropdown/portal" label="Position der Liste"}
:::

## Zustände

### Ausgewählt, deaktiviert oder erforderlich

Der ausgewählte Eintrag erhält `selected` und `aria-selected="true"`. Das Skript setzt sie anhand des Attributs `value` oder der Benutzerauswahl. `disabled` am Wurzelelement oder die Klasse `disabled` deaktiviert die gesamte Liste. Die Klasse `disabled` deaktiviert einen einzelnen Eintrag. `required` kennzeichnet ein Pflichtfeld, `sf-dropdown-required` gestaltet das Sternchen in der Beschriftung. Beim Zurücksetzen des Formulars wird die Auswahl vom Zeitpunkt der Initialisierung wiederhergestellt.

:::example {id="components/dropdown/states" label="Pflichtfeld"}
:::

### Fehler

Wenden Sie `error` auf die Wurzel für das gleiche Fehler-Styling wie ein [Textfeld](/de/components/forms/inputs/). Die Grenze und das Etikett nehmen die Fehlerfarbe. Platzieren Sie ein `sf-dropdown-message` unter dem Feld, eine Textgröße kleiner, ohne Symbol. Linkieren Sie die Nachricht mit `aria-describedby` und setzen Sie `aria-invalid="true"` auf dem Feld. Der Fehler bleibt sichtbar auf Hover, Fokus, und während geöffnet.

:::example {id="components/dropdown/error" label="Fehler bei der Auswahl"}
:::

## Barrierefreiheit

- Die sichtbare Beschriftung `sf-dropdown-label` gibt dem Feld seinen Namen. Das Skript verknüpft sie mit der Schaltfläche und der Liste. `placeholder` fordert lediglich zur Auswahl auf und ersetzt die Beschriftung nicht.
- Der Toggle erhält `aria-haspopup="listbox"`, `aria-expanded` und `aria-controls`. Die Liste erhält `role="listbox"` und `aria-multiselectable`. Die Optionen erhalten `role="option"`, `aria-selected` und `aria-disabled`.
- Tab konzentriert den Toggle. Nach unten, nach oben, nach oben oder nach oben öffnet sich die Liste. Innerhalb der Liste bewegen sich die Pfeiltasten zwischen den Optionen, nach Hause und Ende bewegen sich auf die erste und letzte, und Enter und Raum auswählen. Escape schließt die Liste. Tab schließt sie und fährt durch die Seite fort.
- Symbole, Flags und Checkboxen in den Optionen mit `aria-hidden="true"` ausblenden.

## JavaScript

Das Skript initialisiert alle `.sf-dropdown` automatisch, auch später hinzugefügte. Von der Smart-Komponente `<sf-dropdown>` erzeugte Wurzelelemente überspringt es.

Bei der Auswahl versendet das Root ein blubble `change` Ereignis. Sein `detail` beinhaltet die ausgewählte Option . `value` und `label`, alle ausgewählten `values`, und `item`, `root` und `multiple`. Das Entfernen eines Tags mit seinem Schließen-Button versendet dasselbe Ereignis mit leeren `value` und `label` und `item: null`.

:::example {id="components/dropdown/change" label="Lieferort und Lieferzeit" preview=sandbox log="change" log_open=true}
:::

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-dropdown` |
| Bestandteile | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| Modifikatoren | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| Größen | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-dropdown`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-dropdown--band-edge` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))` | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--band`: `calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))` | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--band`: `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown .sf-list > .sf-list-search`: `calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar`: `max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))` | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-tag-container`: `var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))` | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-dropdown-field--border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-field--line-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-dropdown-input--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-input--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-input--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-size-1)` | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-input--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-height-1)` | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-text-size-4)` | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-label`: `transparent` | `background-color` |
| `--sf-dropdown-label--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-message--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.error .sf-dropdown-message`: `var(--sf-error)` | `color` |
| `--sf-dropdown-message--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-dropdown-message--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-dropdown-placeholder--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-dropdown-placeholder--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-placeholder--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-dropdown-placeholder--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-dropdown-required--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-required`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-required--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-required--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-required--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-required--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-dropdown-tag-container--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container`: `var(--sf-gap--tags)` | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-text`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown .sf-dropdown-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-height-1/2)` | `line-height` |

## Siehe auch

- [Kontextmenü](/de/components/navigation/context-menu/)
- [Smarte Komponente herunterziehen](/de/smart/navigation/dropdown/)
- [Sprachauswahl intelligente Komponente](/de/smart/navigation/language/)
