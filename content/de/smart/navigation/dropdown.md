---
title: "Auswahlliste"
description: "Einen oder mehrere Werte aus einer durchsuchbaren Liste mit Gruppen oder einem Optionsraster auswählen."
---

# Auswahlliste

:badge[sf-dropdown]{value=1.25.3 variant=outline scheme=on-surface size=1/2}

Mit einer durchsuchbaren Auswahlliste wählen Sie einen oder mehrere Werte aus. Sie eignet sich für mehr Optionen, als sich übersichtlich mit [Optionsfeldern](/de/smart/forms/radio/) oder [Kontrollkästchen](/de/smart/forms/checkbox/) darstellen lassen, und für ausgewählte Werte, die als Tags erscheinen sollen.

Statisches Markup ohne JavaScript finden Sie unter [Klassenbasierte Auswahllisten](/de/components/navigation/dropdown/).

## Beispiel

:::example {id="smart-components/dropdown/overview" label="Auswahl" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Markup

Geben Sie dem Feld einen Namen, eine Beschriftung und untergeordnete [Listeneinträge](/de/smart/content/list-item/) als Optionen.

```html
<sf-dropdown name="status" label="Status" placeholder="Status auswählen">
  <sf-list-item value="open" text="Offen"></sf-list-item>
  <sf-list-item value="done" text="Erledigt"></sf-list-item>
</sf-dropdown>
```

Beim Absenden des Formulars identifiziert `name` das Feld. Für Benutzer ist `label` sichtbar. Mit `placeholder` geben Sie einen Auswahlhinweis, der die Beschriftung ergänzt. `search-placeholder` benennt den Platzhalter für das Suchfeld der geöffneten Liste. Standard auf Deutsch ist „Suchen“.

Ein `aria-label` auf `<sf-dropdown>` überschreibt die sichtbare Beschriftung als zugänglichen Namen. Setzen Sie es nur, wenn ein Adapter einen gesonderten Namen benötigt. Seine Bedeutung muss der lokalisierten Beschriftung entsprechen. Soll eine kompakte Werkzeugleiste die Beschriftung visuell ausblenden, regeln Sie dies im Layout der Leiste.

Alternativ zu untergeordneten `sf-list-item`-Elementen übergeben Sie ein Array über die Eigenschaft `options`.

`help` ergänzt nach der Beschriftung ein Fragezeichen, ohne die Zeile zu erhöhen. Der zugängliche Name enthält das Thema, etwa „Mehr zu: Liefergebiet“. Mit `hint` erscheint ein Hinweis unter dem Feld.

## Varianten

### Darstellung des Felds

`appearance` • Standardwert `bordered` • [Attributreferenz](#attribute)

Mit `appearance` wählen Sie zwischen `bordered` (Standard für Felder), `filled` und `band`. Letzteres erzeugt einen durchgehenden grauen Streifen ohne Rahmen.

:::example {id="smart-components/dropdown/appearance" label="Umrandete und gefüllte Felder"}
:::

### Auswahl anzeigen

`multiple`, `mode` • [Attributreferenz](#attribute)

Aktivieren Sie `multiple` für mehrere Werte. `mode="tag"` stellt ausgewählte Optionen als Tags dar. `select` (Standard) zeigt ihre Namen in einer Zeile.

Bei Mehrfachauswahl hat jede Option ein Kontrollkästchen. Dadurch ist die Auswahl unabhängig von der Farbe erkennbar. Bei Einträgen mit Symbol, Farbmuster oder Avatar wird stattdessen dieses Merkmal angezeigt.

:::example {id="smart-components/dropdown/mode" label="Auswahl anzeigen"}
:::

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Passen Sie das Feld mit `size="1/2"`, `1` (Standard) oder `2` an die übrigen Formularfelder an.

:::example {id="smart-components/dropdown/sizes" label="Größen 1/2, 1 und 2"}
:::

### Dichte

`data-sf-density` • [Dichte](/de/guide/size-and-type/density/)

Bei kompakter Dichte – `data-sf-density="compact"` an der Wurzel des Bildschirms oder des
Bereichs – sinken das Feld und die Listeneinträge zusammen mit Schaltflächen und Feldern um eine Stufe. Ein eigenes
Dichteattribut gibt es nicht; ein ausdrückliches `size` hat Vorrang vor der Dichte. Auf dem Telefon sind beide
Muster gleich: Dort wirkt die Dichte nicht.

:::example {id="smart-components/dropdown/density" label="Normal und kompakt" preview=inline}
:::

### Optionen im Raster

`layout`, `columns` • [Attributreferenz](#attribute)

Bei `layout="grid"` stehen mehrere Optionen nebeneinander. `columns` legt die Spaltenzahl fest. Übersteigt das Raster die Höhe aus `--sf-dropdown--grid-height`, lässt es sich intern scrollen. Jede Zelle entspricht einem Feld derselben Größenstufe. Ein Raster mit eigenem Auslöser ist so breit wie seine Spalten. In jeder Zelle ist das Bild sichtbar. Der Name bleibt durchsuchbar und erscheint beim Überfahren. Das eignet sich etwa für eine umfangreiche Symbolauswahl.

:::example {id="smart-components/dropdown/grid" label="Optionen im Raster"}
:::

### Gruppen

`options` • [Attributreferenz](#attribute)

Gruppieren Sie Einträge über `group` in `options` oder über das gleichnamige Attribut an `sf-list-item`. Aufeinanderfolgende Einträge derselben Gruppe erhalten eine gemeinsame Überschrift. Dadurch lässt sich eine lange Liste in Abschnitte gliedern.

:::example {id="components/dropdown/groups" label="Gruppierte Einträge"}
:::

### Eigener Auslöser

Der Standardauslöser sieht wie ein Feld mit Rahmen, ausgewähltem Text und Pfeil aus. Setzen Sie für einen anderen Auslöser, etwa ein Plus neben einer Gruppenüberschrift oder eine Symbolschaltfläche, das Element in `slot="trigger"`. Die Auswahlliste verarbeitet die Aktivierung. Das eingesetzte Element behält seine Darstellung und die Liste verwendet ihre eigene Breite.

:::example {id="components/dropdown/trigger" label="Liste mit Symbolschaltfläche als Auslöser"}
:::

## Zustände

### Ausgewählt

`value` • [Attributreferenz](#attribute)

Mit `value` setzen Sie den maschinenlesbaren Auswahlwert. Im Feld erscheint die zugehörige Beschriftung.

:::example {id="smart-components/dropdown/state-selected" label="Feld mit gewähltem Wert"}
:::

### Deaktiviert

`disabled` • [Attributreferenz](#attribute)

Mit `disabled` lässt sich die Liste nicht öffnen.

:::example {id="smart-components/dropdown/state-disabled" label="Deaktiviertes Feld"}
:::

### Pflichtfeld

`required` • [Attributreferenz](#attribute)

Mit `required` muss im Formular eine Option ausgewählt werden.

:::example {id="smart-components/dropdown/state-required" label="Pflichtfeld im Formular"}
:::

### Hilfe neben der Beschriftung

`help` • [Attributreferenz](#attribute)

Hinter dem Fragezeichen neben der Beschriftung können Sie eine ergänzende Erklärung anbieten. Beim Aktivieren erscheint der Hilfetext.

:::example {id="smart-components/dropdown/help" label="Fragezeichen neben der Beschriftung"}
:::

### Fehler

`invalid`, `error-message` • [Attributreferenz](#attribute)

Für Fehler gilt dieselbe Darstellung wie beim [Eingabefeld](/de/smart/forms/inputs/#fehler). Der Rahmen erhält die Fehlerfarbe, bei gefüllten Feldern der Hintergrund. Unter dem Feld erscheint eine Meldung ohne Fehlersymbol. Setzen Sie `invalid` und `error-message` oder rufen Sie `setError({message})` auf. Eine leere Meldung hebt den Fehler auf. Aktivieren Sie im Beispiel „Speichern“ ohne Auswahl und wählen Sie anschließend einen Status.

:::example {id="smart-components/dropdown/state-error" label="Fehlerzustand" preview=sandbox log_console=true log_open=false}
:::

## Verhalten

### Wert und Ereignis

Die Eigenschaft `value` liefert eine Zeichenfolge: bei Einfachauswahl den maschinenlesbaren Wert, bei `multiple` eine kommagetrennte Liste und ohne Auswahl eine leere Zeichenfolge. Weisen Sie eine Zeichenfolge oder ein Array von Zeichenfolgen zu, um die passenden Optionen auszuwählen. Das Feld besitzt keine Löschschaltfläche. `value = ''` leert es programmatisch ohne `change`. Ein neues `options`-Array zeichnet die Liste neu und erhält die weiterhin vorhandene Auswahl.

Beim Auswählen eines Eintrags oder Entfernen eines Tags wird ein aufsteigendes `change`-Ereignis ausgelöst. `event.detail` enthält die folgenden Felder.

| Feld | Inhalt |
|:---|:---|
| `value` | Wert des aktivierten Eintrags, nach Entfernen eines Tags eine leere Zeichenfolge |
| `label` | Beschriftung des aktivierten Eintrags, nach Entfernen eines Tags eine leere Zeichenfolge |
| `values` | Alle nach der Änderung ausgewählten Werte |
| `item` | Daten des aktivierten Eintrags, nach Entfernen eines Tags `null` |
| `root` | Das Element `<sf-dropdown>` |
| `multiple` | `true` bei aktivierter Mehrfachauswahl |

`root` ist ein aktives DOM-Element. Deshalb scheitert `JSON.stringify(event.detail)` an einem zyklischen Verweis. Entnehmen Sie zum Speichern oder Senden die Datenfelder wie `value`, `label` und `values`.

```js
field.addEventListener('change', (event) => {
  const {value, label, values, multiple} = event.detail;
  save(multiple ? values : value);
});
```

Die gesamte Auswahl nach einer Änderung erhalten Sie über `event.detail.values` oder `event.target.value`. Bei Einfachauswahl löst eine erneute Aktivierung des aktuellen Eintrags kein `change` aus. Bei Mehrfachauswahl wird der Eintrag abgewählt und `change` ausgelöst.

Nur die Komponente selbst löst `change` am Host aus. Das native `change` ihres internen Suchfelds unterbindet sie. Ein Listener an einem Vorfahren, etwa einem Formular, empfängt auch Ereignisse anderer Felder. Prüfen Sie deshalb `event.target`.

Die Eigenschaft `selectedOptions` liefert die ausgewählten Einträge im Format von `event.detail.item`. `triggerText` liefert die angezeigten Beschriftungen durch Kommas getrennt. Bei `mode="tag"` ist der Text leer, weil die Tags die Auswahl anzeigen.

```js
const view = document.querySelector('sf-dropdown[name="view"]');
view.addEventListener('change', (event) => {
  applyView(event.detail.values);
});
view.value = 'archived';
```

### Auswahlliste in einem Panel oder Dialog

Eine offene Liste verarbeitet Escape selbst. Das gemeinsame Merkmal `data-sf-popover-open` am Wurzelelement signalisiert Seitenleiste, Modal oder Datensatzpanel, den Tastendruck der Liste zu überlassen. Das erste Escape schließt nur die Liste, das zweite das umgebende Panel oder den Dialog.

## Verwendung

### Sprache in den Profileinstellungen

Verwenden Sie in den Einstellungen ein Formularfeld zur Sprachwahl. Eine durchsuchbare Liste kann beliebig viele Sprachen aufnehmen. Schreiben Sie die Sprachnamen in der jeweiligen Sprache, damit Besucher sie unabhängig von der aktuellen Oberfläche erkennen. Rufen Sie bei `change` die Methode `SF.language.use(value)` auf und speichern Sie die Auswahl in der Anwendung. SIMAI Framework merkt sie sich nicht automatisch.

Dasselbe Feld erhalten Sie ohne eigenen Code über die [Sprachauswahl](/de/smart/navigation/language/) mit `mode="field"`. Diese ruft `SF.language.use()` selbst auf und kann die Auswahl mit `remember="site"` speichern.

:::example {id="smart-components/dropdown/language" label="Sprache"}
:::

## Barrierefreiheit

- Geben Sie jeder Auswahlliste mit einem sichtbaren `label` oder mit `aria-label` einen zugänglichen Namen. Ein Platzhalter allein reicht dafür nicht aus.
- Der Auslöser bildet einen Tabstopp. Pfeiltasten öffnen die Liste und wechseln zwischen Einträgen. Pos1 und Ende springen zum ersten und letzten Eintrag. Eingabe oder Leertaste wählt ihn aus. Escape schließt die Liste und gibt den Fokus an den Auslöser zurück. Eine umgebende Seitenleiste oder ein Dialog bleibt offen.
- Beim Bearbeiten von Suchtext behalten Pos1 und Ende ihre gewohnte Funktion.
- Verwenden Sie in `slot="trigger"` eine benannte Schaltfläche. Geben Sie einer reinen Symbolschaltfläche ein `aria-label`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `appearance` | Zeichenfolge | `bordered` | `filled`, `bordered`, `band` | `bordered` zeigt den üblichen Feldrahmen (FM-9), `filled` einen gefüllten Hintergrund. `band` erzeugt einen grauen Streifen ohne Rahmen oder Rundung mit feiner Unterkante auf Höhe des Suchkopfs eines Panels (48 px, auf Smartphones 44 px). Text und Pfeil sind an den Zeilen der Liste ausgerichtet. Beim Überfahren wird der Hintergrund dunkler, auch im geöffneten Zustand und nach der Auswahl bleibt er grau. `--sf-dropdown-background-color` färbt den Streifen. Mit `--sf-dropdown-band-edge` reicht er über den normalen Innenabstand. Der alte Alias `outlined` für `bordered` wird bis zum 1. Januar 2027 unterstützt und in `SF.deprecations` sowie einmal pro Seite in der Konsole gemeldet. |
| `columns` | Zahl | `6` | — | Anzahl der Optionen je Rasterzeile. Im Listenlayout ohne Wirkung. |
| `disabled` | boolesch | false | — | — |
| `error-message` | Zeichenfolge | leer | — | Fehlermeldung unter einem ungültigen Feld. Sie erscheint als Feldmeldung in Fehlerfarbe und ist über `aria-describedby` und `aria-errormessage` dem Auslöser zugeordnet. |
| `invalid` | boolesch | false | — | Markiert eine ungültige Auswahl mit Fehlerrahmen bzw. Fehlerhintergrund, `aria-invalid` am Auslöser und Meldung unter dem Feld. Kein Fehlersymbol. |
| `label` | Zeichenfolge | leer | — | — |
| `hint` | Zeichenfolge | leer | — | Hilfszeile unter dem Feld wie bei `sf-input`. Sie ist eine Größenstufe kleiner als der Wert, verwendet die Hinweisfarbe und ist mit `aria-describedby` verknüpft. Bei Fehlern ersetzt die Fehlermeldung den Hinweis. |
| `help` | Zeichenfolge | leer | — | Erklärung hinter einem Fragezeichen (`sf-help-mark`) neben der Beschriftung. Beide liegen eine Größenstufe unter dem Wert, die Zeilenhöhe bleibt erhalten. Der zugängliche Name enthält die Beschriftung. Ohne Text erscheint kein Fragezeichen. |
| `layout` | Zeichenfolge | `list` | `list`, `grid` | `list` zeigt eine Option je Zeile, `grid` mehrere nebeneinander. Im Raster sind die Bilder sichtbar. Die Namen bleiben durchsuchbar und erscheinen beim Überfahren. Geeignet für große Symbolsammlungen. |
| `list-width` | Zeichenfolge | `field` | `field`, `list`, `trigger` | `field`: mindestens Feldbreite und je nach längster Option höchstens die Listenbreite. `list`: Listenbreite aus `--sf-popup-list-max-width`, mindestens Feldbreite und höchstens Bildschirmbreite, etwa bei schmalem Auslöser. `trigger` (FF-10): exakt so breit wie der eigene oder übergebene Auslöser, mit bündigen Rändern, etwa im Bedingungsstreifen eines Filters. |
| `mode` | Zeichenfolge | `select` | `tag`, `select` | — |
| `multiple` | boolesch | false | — | Mehrere Werte zulassen und ihre Auswahlreihenfolge beim Serialisieren beibehalten. Im Tag-Modus ist Mehrfachauswahl voreingestellt. |
| `name` | Zeichenfolge | leer | — | Nativer Formularfeldname für den gewählten maschinenlesbaren Wert. |
| `placeholder` | Zeichenfolge | — | — | Text ohne Auswahl, standardmäßig „Nicht ausgewählt“. Der Wert bleibt bis zur Auswahl leer. |
| `portal` | boolesch | true | — | Verankert die Liste über `SF.Position` in der nativen obersten Ebene. Die Positionierung wechselt bei Bedarf die Seite, verschiebt das Popup und begrenzt die Höhe auf den Ansichtsbereich. Bei `portal="false"` bleibt die Liste im Dokumentfluss. |
| `required` | boolesch | false | — | — |
| `search` | boolesch | true | — | — |
| `search-placeholder` | Zeichenfolge | — | — | Platzhalter der Suche. Standard in der Seitensprache, auf Deutsch „Suchen“. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe wie bei `sf-input`: 1/3, 1/2, 1, 2 oder 3. Feld, Schaltflächen und Symbolschaltflächen derselben Stufe haben auf dem Desktop 28, 32, 40, 48 oder 56 px Höhe. Beschriftung, Hilfe und Meldung sind eine Textstufe kleiner als der Wert. Die Optionen verwenden dieselbe Steuerelementgröße. |
| `width` | Zeichenfolge | leer | leer, `short`, `medium`, `long` | `short`: 20 Zeichen für Datum, Zahl oder Code (`--sf-field--width-short`). `medium`: 28 Zeichen für Namen oder Telefon. `long`: 44 Zeichen für Pfad, E-Mail- oder Postadresse. Das Feld ist höchstens so breit und wird in schmaleren Containern verkleinert. Bei 16 px Schrift ergeben sich 160/224/352 px, bei kompakter Darstellung und mobil 140/196/308 px. Ohne Angabe füllt es den Container. |
| `value` | Zeichenfolge | leer | — | Ein maschinenlesbarer Auswahlwert oder eine kommagetrennte Liste bei Mehrfachauswahl. |
| `aria-label` | Zeichenfolge | leer | — | — |
| `options` | Array | `[]` | — | Daten statt Kindelementen: `[{value, label, type?, size?, icon?, selected?, disabled?, colorClass?, avatarImageUrl?, avatarTitle?, ariaLabel?, group?, color?, dot?, ink?}]`. `dot` setzt vor den Namen einen 8-px-Punkt wie bei `sf-dot` (primary, tertiary, info, success, warning, error oder neutral). `ink: "error"` färbt den Namen, etwa bei ausschließenden Filterbedingungen. Eine Zeichenfolge oder Zahl dient zugleich als Wert und Beschriftung. Der Name steht wie bei `sf-input-choice` und `sf-input-lookup` in `label`. Die ältere Schreibweise `text` wird bis zum 1. Januar 2027 gelesen und in `SF.deprecations` vermerkt. In Vorlagen übergibt das Elternelement die Optionen als Daten, da das Erfassen der Kindelemente diese entfernt und deren späteren Austausch verhindert. Aufeinanderfolgende Optionen derselben Gruppe erhalten eine gemeinsame Überschrift. |
| `inherited-value` | Zeichenfolge | leer | — | Geerbter Wert, wenn kein eigener Wert gewählt wurde. Bei eigener Auswahl stellt die Rücksetzschaltfläche den geerbten Wert wieder her. Nur im Auswahlmodus sichtbar, im Tag-Modus entfällt die Schaltfläche. |
| `inherited-text` | Zeichenfolge | leer | — | Kennzeichnung bei geerbtem Wert. Standard: „geerbt“. |
| `reset-label` | Zeichenfolge | leer | — | Zugänglicher Name der Rücksetzschaltfläche. Standard: „Auf geerbten Wert zurücksetzen“. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `openDropdown()` | Objekt | Öffnet die Liste, sofern das Feld aktiviert und die Liste geschlossen ist. Gibt das Element zurück. |
| `closeDropdown()` | Objekt | Schließt die Liste und leert den Suchtext. Gibt das Element zurück. |
| `toggleDropdown()` | Objekt | Öffnet oder schließt die Liste. Gibt das Element zurück. |
| `setError(args: object)` | Objekt | Setzt eine Fehlermeldung und den ungültigen Zustand oder hebt beides bei leerer Meldung auf. Schreibt `error-message` und `invalid` und setzt den benutzerdefinierten Validierungsfehler im Formular. Gibt das Element zurück. |
| `resetToInherited()` | boolesch | Stellt wie die Rücksetzschaltfläche den geerbten Wert wieder her. Meldet zuerst das abbrechbare `sf-field-reset`, leert den eigenen Wert und fokussiert das Feld. Liefert `false` ohne geerbten bzw. eigenen Wert, bei deaktiviertem oder schreibgeschütztem Feld und bei abgebrochenem Ereignis. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ value: string, label: string, values: array, item: object, multiple: boolean }` | Die Auswahl hat sich geändert. Binden Sie den Handler an diesen Ereignisnamen am Host. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | Der Benutzer setzt den geerbten Wert zurück. Das gemeinsame Ereignis des Merkmals `field-inherit@1` lässt sich im Formular für alle Felder behandeln. `detail.tag` unterscheidet sie. Es wird vor dem Leeren ausgelöst. `preventDefault()` erhält den Wert. Andernfalls leert das Feld seinen eigenen Wert, meldet `change`, zeigt den geerbten Wert und erhält den Fokus zurück. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-dropdown>`, Vertrag `smart.dropdown`, Version `1.25.3` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Kein Ladeplatzhalter. Siehe [Platz vor dem Laden reservieren](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Kombinationsfeld angekündigt. Geben Sie eine Beschriftung oder ein `aria-label` an. Unterstützt Tab, Pfeil abwärts und aufwärts, Pos1, Ende, Bild ab, Bild auf, Eingabe, Leertaste und Escape. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/dropdown` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-dropdown` |

## Siehe auch

- [Kontextmenü](/de/smart/navigation/context-menu/) zeigt Aktionen für ein Element.
- [Listeneintrag](/de/smart/content/list-item/) liefert eine Option.
- [Klassenbasierte Auswahllisten](/de/components/navigation/dropdown/) stellen das Feld mit statischem Markup bereit.
- Rezept: [Dialog mit Formular](/de/recipes/edit/dialog-form/)
