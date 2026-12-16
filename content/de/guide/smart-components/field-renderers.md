---
title: "Felder nach Eigenschaftstyp"
description: "Felder nach Eigenschaftstyp darstellen und bearbeiten: Feldbeschreibungen, Wertformate, Renderer und die Aufgaben des Hosts."
---

# Felder nach Eigenschaftstyp

Ob in einer Karte, einer Tabelle oder einem Formular: Die Darstellung einer Eigenschaft leitet sich aus ihrem Typ ab, etwa Text, Zahl, Datum, Auswahl, Verweis, Datei oder Farbe. Das gemeinsame Set `SF.fieldRenderers` stellt dafür Renderer bereit. Dieses Kapitel erklärt, wie ein Host die Werte zur Ansicht und Bearbeitung übergibt und Änderungen entgegennimmt.

> Diese Beschreibung bezieht sich auf das Set aus dem Release, mit dem diese Website gebaut wurde. Laut Standard reicht für eine Zelle, die einen Wert anzeigt, HTML mit CSS-Klassen aus. Das Smart-Element erscheint erst beim Bearbeiten. Ein Datensatz in einer Zelle wartet auf `settle`. Siehe [Datensatz in einer Zelle](/de/guide/smart-components/entries/#datensatz-in-einer-zelle).

## Bestandteile des Sets

Das Set unterstützt für jeden Eigenschaftstyp bis zu vier Modi:

- **Ansicht** – zeigt den Wert in der Detailkarte eines Datensatzes an.
- **Bearbeitung** – stellt ein Formularfeld zum Ändern des Werts bereit.
- **Zelle** – zeigt den Wert in einer Tabellenzeile an.
- **Filter** – stellt das Eingabefeld für diese Eigenschaft im Filterdialog bereit.

Die Tabelle `<sf-view-table>` verwendet die Zellen und Filter des Sets, die Detailkarte `<sf-view-properties>` die Ansichts- und Bearbeitungsfelder. Beide Komponenten gehören zum Set `view` ([Datentabelle](/de/sets/view/table/), [Eigenschaften anzeigen](/de/sets/view/properties/)). Eine Seite kann dieselben Funktionen direkt aufrufen, wenn sie Felder ohne diese Komponenten darstellt.

Das Set steht unter `window.SF.fieldRenderers` zur Verfügung:

| Mitglied | Bedeutung |
| :--- | :--- |
| `renderViewField(field, value, host, options)` | Vorlage für die Leseansicht |
| `renderEditField(field, value, host, options)` | Vorlage für die Bearbeitung |
| `renderCellField(field, value, host)` | Inhalt einer Tabellenzelle |
| `renderFilterField(field, host)` | Vorlage für ein Filterfeld |
| `FILTER_RENDERERS` | Funktionen zum Filtern nach Typ und nach Namen des Filterelements |
| `dateTime` | Lesen und Schreiben des Datums mit Uhrzeit und der Uhrzeit innerhalb des Tages: `split`, `compose`, `normalizeTime`, `splitTime`, `composeTime` |
| `registry` | Registrierung der Eigenschaftstypen mit Vorlagen, Parametern und Modi |

## Verfügbarkeit des Sets

Das Set enthält keinen Tag, weshalb die Seitenmarkierung ihn nicht lädt. Das Set veröffentlicht die Dateien `<sf-view-table>`, `<sf-view>` und `<sf-view-properties>` des Sets `view`, die eine eigene Kopie enthalten, sowie eine separate Ausgabedatei `smart/field-renderers/js/field-renderers.js` in der Datenbank intelligenter Komponenten `SF.Loader.smartPath`.

`SF.whenFieldRenderers()` gibt ein Promise zurück, das mit einem Set gelöst wird. Falls das Set auf der Seite noch nicht vorhanden ist, wird die Funktion einmal den entsprechenden Datei aus der Datenbank der smarten Komponenten anhängen und bei `SF.Loader.minified` die Datei mit dem Suffix `.min.js`. Das veröffentlichte Set aus diesen Dateien sendet das Ereignis `sf-field-renderers-ready` an `document`, und das Promise wird damit gelöst. Man muss den Skript nicht manuell einbinden und das Erscheinen des Sets nicht über einen Timer überprüfen:

```js
const set = await SF.whenFieldRenderers();
```

`SF.whenFieldRenderers` ist verfügbar, sobald der Loader gestartet ist. Ein früher ausgeführtes Skript wartet zunächst auf `await SF.ready`.

Das Promise wird zusammen mit dem Wörterbuch für die Seitensprache aufgelöst, spätestens jedoch nach `SF_BOOT_CONFIG.languageWait` Millisekunden (Standardwert: 800). Bis das Wörterbuch geladen ist, liefert `registry` (`label.ru`) die englischen Bezeichnungen für Typen und Vorlagen. Übernimmt eine Seite diese Bezeichnungen in eigenes Markup, sollte sie es nach `await SF.whenFieldRenderers()` erzeugen und beim späteren Eintreffen des Wörterbuchs aktualisieren. `SF.language.onChange(listener)` meldet jede Änderung am Wörterbuch der Seite.

## Feldbeschreibung

Das erste Argument jeder Funktion ist die Feldbeschreibung `field`, ein gewöhnliches Objekt. Das Set ermittelt den Typ anhand des ersten gesetzten Schlüssels in der Reihenfolge `propertyType`, `type`, `dataType`. Der Filter prüft zuerst `filter.control`. Ohne Typ zeigt er eine Textsuche an. Weitere Schlüssel sind in der Tabelle beschrieben.

| Schlüssel | Was tut? |
| :--- | :--- |
| `key` | Name des Felds; das Formelement erhält `name` der Art `sf_field_<key>`, der Filter `sf_filter_<key>` |
| `label` | Unterschrift: `aria-label` oder `label` des Korrekturelements, Farbunterschrift |
| `template` | Vorlage des Typs. Für Zahlen gibt es `stepper`, `scale` und `meter`, für einfache Auswahl `buttons`, für Mehrfachauswahl `checklist` und `badges`, für Dateien `image`, `image_card` und `image_list`. Ohne Angabe gilt die Standardvorlage. Siehe [Eigenschaftstypen](#eigenschaftstypen). |
| `templateParams` | Parameter des Templates: `size`, `swatches`, `trueText` und `falseText`, `badge`, `language` – die Zeilen unten |
| `options` | Optionen: `{value, label}`; Farbe der Markierung – `color` (Schema Framework oder Hex). Falls `options` nicht vorhanden ist, wird `filter.options` verwendet, dann `constraints.options`. |
| `required` | Attribut `required` des Bearbeitungselements für Text, Zahl, Datum, Liste, Datensatz- oder Codeselektion; für logische Felder ein Flag anstelle einer Paar von Schaltflächen in der Form mit der Schaltfläche „Speichern“ und einem Schalter, wenn der Wert sofort angewendet wird (`apply: 'instant'`); bei Farben die Bereinigung verboten |
| `readonly` | `true` bei jedem Typ: `renderEditField` gibt das gleiche zurück wie der Ansicht-Aufruf, nicht den deaktivierten Form-Element-Status |
| `unit` | Einheit nach der Zahl im Blickfeld |
| `placeholder` | Tippe in einer leeren Zeile, in einem Text, bei der Auswahl einer Eintrag oder in einem leeren Auswahllistenfeld für eine oder mehrere Werte |
| `mask` | Maske einer einfachen Zeichenkette (Port der Darstellung des Datensatzes 1.16.0): Beispiel `mask-pattern` [Eingabefelder](/de/smart/forms/inputs/). Typen `phone` und `password` lesen die Maske nicht |
| `nullable` | `false` an der Zeile mit Maskierung: das bereinigte Feld übermittelt `""`, nicht `null` |
| `templateParams.size` | Stufe der Größenwahl nach Vorlage `buttons`: `1/2`, `1` oder `2`; ohne sie – Panelgröße |
| `searchPlaceholder` | Tipps für die Suche beim Auswählen einer Eintrag |
| `multiple` | Im Datei gibt es mehrere Dateien |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | Beschränkungen und Texte der Datei-Ladezone |
| `templateParams.swatches` | Farbpalette: Proben in der Bearbeitung und Filtervarianten |
| `inheritedValue` | Farbe, erbt von des Farbschemas, solange die eigene nicht ausgewählt ist |
| `templateParams.trueText`, `templateParams.falseText` | Die Werte „ja“ und „nein“ des logischen Felds; auch `labels.true` und `labels.false` |
| `templateParams.badge` | Anzeige des Wertes in der Ansicht und der Zelle, standardmäßig `tonal`; bei den Auswahlmöglichkeiten `true` – Etikette, `false` – Farbkreis |
| `templateParams.language` | Sprache des Codes vom Typ `include`, Attribut `data-language` |
| `filter` | Filtereinstellungen: `control`, `operators`, `defaultOperator`, `options`, `searchable` |

Aus `constraints` liest das Set nur `constraints.options`.

## Werte nach Typ

Der zweite Argument ist der Wert des Feldes. Ein einfaches Wert kann als `{value, text}`: `value` – Daten, `text` – ihre Aufnahme, bereits vom Host formatiert; der Ansicht wird `text` angezeigt. Der Skalenzahl ist der Wert `value` erforderlich.

| Typ | Wert |
| :--- | :--- |
| `string`, `text`, `include` | Zeile |
| `email` | Zeile der E-Mail-Adresse, beispielsweise `name@example.com`; Ansicht und Zelle zeigen die E-Mail-Adresse als Link `mailto:` |
| `password` | `{set: true}` oder `{set: false}`, der Host-Password wird nicht übermittelt |
| `number` | Zahl; eine dezimale Zeichenkette (`"1500.50"`) kann übergeben werden; im Muster `scale` liegt der Wert zwischen 0 und 100, sonst bleibt der Wert als Text bestehen. |
| `date` | Zeitstempel `--` oder Datum mit Uhrzeit; Korrektur ändert den Tag und behält die Uhrzeit bei |
| `datetime` | Datum und Uhrzeit im ISO 8601-Format: `2026-11-15T10:30:00`, mit Sekunden, Millisekunden und Zeitzone oder ohne Zeitzone; ein Datum `--` wird ebenfalls korrekt gelesen |
| `time` | die Uhrzeit des Tages `:`, und wenn der Host Sekunden speichert – `::` mit Bruchteilen von Sekunden |
| `boolean` | `true` oder `false`; Fehlen des Werts – „nicht angegeben“ |
| `choice` | Wert eines der `options` |
| `choices` | Array von Werten aus `options`; in der Zelle des Templates `badges` kann ein Element sein `{value, text}` |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`; `href` — nur dann, wenn die Eintragung geöffnet werden kann |
| `lookup` | `{value, label}`, bei `multiple` — Array solcher Objekte; aus dem Wert wird nichts geöffnet |
| `file` | `{label, mime, href, size}` oder ein Array solcher Objekte; anstelle von `label` erlaubt ist `name`, anstelle von `mime` – `mimeType`; der Zelle benötigt `label` |
| `color` | Farbe der Zeile, z. B. `#1d4ed8` |

Die Namen von Personen und Host-Aufzeichnungen wird bereits bereitgestellt: Die Menge wandelt einen Identifikator nicht in einen Namen um.

Die Typen `money`, `percent`, `items`, `complex` und `ru.requisites` werden mit dem Set `view` in `sf-view-properties` und `sf-view-flow` angezeigt und bearbeitet. Das Set für Eingabefelder stellt dafür nur die Tabellenzelle und den Filter bereit. Geldbeträge werden als `{amount, currency}` oder bei vorgegebenem `currency` als einzelner Betrag dargestellt, zum Beispiel „1.500,50 €“. Ein Prozentwert ist eine Dezimalzeichenfolge („12,5 %“), bei Zeilen erscheint die Anzahl („3 Zeilen“). Dezimalzahlen werden als Zeichenfolgen übergeben.

## Rückgabewerte der Funktionen

`renderViewField(field, value, host, options)` gibt eine Lit-Vorlage zurück. Gibt es nichts anzuzeigen, lautet das Ergebnis `SF.nothing`. Bietet der Typ keine Leseansicht, lautet es `null`. Das Argument `host` ist optional.

`renderEditField(field, value, host, options)` gibt eine Lit-Vorlage zurück. Unterstützt der Typ keine Bearbeitung oder fehlt dem Host `setFieldValue`, lautet das Ergebnis `null`. Für ein Feld mit `readonly: true` wird die Vorlage der Leseansicht verwendet. Bei einer Datensatzauswahl (`user`, `record`, `relation`) lautet das Ergebnis `null`, bis der Host mögliche Datensätze bereitstellen kann (`getFieldOptionsPage` und `loadFieldOptions`). Dasselbe gilt, wenn er meldet, dass er diese Funktion nicht unterstützt (`status: 'unsupported'`).

Der Vorlage wird die Funktion `SF.render(template, container)` in den Seitencontainer hinzugefügt. `options.size` ist die Stufe der Elemente: `'1/2'` oder standardmäßig `'1'`. Im Ansichtmodus bestimmt sie die Zeile (`line`) mit Markierungen, Links und Avatar-Abbildungen.

Im Anzeige des Felds `choices` ist jedes Wert eine Markierung `<sf-tag>`, die die gesamte Breite des Textes einnimmt. Falls mehr Markierungen in einer Zeile angezeigt werden sollen, werden sie auf die nächste Zeile verschoben und nicht komprimiert: Ein Feld mit hunderten Werten bleibt in einer engen Spalte lesbar. Das Ausklappen eines langen Listenfelds ist nicht möglich – im Datensatzfeld dient das Feld im Anzeige als Schaltfläche, die die Bearbeitung der Gruppe öffnet, und eine Schaltfläche kann kein anderes Steuerelement enthalten.

Die Bearbeitung des Felds `choices` hängt von der Länge der Liste ab. Bis zu 12 Optionen werden als auswählbarer Liste mit mehreren Markierungen dargestellt; ab 13 Optionen als Flag-Liste, in zwei Spalten, wenn das Feld ausreichend breit ist, und in einer Spalte, wenn es nicht ausreichend breit ist. Die Anzeige des Felds wird je nach Länge explizit bestimmt: `template: 'checklist'` – Flag-Liste, `template: 'dropdown'` – auswählbare Liste.

Das Datum mit Uhrzeit (`datetime`) wird durch ein einziges Feld reguliert – [Kalender](/de/smart/forms/datepicker/) `<sf-input-date mode="datetime">`: Kalender mit Zeitrang, Eingabe im Format „15.11.2026 10:30“, Größe wie bei den anderen Feldern, das Feldnamen ist die Unterschrift des Feldes. Die Uhrzeit des Tages (`time`) – der gleiche Element mit `mode="time"`: lediglich die Zeitangabe, Eingabe im Format „10:30“. Die Parameter `min` und `max` bestimmen die Grenzen (für Datum mit Uhrzeit – ISO-Datum oder Datum mit Uhrzeit, für Uhrzeit – `:`), `step` ist der Minutenschritt von 1 bis 60.

- Ein Feld, das nicht berührt wurde, überträgt nichts.
- Ein neuer Tag behält die ursprüngliche Uhrzeit mit Sekunden und Zeitzone; die neue Uhrzeit behält die ursprüngliche Zeitzone; das neue Wert ist ohne Zeitzone, also die lokale Uhr des Hosts. Die Minuten der Uhrzeit werden bei der Wiederherstellung mit dem gleichen Text gespeichert, während die neue Form der Speicherung (`::00`, falls der Host Sekunden speichert) verwendet wird.
- Das bereinigte Feld übermittelt `null`; nachdem es den ursprünglichen Wert annimmt, übermittelt es `undefined` – es gibt keine Änderungen.
- Der Eintrag akzeptiert nur ganze Werte: Jeder Tag hat eine Uhrzeit, ein eingegebener Text, der nicht lesbar ist, führt dazu, dass das Feld seinen ursprünglichen Wert zurückgibt. Ungültige Werte werden dem Host nicht übermittelt.

Der Host, der das Feld selbst zeichnet, liest und schreibt den Wert mit den gleichen Funktionen `SF.fieldRenderers.dateTime`:

| Funktion | Was tut? |
| :--- | :--- |
| `split(value)` | analysiert den Wert für `{date, time, rest, zone, known}`; `known: false` — der Wert ist keine Datum mit Uhrzeit |
| `compose(stored, {date, time})` | sammelt den Wert für die Aufzeichnung: `{value}` oder `{error}` — `dateMissing`, `dateInvalid`, `timeMissing`, `timeInvalid` |
| `normalizeTime(text)` | Zeit im Format `:`, leere Zeichenkette für leeren Eingabewert oder `null`, falls es keine Zeit ist |
| `splitTime(value)` | bearbeitet die Uhrzeit des Tages genauso wie `split` – das Datum mit der Uhrzeit |
| `composeTime(stored, text)` | sammelt die Zeit für die Aufzeichnung: `{value}` (`null` bereinigt) oder `{error: 'timeInvalid'}` |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

Typ `password` – Passwort, das niemals angezeigt wird. Der Host übermittelt nicht das Passwort, sondern ein Zeichen `{set: true}` oder `{set: false}`; `null` und das Fehlen eines Werts werden als „nicht festgelegt“ interpretiert. Der Blick in die Zelle und das Feld mit `readonly: true` zeigen ausschließlich „festgelegt“ oder „nicht festgelegt“ in der Sprache der Seite. Bearbeitung – ein leeres Passwortfeld (`autocomplete="new-password"`) mit der Schaltfläche „Passwort anzeigen“, die die Sicht des eingegebenen Textes wechselt und das nächste Handlungselement angibt: „Passwort anzeigen“ oder „Passwort verbergen“. Falls ein Passwort festgelegt ist, zeigt die Hinweise im Feld an, dass das neue Passwort es ersetzen wird, und `required` ist inaktiv: ein leeres Feld behält das festgelegte Passwort. Der Satz löst `setFieldValue` nur aus, wenn der Benutzer Text eingibt; Felder, die nicht berührt wurden, senden nichts, weshalb das Speichern nicht geleert und das Passwort nicht wiederholt wird. Es ist nicht möglich, ein festgelegtes Passwort über dieses Feld zu löschen.

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
    // undefined: Der Benutzer hat den Eingabewert gelöscht — der Schlüssel wird beim Speichern nicht übernommen..
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: 'Löschwort des Speichers', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**Text mit Eingabemaske.** Ein einfaches Textfeld mit dem Schlüssel `mask` verwendet ein [Eingabefeld](/de/smart/forms/inputs/) mit dem angegebenen Muster. Der Host erhält den sichtbaren Text einschließlich der festen Maskenzeichen. Ein leeres Feld liefert `null`, bei `nullable: false` eine leere Zeichenfolge. Eine unvollständige Eingabe gilt noch nicht als Feldwert. Das Set meldet dem Host `setFieldError(field, «Füllen Sie das Feld vollständig aus.»)` zusammen mit dem eingegebenen Text. Beim Verlassen zeigt das Feld den Fehler an. Unterstützt der Host `setFieldError` nicht, erhält er `undefined`, und der Schlüssel wird beim Speichern ausgelassen. Sobald die Eingabe vollständig ist, verschwindet der Fehler.

**Vorlage `buttons` auswählen.** Kurze Liste – Typ, Ebene, „Ja, Nein, Möglicherweise“ – wird mit einem [segmentierten Schalter](/de/smart/actions/segmented/): Durch Klick auf die Option. Der Schalter ist normal: Tab wechselt hinein, Pfeiltasten navigieren und wählen, Leerzeichen und Enter wählen, für den Screen-Reader ist dies eine Radio-Gruppe. Wenn die Liste nicht mehr auf einer Zeile passt, wird sie auf die nächste Zeile verschoben, und wird niemals durch ein Dropdown-Menü ersetzt: das Feld, das die Breite des Fensters ändert, ist ein anderes Feld. Die Größenebene wird durch `size` (`1/2`, `1`, `2`) definiert, andernfalls wird die Größe aus der Leiste übernommen: die Leiste der Gruppe hat genau die Höhe der Schaltfläche des gleichen Formats, weshalb die Schaltflächen auf der gleichen Linie wie die benachbarten Felder liegen. Der Wert wird im eigenen Typ zurückgegeben – die ausgewählte „2“ wird dem Host als Zahl `2` übergeben, falls der Variante dies vorgeschlagen wurde. Ein Klick auf bereits ausgewählte Schaltfläche löscht das optionale Feld (`null`); bei obligatorischen Feldern bleibt die ausgewählte Schaltfläche ausgewählt. Das Feld mit `readonly: true` zeigt die ausgewählte Schaltfläche an und verhindert, dass eine andere gewählt wird, während ein deaktiviertes Feld eine deaktivierte Gruppe darstellt.

`renderCellField(field, value, host)` gibt den Inhalt der Zelle in demselben Format zurück, in dem die Tabelle Host ihn übermittelt: eine Zeichenkette, Objekt `{component: {type, props}}` oder ein Array solcher Werte; Farbe und Code – nach dem Muster „lit“. `null` bedeutet „Wert wie er ist anzeigen“. Die Elemente der Zelle werden der Zeichenkette `1/2` entnommen, nicht der Größe, um die Höhe der Tabelle nicht zu erhöhen.

`renderFilterField(field, host)` gibt den Filterelement-Vorlage zurück. `FILTER_RENDERERS` speichert die gleichen Funktionen nach dem Schlüssel: nach dem Typ des Eigentums und nach den Namen der Filterelemente `range`, `date-range`, `multi-select`, `single-select`, `entity-multi-select`, `entity-single-select`.

## Host und Wertänderungen

Die Sammlung sendet ihre Ereignisse nicht. Der Bearbeitungselement hört das Ereignis `change` seines Formularelements (bei Zeile, Text, Zahl und Code – zusätzlich `input`) und löst `host.setFieldValue(field, value)` aus. Der Host speichert den Wert und entscheidet selbst, wann das Feld neu gezeichnet wird.

| Typ | Was erhält `setFieldValue` |
| :--- | :--- |
| `string`, `text`, `include` | Zeile; bei einer Zeile mit Maske – der Text, wie er sichtbar ist, einschließlich der festen Zeichen, |
| `email` | E-Mail-Adresse ohne führende und nachgestellte Leerzeichen. Entspricht der Wert keiner E-Mail-Adresse, kennzeichnet das Feld den Fehler. Unterstützt der Host `setFieldError`, erhält er den Wert und die Fehlermeldung. Andernfalls erhält er `undefined`. |
| `password` | eingetragener Passwort oder `undefined`, wenn der Eingabeversuch gelöscht wurde |
| `number` | eine Zahl oder `null`, wenn das Feld leer ist; eine Zahl, die aus der Zeile stammt oder durch `precision` deklariert wurde – eine dezimale Zeichenkette (`"1500.50"`), nicht eine Bruchzahl, und überflüssige Zeichen nach dem Dezimalpunkt werden nicht akzeptiert; bei der Variante `stepper` – eine Zahl [Anzahl des Felds](/de/smart/forms/quantity/): Schritt `step`, Grenzen `min` und `max`, bei der Zahl – die Zeichen `precision` (andernfalls aus `step`, sonst zwei), bei der ganzen Zahl – ohne Dezimalstellen. |
| `date` | den Datumszeile; bei einem Datum mit Uhrzeit – mit der ursprünglichen Uhrzeit |
| `datetime` | Zeile mit Datum und Uhrzeit im Format ISO 8601, `null`, wenn das Feld leer ist, oder `undefined`, wenn der Wert auf den ursprünglichen Wert zurückgekehrt ist |
| `time` | Zeitstempel `null`, wenn das Feld gelöscht wurde, oder `undefined`, wenn der Wert wiederhergestellt wurde |
| `boolean` | `true` oder `false`; Pflichtfeld – noch `null` |
| `choice` | Wert des Falls; im Vorlage `buttons` — noch `null`, wenn die Taste erneut angeklickt wird |
| `choices` | Array von Werten |
| `user`, `record`, `relation` | `{value, label}` der ausgewählten Eintrag oder `null` |
| `lookup` | `{value, label}` des ausgewählten Options oder `null`; bei `multiple` – Array |
| `file` | Nach dem Entfernen die verbleibenden Dateien als Array, einzelne Datei oder `null`. Bei der Vorlage `image` für eine einzelne Datei übernimmt ein [Bildfeld](/de/smart/forms/image-field/) die Bearbeitung. Es übergibt das `File`-Objekt in `file` und die Adresse in `href`. Nach „Entfernen“ übergibt es `null`. |
| `color` | Farbe der Zeile |

Die anderen Host-Methoden sind optional und umfassen jeweils einen eigenen Anteil:

| Host-Methodik | Verwendung |
| :--- | :--- |
| `formatFieldValue(field, value)` | eigene Aufzeichnung des Werts im Blick und in der Zellen für Datum und Zahl; Zeile oder nichts |
| `getFieldText(key)` | eigene Wörter des Sets: „Ja“, „Wiederholen“, „Noch einmal laden“ |
| `setFieldError(field, message)` | Nachricht zum Feldfehler, das die Maske angezeigt hat (Zeile mit Maske); `null` — den Fehler behoben |
| `getFieldOptionsPage(field)` | Seite der Kandidaten für die Auswahl der Aufzeichnung: `{items, status, nextCursor}` |
| `loadFieldOptions(field, {cursor, search})` | Anfrage der nächsten Seite oder der Suche |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | Suchzeile für die Auswahl eines Eintrags |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | Übertragung von Dateien; ohne beide Methoden gibt es keine Bereitstellungsbereiche |
| `retryFieldUpload(field, index)` | Wiederholende Datei-Upload-Operation |

Der Filter nutzt als Host den Zustand des Filterdialogs der Tabelle. `getFilterControlValue(key)` und `patchTempFilterValue(key, {value, values, operator, currency})` lesen und schreiben den Wert. `values` enthält die eingefügten Werte einer `in`-Bedingung. Bei Geldfeldern mit mehreren Währungen gibt `currency` die Währung an. Die Operatornamen folgen dem Format `snake_case`, etwa `not_empty`, `last_days` und `next_days`. Weitere Methoden sind `getFilterOperatorLabel(operator)` für die Operatorbeschriftung, `getVisibleFilterOptions(field)` und `renderFilterOption(field, option)` für die Liste an Optionen, `getFilterOptionSearch(key)` und `patchTempFilterOptionSearch(key, search)` für die Suche unter den Optionen, `getEndpointFilterPage(field)` und `loadEndpointFilterPage(field, cursor, search)` für die Optionen vom Server. `host.size` bestimmt die Stufe der Filterelemente.

## Aufruf

### Wert in der Leseansicht

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: 'Gewicht', propertyType: 'number', unit: 'kg'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### Feld zur Bearbeitung

```js
const values = {title: 'SIMAI: Zahlungen'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: 'Name', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### Tabellenzelle

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: 'Veröffentlicht', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: 'Veröffentlicht', appearance: 'tonal', scheme: 'success'}}}
```

### Beispiel für Leseansicht, Bearbeitung und Tabellenzelle

Die Seite erhält ein Set über `SF.whenFieldRenderers()`, zeichnet vier Felder zum Anzeigen und zwei zum Bearbeiten, und darunter zeigt sie an, was der Host erhalten hat, sowie den Inhalt der Zelle:

:::example {id="guide/field-renderers/overview" label="Anzeige"}
:::

Wie jeder Typ und die entsprechende Vorlage in der Ansicht und bei der Bearbeitung dargestellt werden, zeigt die [Galerie der Eigenschaftstypen](/de/guide/smart-components/property-types/).

## Eigenschaftstypen

Die Tabelle wird aus dem Liste der Ausgabe erstellt – aus derselben Liste, die die Seite in `SF.fieldRenderers.registry` erhält: `node scripts/build-property-types-reference.mjs`. Manuelle Änderungen werden bei der ersten Prüfung mit der Ausgabe unvereinbar.

Spalten für die Modi: „Anzeige“ und „Bearbeiten“ – gibt es für den Typ eine eigene Anzeige und einen eigene Bearbeitungselement; „Zelle“ und „Filter“ – „eigene“ bei einem Set, das für den Typ eine eigene Funktion besitzt, und „textuell“, wenn keine vorhanden ist: Die Zelle zeigt den Wert wie er ist, der Filter sucht nach Text.

| Typ | Name | Muster | Parameter | Aussicht | Bearbeitung | Zelle | Filter |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `string` | Zeile | `input` — Eingabefeld (Standardmäßig) | `placeholder`, `mask`, `nullable`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `phone` | Telefonnummer | `phone_input` — Telefon mit Landescode (Standardmäßig) | `defaultCountry`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `password` | Passwort | `input` — Verstecktes Feld (Standardmäßig) | `placeholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `url` | Internet-Adresse | `input` — Feld der Adresse (Standardmäßig) | `placeholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `email` | E-Mail-Adresse | `input` — Feld der E-Mail-Adresse (Standardmäßig) | `placeholder`, `autocomplete`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `link` | Link mit Text | `link` — Link (Standardmäßig) | `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `ru.inn` | Steuermannnummer | `input` — Zahlenfeld (Standardmäßig) | `holder`, `placeholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `text` | Text | `textarea` — Mehrzeiliges Feld (Standardmäßig) | `placeholder`, `required`, `readonly` | es gibt | es gibt | textual | sein eigenes |
| `html` | Formatierter Text | `editor` — Editor (Standardmäßig) | `placeholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | textual |
| `number` | Die Zahl | `input` — Feld der Zahl (Standardmäßig), `stepper` — Schaltflächen „−“ und „+“, `scale` — Skala des Levels, `meter` — Anteil vom Grenzwert | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `date` | Datum | `datepicker` — Feld mit Datum und Kalender (Standardmäßig) | `min`, `max`, `format`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `datetime` | Datum und Uhrzeit | `datepicker` — Feld mit Datum und Uhrzeit (Standardmäßig) | `min`, `max`, `step`, `format`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `time` | Zeit | `timepicker` — Zeitfeld (Standardmäßig) | `min`, `max`, `step`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `boolean` | Ja oder nein | `switch` — Schalter (Standard), `checkbox` — Schaltfläche, `buttons` — Ja/Nein-Tasten | `trueText`, `falseText`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `choice` | Eines der Listen | `dropdown` — Auswahlfeld (Standard), `buttons` — Schaltflächen | `options`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `choices` | Einige der Liste | `dropdown` — Auswahlliste (Standard), `checklist` — Schaltflächen, `badges` — Symbole | `options`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `user` | Benutzer | `reference_picker` — Auswahldes Mitarbeiters (Standardmäßig) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `record` | Eintrag | `reference_picker` — Auswahl der Aufzeichnung (Standardmäßig) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `relation` | Verbindung | `reference_picker` — Auswahl der Aufzeichnung (Standardmäßig) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `lookup` | Aus dem Handbuch | `source_picker` — Auswahl aus dem Referenzverzeichnis (Standardmäßig) | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `file` | Datei | `upload` — Datei laden (Standard), `image` — Bild, `image_card` — Bildkarte, `image_list` — Liste von Bildern | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `color` | Farbe | `color_picker` — Farbwahl (Standardmäßig) | `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `include` | Code | `script` — Code (Standardmäßig) | `required`, `readonly` | es gibt | es gibt | sein eigenes | textual |
| `money` | Geld | `money_input` — Summe mit Währung (Standardmäßig) | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `percent` | Prozent | `input` — Feld der Zahl (Standardmäßig), `stepper` — Schaltflächen „−“ und „+“, `scale` — Skala des Levels, `meter` — Anteil vom Grenzwert | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | es gibt | es gibt | sein eigenes | sein eigenes |
| `items` | Zeilen | `rows` — Tabelle der Zeilen (Standardmäßig) | `columns`, `minRows`, `maxRows`, `required`, `readonly` | nein | nein | sein eigenes | sein eigenes |
| `complex` | Zusammengesetztes | `parts` — Teile (Standardmäßig) | `parts`, `required`, `readonly` | nein | nein | textual | textual |
| `ru.requisites` | Vorlagen | `requisites` — Requisitenblock (Standardmäßig) | `parts`, `required`, `readonly` | nein | nein | textual | textual |
