---
title: "Optionsfelder"
description: "Ermöglicht die Auswahl genau einer sichtbaren Option und übermittelt deren Wert mit dem Formular."
---

# Optionsfelder

:badge[sf-radio]{variant=outline scheme=on-surface size=1/2} :badge[1.4.6]{variant=outline scheme=on-surface size=1/2}

Optionsfelder lassen genau eine Auswahl aus einer Gruppe zu, deren Optionen gleichzeitig sichtbar sind und einander ausschließen. Für unabhängige Optionen verwenden Sie [Kontrollkästchen](/de/smart/forms/checkbox/), für eine lange Liste eine [Dropdown-Liste](/de/smart/navigation/dropdown/).

Die Variante mit CSS-Klassen finden Sie unter [Optionsfelder](/de/components/forms/radio/). `<sf-radio>` erzeugt das Markup eines Optionsfelds aus seinen Attributen.

## Beispiel

:::example {id="smart-components/radio/overview" label="Ergebnis" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Ein Optionsfeld benötigt den gemeinsamen Gruppennamen, einen eigenen Wert und eine Beschriftung:

```html
<sf-radio name="publish" value="now" label="Jetzt"></sf-radio>
```

`label` ist die sichtbare Beschriftung. Ein Klick darauf wählt die Option ebenfalls aus. Anstelle von Zeichenfolgen in `label` und `description` können Sie Markup in den gleichnamigen Slots übergeben.

## Varianten

### Größe

`size` • Standardwert `1` • [Referenz](#attribute)

`size` wählt eine Größenstufe: `1/2`, `1` oder `2`.

:::example {id="smart-components/radio/sizes" label="Optionsfeldgrößen"}
:::

### Aufbau

`description`, `help` • [Referenz](#attribute)

`description` ergänzt einen Hinweis unter der Beschriftung. `help` setzt ein Fragezeichen hinter die Beschriftung. Die zusätzliche Erklärung erscheint erst beim Aktivieren. Der zugängliche Name enthält die Beschriftung, etwa „Weitere Informationen: …“.

:::example {id="smart-components/radio/composition" label="Beschriftung, Erklärung und Fragezeichen"}
:::

## Zustände

### Ausgewählt

`checked`, `name` • [Referenz](#attribute)

`checked` markiert eine Option. Sobald Sie ein Optionsfeld auswählen, wird die bisherige Auswahl unter demselben `name` aufgehoben. Das Attribut `checked` folgt der aktuellen Auswahl bei allen Optionsfeldern der Gruppe.

:::example {id="smart-components/radio/state-checked" label="Ohne und mit Auswahl"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` deaktiviert die Option.

:::example {id="smart-components/radio/state-disabled" label="Deaktivierte Optionsfelder"}
:::

### Fehler

`invalid` • [Referenz](#attribute)

`invalid` zeigt den Fehlerzustand farblich an und setzt `aria-invalid` am internen Optionsfeld. Platzieren Sie die Fehlermeldung an der Gruppe.

:::example {id="smart-components/radio/state-error" label="Gruppe mit Fehler"}
:::

## Verhalten

### Gruppe und Wert

Optionsfelder mit demselben `name` innerhalb eines Formulars gehören zur selben Gruppe. Die Auswahl eines Felds hebt die übrige Auswahl auf. `value` enthält den maschinenlesbaren Wert. Beim Senden des Formulars wird der Wert des ausgewählten Felds übermittelt. Ohne `value` lautet er wie beim nativen Optionsfeld `on`. Verwenden Sie denselben Namen für alle Optionen einer Frage und unterschiedliche Namen für verschiedene Fragen.

Setzen Sie die Gruppe in ein `<fieldset>` und schreiben Sie die gemeinsame Frage in `<legend>`. So müssen Sie sie nicht in jeder Beschriftung wiederholen. Gibt es eine sinnvolle Standardantwort, wählen Sie eine Option vorab mit `checked` aus.

### Wert im Formular

`<sf-radio>` enthält ein natives `<input type="radio">`. Der Wert der ausgewählten Option ist deshalb in `FormData` und beim Senden des Formulars verfügbar. Das Zurücksetzen des Formulars stellt die ursprüngliche Auswahl aus dem Markup wieder her.

### Auswahl per Code und Ereignis

Benutzerauswahl löst das native `change`-Ereignis des internen Eingabefelds aus. Es steigt durch `<sf-radio>` auf und enthält kein `detail`. Registrieren Sie den Listener am `<fieldset>` oder am Formular und lesen Sie `event.target.value`.

Mit `setChecked(true)` wählen Sie die Option per Code aus. `setDisabled()` deaktiviert sie. Beide Aufrufe lösen kein `change` aus.

```js
const publish = document.querySelector('fieldset');
publish.addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});
document.querySelector('sf-radio[value="draft"]').setChecked(true);
```

Im Beispiel blendet „Geplant“ ein Datumsfeld ein. Die Schaltfläche unter der Gruppe wählt „Entwurf speichern“ per Code. Da kein `change` ausgelöst wird, blendet die Seite das Feld selbst aus.

:::example {id="smart-components/radio/schedule" label="Ein Feld abhängig von der Auswahl" preview=sandbox log="change" log_open=false}
:::

## Barrierefreiheit

- Jedes Optionsfeld benötigt eine sichtbare Beschriftung in `label`. Die Komponente hat kein eigenes Attribut `aria-label`.
- Die Gruppe benötigt einen gemeinsamen Namen in `<legend>` innerhalb von `<fieldset>`.
- Die Gruppe bildet einen einzigen `Tab`-Stopp. Der Fokus gelangt zur ausgewählten Option, andernfalls zur ersten. Pfeiltasten wechseln und wählen die Optionen unmittelbar aus. Die Leertaste wählt die fokussierte Option.
- Der Fehlerzustand wird nur farblich dargestellt. Verknüpfen Sie die Fehlermeldung mit der Gruppe über `aria-describedby`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | Größenstufe des Optionsfelds. Eine höhere Zahl ergibt ein größeres Feld. |
| `label` | Zeichenfolge | leer | — | — |
| `description` | Zeichenfolge | leer | — | — |
| `help` | Zeichenfolge | leer | — | Ergänzende Erklärung hinter „?“ als `sf-help-mark`. Das Symbol steht mit `--sf-space-1/4` Abstand nach dem letzten Wort der Beschriftung, bei einem Umbruch in deren letzter Zeile. Ein Klick öffnet die Erklärung und lässt die Auswahl unverändert. Der Slot `help` kann ein eigenes `sf-help-mark` aufnehmen. |
| `position` | Zeichenfolge | `start` | `start`, `end` | Logische Position des Indikators wie bei `sf-checkbox` (C251). `end` setzt ihn ans Zeilenende hinter die Textspalte. In RTL-Dokumenten folgt er der Schreibrichtung. |
| `disabled` | Ja/Nein | nein | — | — |
| `name` | Zeichenfolge | leer | — | — |
| `value` | Zeichenfolge | `on` | — | Wert, den ein ausgewähltes Optionsfeld übermittelt. Ohne Angabe gilt wie beim nativen Feld `on`. |
| `invalid` | Ja/Nein | nein | — | Sichtbarer Fehlerzustand und `aria-invalid` am nativen Eingabefeld. |
| `checked` | Ja/Nein | nein | — | — |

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
| `getInputElement()` | Objekt oder leer | Liefert das interne Optionsfeld oder `null`, solange es noch nicht gerendert ist. |
| `setChecked(nextValue?: boolean)` | Objekt | Setzt die Eigenschaft und den Auswahlzustand des internen Eingabefelds. Löst kein `change` aus. |
| `setDisabled(nextValue?: boolean)` | Objekt | Setzt oder entfernt `disabled` am Tag und am internen Eingabefeld. |
| `setState(nextState: object)` | Objekt | Legt `checked` und `disabled` fest. Eine Auswahl hebt die Auswahl der übrigen Optionsfelder in der Gruppe auf. |
| `onChange(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `change` am Optionsfeld. |
| `onFocus(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `focusin` am Tag. |
| `onBlur(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `focusout` am Tag. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `null` | Die Auswahl hat sich geändert. Registrieren Sie Listener für dieses Ereignis. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-radio>`, Vertrag `smart.radio`, Version `1.4.6` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Optionsfeld gelesen. Es benötigt eine Beschriftung oder einen zugänglichen Namen. Tastatur: `Tab`, Pfeiltasten und Leertaste. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/radio` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-radio` |

## Siehe auch

- [Kontrollkästchen](/de/smart/forms/checkbox/) – Unabhängige Optionen.
- [Dropdown-Liste](/de/smart/navigation/dropdown/) – Einzelne Option aus einer langen Liste.
- [Optionsfelder mit CSS-Klassen](/de/components/forms/radio/) – Dasselbe Optionsfeld in statischem Markup.
- Rezepte: [„Filter in einer Seitenleiste“](/de/recipes/find/filter-drawer/), [„Einstellungsformular“](/de/recipes/edit/settings-form/).
