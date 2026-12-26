---
title: "Kontrollkästchen"
description: "Ermöglicht die Auswahl unabhängiger Optionen und übermittelt die markierten Werte mit dem Formular."
---

# Kontrollkästchen

:badge[sf-checkbox]{value=1.6.2 variant=outline scheme=on-surface size=1/2}

Mit einem Kontrollkästchen wählen Sie eine Option unabhängig von anderen aus oder ab. Zur Auswahl genau einer Option verwenden Sie [Optionsfelder](/de/smart/forms/radio/). Für eine sofort wirksame Einstellung eignet sich ein [Schalter](/de/smart/forms/switch/).

Die Variante mit CSS-Klassen finden Sie unter [Kontrollkästchen](/de/components/forms/checkbox/). `<sf-checkbox>` erzeugt das Markup anhand seiner Attribute.

## Beispiel

:::example {id="smart-components/checkbox/overview" label="Ergebnis" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Ein Kontrollkästchen benötigt eine Beschriftung und in einem Formular einen Feldnamen und einen Wert:

```html
<sf-checkbox name="terms" value="accepted" label="Ich akzeptiere die Bedingungen"></sf-checkbox>
```

`label` ist die sichtbare Beschriftung. Fehlt sie, etwa bei einem Kontrollkästchen zur Zeilenauswahl in einer Tabelle, geben Sie den Namen über `aria-label` an. Die gleichnamigen Slots für `label` und `description` nehmen auch Markup auf.

## Varianten

### Größe

`size` • Standardwert `1` • [Referenz](#attribute)

`size` wählt die Größenstufe `1/2`, `1` oder `2`.

:::example {id="smart-components/checkbox/sizes" label="Größen des Kontrollkästchens"}
:::

### Aufbau

`description`, `help` • [Referenz](#attribute)

`description` ergänzt einen Hinweis unter der Beschriftung. Beschriftung und Hinweis stehen mit dem Kontrollkästchen im selben `<label>`. Ein Klick auf den Text ändert deshalb ebenfalls die Auswahl. `help` ergänzt ein Fragezeichen mit einer Erklärung. Sie erscheint erst beim Aktivieren. Der zugängliche Name enthält die Beschriftung, etwa „Weitere Informationen: …“.

:::example {id="smart-components/checkbox/composition" label="Beschriftung, Erklärung und Fragezeichen"}
:::

### Position des Indikators

`position` • Standardwert `start` • [Referenz](#attribute)

`position="end"` setzt das Kontrollkästchen rechts beziehungsweise am logischen Zeilenende hinter den Text. Standardmäßig (`start`) steht es am Zeilenanfang.

:::example {id="smart-components/checkbox/position" label="Position des Indikators"}
:::

## Zustände

### Ausgewählt

`checked`, `indeterminate` • [Referenz](#attribute)

`checked` markiert das Kontrollkästchen. Die Attribute `checked` und `indeterminate` folgen seinem Zustand.

:::example {id="smart-components/checkbox/state-checked" label="Ohne und mit Auswahl"}
:::

### Teilweise ausgewählt

`controls`, `indeterminate` • [Referenz](#attribute)

Das übergeordnete Kontrollkästchen listet in `controls` die IDs seiner Kontrollkästchen mit Leerzeichen getrennt auf. Seinen Zustand berechnet es selbst: markiert, wenn alle ausgewählt sind, teilweise markiert, wenn einige ausgewählt sind, und leer, wenn keine ausgewählt sind. Beim Aktivieren wählt es alle aus oder hebt eine vollständige Auswahl auf. Jedes geänderte Kontrollkästchen löst `change` aus. Zusätzlicher Seitencode ist nicht nötig.

`indeterminate` stellt bei einem Kontrollkästchen ohne `controls` nur den gemischten Zustand dar. Der Wert bleibt unverändert. Ein Klick beendet den gemischten Zustand.

:::example {id="smart-components/checkbox/select-all" label="Teilweise ausgewählt"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` deaktiviert das Kontrollkästchen unabhängig davon, ob es markiert ist.

:::example {id="smart-components/checkbox/state-disabled" label="Deaktivierte Kontrollkästchen"}
:::

### Fehler

`invalid` • [Referenz](#attribute)

`invalid` zeigt einen Fehlerzustand an und setzt `aria-invalid` am internen Kontrollkästchen. Platzieren Sie die Fehlermeldung neben der Gruppe und verknüpfen Sie sie über `aria-describedby`.

:::example {id="smart-components/checkbox/state-error" label="Kontrollkästchen mit Fehler"}
:::

## Verhalten

### Gruppe von Optionen

Fassen Sie zusammengehörige Kontrollkästchen in einem `<fieldset>` zusammen: Die gemeinsame Frage steht in `<legend>`, und jedes Kontrollkästchen behält seine eigene Beschriftung. Ein gleicher `name` der Kontrollkästchen einer Gruppe (`notifications[]` im Beispiel) sammelt die markierten Werte beim Absenden des Formulars in einer Liste. Markieren Sie Optionen und klicken Sie auf „Speichern“: Das Protokoll zeigt die Liste, die mit dem Formular gesendet wird.

:::example {id="smart-components/checkbox/group" label="Gruppe im Formular" preview=sandbox log_console=true log_open=false}
:::

### Wert im Formular

`<sf-checkbox>` enthält ein natives `<input type="checkbox">` mit `name` und `value`. Ein ausgewähltes Feld gelangt dadurch ohne zusätzlichen Code in `FormData` und in die Formularanfrage. Ohne `value` sendet ein ausgewähltes Feld wie das native Kontrollkästchen `on`. Das Zurücksetzen des Formulars stellt den Zustand aus `checked` im Markup wieder her.

### Zustand per Code und Ereignis

Beim Ändern der Auswahl löst das interne Eingabefeld ein natives `change` aus. Es steigt durch `<sf-checkbox>` auf und enthält kein `detail`. Lesen Sie den Zustand aus `event.target.checked` oder über `isChecked()`.

`setChecked()`, `setIndeterminate()` und `setDisabled()` ändern den Zustand per Code, ohne `change` auszulösen. Ein mit `SF.createAsync` erzeugtes Element ist nach dem Einfügen und `whenRendered()` für diese Aufrufe bereit.

```js
const terms = await SF.createAsync('checkbox', {
  name: 'terms',
  value: 'accepted',
  label: 'Ich akzeptiere die Bedingungen',
  onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
});
form.append(terms);
await terms.whenRendered();
terms.setChecked(false);
```

Im Beispiel erzeugt das Skript das Kontrollkästchen. Bei einer Auswahl aktiviert `change` die Schaltfläche „Weiter“. Hebt der Code die Auswahl auf, wird kein Ereignis ausgelöst. Deshalb deaktiviert die Seite die Schaltfläche selbst.

:::example {id="smart-components/checkbox/from-code" label="Kontrollkästchen aus einem Skript" preview=sandbox log="change" log_open=false}
:::

## Barrierefreiheit

- Jedes Kontrollkästchen benötigt einen zugänglichen Namen. Verwenden Sie `label` als sichtbaren Text oder `aria-label`, wenn es keine sichtbare Beschriftung gibt, etwa bei einer Zeilenauswahl. Der Name wird an das interne Eingabefeld weitergegeben.
- Jedes Kontrollkästchen ist ein eigener `Tab`-Stopp. Die Leertaste wählt es aus oder ab. Der Fokus ist am Kästchen sichtbar.
- `<legend>` enthält die gemeinsame Frage. Ein Screenreader liest sie vor der ersten Option vor.
- Ein Screenreader kündigt den gemischten Zustand als „teilweise markiert“ an.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | Größenstufe. Höhere Zahlen ergeben ein größeres Kontrollkästchen. |
| `label` | Zeichenfolge | leer | — | — |
| `description` | Zeichenfolge | leer | — | — |
| `help` | Zeichenfolge | leer | — | Erklärung über „?“ (`sf-help-mark`). Das Symbol steht mit `--sf-space-1/4` Abstand nach dem letzten Wort der Beschriftung, bei einem Umbruch in ihrer letzten Zeile, auch mit `position="end"`. Ein Klick öffnet die Erklärung und ändert das Kästchen nicht. Über den Slot `help` geben Sie ein eigenes `sf-help-mark` an. |
| `position` | Zeichenfolge | `start` | `start`, `end` | Logische Position des Indikators zum Text. |
| `controls` | Zeichenfolge | leer | — | IDs der zugeordneten Kontrollkästchen (C165 (2)), mit Leerzeichen getrennt wie in `aria-controls`. Das übergeordnete Kästchen berechnet seinen Zustand aus der Auswahl der Kinder und beobachtet Änderungen: alle, einige oder keine ausgewählt. Beim Aktivieren setzt es alle änderbaren Felder oder hebt ihre Auswahl auf, wenn sie bereits ausgewählt waren. Jedes geänderte Feld löst `change` aus. Deaktivierte Kästchen gehen in den angezeigten Zustand ein, bleiben aber unverändert. Das interne `input` erhält `aria-controls`. Ohne Wert ist es ein gewöhnliches Kontrollkästchen. |
| `disabled` | Ja/Nein | nein | — | — |
| `name` | Zeichenfolge | leer | — | — |
| `value` | Zeichenfolge | `on` | — | Wert des ausgewählten Felds. Ohne Angabe wird wie beim nativen Kontrollkästchen `on` gesendet. |
| `invalid` | Ja/Nein | nein | — | Zeigt den Fehlerzustand und setzt `aria-invalid` am nativen Eingabefeld. |
| `error-message` | Zeichenfolge | leer | — | Zeigt im Fehlerzustand unter dem Element eine Erklärung in der Fehlerfarbe wie bei `sf-input` und `sf-input-choice`. Sie beschreibt das native Steuerelement und erscheint nur mit `invalid`. |
| `checked` | Ja/Nein | nein | — | — |
| `indeterminate` | Ja/Nein | nein | — | Gemischter sichtbarer Zustand eines Kontrollkästchens für zusammengehörige Optionen. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name für ein Kästchen ohne sichtbare Beschriftung. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `getInputElement()` | Objekt oder leer | Liefert das interne Kontrollkästchen oder `null`, solange es noch nicht gerendert ist. |
| `isChecked()` | Ja/Nein | Gibt an, ob das Kontrollkästchen ausgewählt ist. |
| `setChecked(nextValue?: boolean\|string)` | Objekt | Markiert das Kästchen oder hebt seine Auswahl auf. Liefert das Tag. |
| `setIndeterminate(nextValue?: boolean\|string)` | Objekt | Setzt oder entfernt den Zustand „teilweise markiert“. Liefert das Tag. |
| `setDisabled(nextValue?: boolean\|string)` | Objekt | Deaktiviert oder reaktiviert das Kontrollkästchen. Liefert das Tag. |
| `setBooleanStateAttribute(name: string, value: boolean)` | leer | Fügt dem Tag bei wahrem `value` das benannte Attribut ohne Wert hinzu und entfernt es andernfalls. |
| `setState(nextState?: object)` | Objekt | Setzt `checked`, `indeterminate` und `disabled` gemeinsam. Andere Schlüssel werden Attribute des Tags. Liefert das Tag. |
| `onChange(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `change` am Tag. Liefert das Tag. |
| `onFocus(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `focusin` am Tag. Liefert das Tag. |
| `onBlur(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `focusout` am Tag. Liefert das Tag. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `null` | Das Kontrollkästchen wurde ausgewählt oder abgewählt. Das Ereignis enthält kein `detail`. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-checkbox>`, Vertrag `smart.checkbox`, Version `1.6.2` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Kontrollkästchen gelesen. Es benötigt eine Beschriftung oder `aria-label`. Tastatur: `Tab` und Leertaste. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/checkbox` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-checkbox` |

## Siehe auch

- [Optionsfelder](/de/smart/forms/radio/) – Eine von mehreren Optionen auswählen.
- [Schalter](/de/smart/forms/switch/) – Eine Einstellung sofort anwenden.
- [Kontrollkästchen mit CSS-Klassen](/de/components/forms/checkbox/) – Dasselbe Kontrollkästchen in statischem Markup.
- Rezepte: [„Dialog mit Formular“](/de/recipes/edit/dialog-form/), [„Bestellung aufgeben“](/de/recipes/edit/checkout/), [„Filter in einer Seitenleiste“](/de/recipes/find/filter-drawer/).
