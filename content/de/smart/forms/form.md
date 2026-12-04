---
title: "Formular"
description: "Erzeugt ein Formular aus Feldbeschreibungen, etwa Beschriftungen, Pflichtangaben, Hinweise, Fehler, Gruppen, Layout und Schaltflächen. Unterstützt Ansicht und Antwort in derselben Komponente."
---

# Formular

:badge[sf-form]{variant=outline scheme=on-surface size=1/2} :badge[1.16.0]{variant=outline scheme=on-surface size=1/2}

Die Seite liefert die Feldbeschreibungen und Werte. Das Formular rendert Beschriftung, Pflichtzeichen, Hilfe, Hinweis und Fehler je Feld sowie Gruppen, Layout, Fehlerübersicht und Schaltflächen. Die Felder rendert dasselbe Framework-Modul wie in Datensatzkarte, Tabelle und Filter. Nutzen Sie die Komponente für Datensätze, Einstellungsseiten, Blockparameter und Anträge. Für einzelne Einstellungszeilen verwenden Sie [Einstellungen](/de/smart/navigation/settings/). Ein aus einzelnen Feldern von Hand zusammengestelltes Formular beschreibt [Formularfelder](/de/guide/components/form-fields/).

## Beispiel

Leeren Sie „Text“ und „Link“ und wählen Sie „Speichern“. Die Fehler erscheinen an den Feldern. Darüber steht eine verlinkte Fehlerübersicht. Den Code finden Sie im Tab „JavaScript“.

:::example {id="smart-components/form/overview" label="Schaltfläche in einer E-Mail" preview=sandbox log="sf-form-submit sf-form-invalid sf-form-cancel" log_console=true log_open=false}
:::

## Markup

Felder, Gruppen und Werte kommen aus dem Konfigurationsblock `<script type="application/json" data-sf-settings>` oder aus Eigenschaften im Skript. `label` ist der zugängliche Name des Formulars.

```html
<sf-form label="Schaltfläche">
  <script type="application/json" data-sf-settings>
    {"fields": [{"key": "text", "label": "Der Text", "propertyType": "string", "required": true}],
     "value": {"text": "Weitere Informationen"}}
  </script>
</sf-form>
```

Feldbeschreibung - Typ und Parameter aus dem Register der Felder (`propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, Geld - `currency`, `currencies`, `currencyDisplay`) und Schlüssel der Form:

| Der Schlüssel | Was ist das? |
|:---|:---|
| `key` | Name der Bedeutung in `value`. |
| `label` | Beschriftung oberhalb des Felds. Sie dient auch als zugänglicher Name des Steuerelements. |
| `hint` | Der Hinweis unter dem Feld, der Fehler wird ersetzt, der Screenreader liest ihn zusammen mit dem Feld. |
| `help` | Erläuterung hinter dem „?“ nach der Beschriftung. |
| `width` | `short` - nicht breiter als 20 Zeichen, `medium` - 28 Zeichen, `full` - in der ganzen Reihe. |
| `group` | Der Schlüssel zur Gruppe aus `groups`. |
| `when` | Wenn das Feld angezeigt wird, ist es notwendig und verfügbar - siehe [Feldbedingungen](#feldbedingungen). |

`groups` - Gruppen `{key, label}` nach Ordnung. Von zwei Gruppen jeder - eine Reihe von Feldern mit einem Titel, zwischen den Gruppen der Linie. Eine kurze Auswahl, bis zu fünf Varianten, die Form zeichnet eine Gruppe von Radio-Taste oder Flaggen; lange - eine abfallende Liste. `readonly: true` zeigt den Sinn durch Text und nicht durch das ausgeschlossenen Feld. Das Feld der Art, das das Feldmodul nicht zeichnet, wird nicht angezeigt.

## Varianten

### Beschriftungen

`labels` • Standardwert: `top` • [Referenz](#attribute)

| Wert | Wann das Feld passt |
|:---|:---|
| `top` | Beschriftung über dem Feld: Anträge, Bearbeitung von Datensätzen und Formulare im Dialog. |
| `start` | In Einstellungen und Admin-Datensatzkarten steht die Beschriftung neben dem Feld in einer eigenen Spalte, wenn der Viewport mindestens 44rem und das Formular mehr als 20rem breit ist. Andernfalls steht sie über dem Feld. |

Das Formular wählt das Layout nach seiner eigenen Breite und nicht nach dem Viewport. Ab 44rem stehen Felder ohne `width` paarweise, darunter in einer Spalte.

:::example {id="smart-components/form/labels" label="Beschriftung oberhalb und neben dem Feld"}
:::

## Zustände

### Leseansicht

`mode` • Standardwert: `edit` • [Referenz](#attribute)

`mode="view"` zeigt Werte als Text wie in einer Datensatzkarte. „Bearbeiten“ öffnet die Felder. „Speichern“ oder „Abbrechen“ führt zurück zur Leseansicht. Leere Werte sind dezent mit „Nicht angegeben“ gekennzeichnet.

:::example {id="smart-components/form/view" label="Kontakt ansehen und bearbeiten" preview=sandbox log="sf-form-submit sf-form-cancel" log_console=true log_open=false}
:::

### Antwort gesendet

`apply="answer"`, `state` • [Referenz](#attribute)

Eine Umfrage, auf die sie einmal antworten: eine Nachricht im Chat, ein Aufzeichnung im Tisch. Die Knochen sind „Senden“ und „Rückruhen“. Der Druck überprüft die Felder und übersetzt die Form in `pending`: das Feld der Schließung, die Zeile „Senden ...“, kommt `sf-form-answer`. Der Ausgang legt die Seite mit `state`: `accepted` - Werte mit dem Text mit der Marke „Vermittelt“, `declined` - nichts, `expired` - „Die Antwortzeit ist abgeschlossen“, `open` - wieder Feld, wenn die Antwort nicht kam. `size="1/2"` macht die Felder und Knoten für einen Schritt weniger - für die Form in der Nachricht.

:::example {id="smart-components/form/answer" label="Bewertung im Chat" preview=sandbox log="sf-form-answer" log_console=true log_open=false}
:::

## Verhalten

### Speichern und Fehler anzeigen

„Speichern“ bleibt immer verfügbar. Beim Klick oder bei `Enter` in einem einzeiligen Feld prüft das Formular die Felder und meldet Fehler. Sind alle Werte gültig, folgt `sf-form-submit` mit `{value}`, den Werten aller sichtbaren Felder. Wird das Ereignis ausgeführt, gelten die Werte als gespeichert. Wird es abgebrochen, wartet das Formular unverändert auf die Serverantwort. Fehler für einzelne Felder übermittelt der Server mit `setErrors`:

```js
form.addEventListener('sf-form-submit', async (event) => {
  event.preventDefault();               // Wir warten auf den Server.
  const answer = await save(event.detail.value);
  if (answer.errors) form.setErrors({errors: answer.errors});
  else form.value = answer.value;       // neu gespeichert
});
```

Nach „Speichern“ zeigt das Formular Fehler an ungültigen Feldern. Danach wird ein geändertes Feld beim Verlassen geprüft und die Meldung verschwindet bei gültiger Eingabe. Ab zwei Fehlern erhält die Zusammenfassung „2 Felder korrigieren“ oberhalb des Formulars den Fokus und verlinkt die betroffenen Felder. Bei einem Fehler erhält das Feld direkt den Fokus. Nach der ersten Änderung erscheint „Ungespeicherte Änderungen“ unter den Schaltflächen. „Abbrechen“ stellt die gespeicherten Werte wieder her und sendet `sf-form-cancel`.

### Änderungen sofort übernehmen

`apply="instant"` - jede Änderung wirkt sofort, keine Knochen: Setup-Panel, Blockparameter im Editor. Die Änderung des Feldes kommt durch `sf-form-change` mit `{key, value}`; „Ja / Nein“ nach Standard - Schalter.

:::example {id="smart-components/form/instant" label="Blockparameter" log="sf-form-change" log_console=true log_open=false}
:::

### Feldbedingungen

`when` in der Feldbeschreibung sagt, wenn das Feld gezeigt ist (`visible`), muss (`required`) und verfügbar (`enabled`).

| Bedingung | Wenn das stimmt |
|:---|:---|
| `{"field": "k", "op": "eq", "value": v}` | `k` gleich `v`; `ne` - nicht gleich |
| `{"field": "k", "op": "in", "value": [v1, v2]}` | einer der aufgelisteten Werte, `not_in` für keinen |
| `{"field": "k", "op": "empty"}` | Feld leer; `not_empty` - vollständig |
| `{"field": "k", "op": "gt", "value": 1000}` | Zahl oder Datum mehr; `gte`, `lt`, `lte` - mehr oder gleich, weniger, weniger oder gleich |
| `{"all": […]}`, `{"any": […]}`, `{"not": {…}}` | Alle Bedingungen, wenn nur eine, sind falsch. |

Ausgeblendete Felder werden weder geprüft noch übermittelt. Das Formular merkt sich ihre Werte und stellt sie beim erneuten Einblenden wieder her. Deaktivierte Felder erscheinen als Text, wie bei `readonly`.

:::example {id="smart-components/form/conditions" label="Anschrift nur für den Lieferdienst" preview=sandbox log="sf-form-submit sf-form-invalid" log_console=true log_open=false}
:::

### Werte per Skript

- `value` - Werte nach Schlüssen. Das aus dem Script gewährte Zustand: die Form zeigt es, vergessen Fehler und wird nicht als veränderter angesehen.
- `valid` - alle Felder sind jetzt wahr, `dirty` - es gibt unbewahrt Änderungen; beide werden nur gelesen.
- `checkValidity()` überprüft Felder und zeigt Fehler ohne Versendung an; `reset()` gibt die gespeicherten Werte ohne Ereignisse zurück.
- `fieldHost` - Eigenschaft für die Aufzeichnung, die selbst die Auswahl der Aufzeichnungen und die Dateien herunterladen (die Aufzeichnungskarte übertragen ihre Form bei der Gruppe Richtung).

### Aussehen

Die offenen Variablen: `--sf-form-field-gap`, `--sf-form-group-gap`, `--sf-form-label-color`, `--sf-form-summary-background-color` und `--sf-form-footer-background-color`. `footer="sticky"` legt die Tasten in die Strecke, die an den Boden des durchschreitenden Plots fällt, solange die Form länger ist als seine: die lange Seite der Einstellungen.

## Barrierefreiheit

- Form ist die Ausrichtung der „Form“ mit dem Namen aus `label`; am besten ist der Titel, unter dem sie steht.
- Die Beschriftung benennt das Feld. Hinweis und Fehler sind ihm zugeordnet und werden zusammen mit ihm ausgegeben. Jede Gruppe hat eine Überschrift und enthält mehrere Felder.
- `Tab` durchläuft die Felder in Anzeigereihenfolge und anschließend „Speichern“ und „Abbrechen“. In der Leseansicht folgt „Bearbeiten“.
- Nach der Sendung mit einem Fehler Fokus im Feld, mit zwei oder mehr - auf dem Zusammenfassungsfeld (`role="alert"`); die Zusammenfassung Link übersetzt Fokus in sein Feld.
- „Veränder“ übersetzt den Fokus in das erste Feld, zurück zum Aussehen auf „Veränder“.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `apply` | Zeichenfolge | `submit` | `submit`, `instant`, `answer` | `submit` speichert per Schaltfläche. Unter den Feldern stehen „Speichern“ und „Abbrechen“. Ein verpflichtendes Ja/Nein-Feld verwendet ein Kontrollkästchen. Nach einer Änderung erscheint „Ungespeicherte Änderungen“. `instant` übernimmt jede Änderung sofort. Es gibt keine Schaltflächen, jedes Feld löst ein Änderungsereignis aus und ein verpflichtendes Ja/Nein-Feld verwendet einen Schalter, etwa in Einstellungen und Blockparametern. `answer` dient zur einmaligen Antwort, etwa einer Umfrage in einer Nachricht oder einem Feed-Beitrag. „Senden“ wechselt in `pending` („Wird gesendet …“), „Abbrechen“ steht daneben. Die Anwendung setzt das Ergebnis. `accepted` zeigt die Werte als Text mit „Gesendet“ und ohne Bearbeitungsmöglichkeit. `mode` wird ignoriert. |
| `size` | Zeichenfolge | `1` | `1`, `1/2` | Die Stufe der Felder und Knochen auf der Größenlinie: `1` oder `1/2` - für die Form in der Nachricht. Beschriftung, Hinweis und Fehler stehen auf der Stufe des Textes `1/2` bei beiden. |
| `state` | Zeichenfolge | `open` | `open`, `pending`, `accepted`, `declined`, `expired` | Nur bei `apply="answer"`. Der Antwortstatus verwendet die Begriffe der Bestätigungsoberfläche (`sf-confirm`). `open` zeigt die Felder und „Senden“ und „Abbrechen“. `pending` wird beim Klick gesetzt: Die Felder sind gesperrt, die betätigte Schaltfläche wartet und die Zeile zeigt „Wird gesendet …“ oder „Wird abgebrochen …“. `accepted` zeigt die gesendeten Werte als Text mit „Gesendet“. `declined` rendert nichts, `expired` zeigt nur „Antwortfrist abgelaufen“. Die Anwendung setzt das Ergebnis. `open` stellt die Felder wieder her, wenn die Antwort ausblieb (mit `setErrors` für zu korrigierende Felder). |
| `labels` | Zeichenfolge | `top` | `top`, `start` | `top` platziert die Beschriftung über dem Feld und ist der Standard. `start` platziert sie daneben. Innerhalb einer Gruppe sind die Beschriftungen so breit wie die längste Beschriftung, höchstens jedoch 40 % der Zeile. Die Felder beginnen damit an derselben Achse. Das eignet sich für Einstellungszeilen, Admin-Datensatzkarten und die Bearbeitung einer Datensatzgruppe. Wie bei `layout="auto"` von `sf-list-description` steht die Beschriftung nur bei einem mindestens 44rem breiten Viewport und einem mehr als 20rem breiten Formular daneben. Bei schmaleren Formularen und auf Mobilgeräten unter `md` steht sie darüber. |
| `footer` | Zeichenfolge | `static` | `static`, `sticky` | `static` - die Buttonen unter dem letzten Feld, der Haupt erste am Anfang. `sticky` - die gleichen Buttonen in der Reihe, die an den unten des drehenden Plats fällt, solange die Form länger ist: Seite der Einstellungen. |
| `label` | Zeichenfolge | leer | — | Der benutzerdefinierte Formnamen (`aria-label` Form): Der Screenreader nennt den Orientierungsort „Form“; am besten ist der Titel, unter dem die Form steht. |
| `guard` | Ja/Nein | nein | — | Solange ungespeicherte Änderungen vorliegen, fragt der Browser beim Schließen oder Neuladen des Tabs nach. Ein Link zu einer anderen Seite oder zu einer Route, die an Ort und Stelle gerendert wird, wartet: Das abbrechbare Ereignis `leave` wird ausgelöst, und das Formular fragt „Ohne Speichern verlassen?“. „Nicht speichern“ steht zuerst und ist rot. Diese Aktion setzt die Felder zurück und öffnet den Link erneut. „Weiter bearbeiten“ ist zurückhaltend gestaltet, hat den Fokus und lässt Seite und Menü geöffnet. Links innerhalb des Formulars, Links in einen neuen Tab, Downloads und Klicks mit Modifikatortaste lösen keine Abfrage aus. |
| `readonly` | Ja/Nein | nein | — | Nur lesbares Formular: Werte erscheinen wie im Modus `view` als Text, ohne „Bearbeiten“ und „Speichern“. Der Grund (`readonly-reason`) steht anstelle der Schaltflächen. Bei `apply="answer"` wird die Einstellung ignoriert. |
| `readonly-reason` | Zeichenfolge | leer | — | `readonly`: Warum das Formular nicht ändert werden kann - wird auf der Stelle der Taste gesprochen („Der Website-Administrator kann die Einstellungen ändern“); unter der Vorwahl „Nur Lesen“. |
| `mode` | Zeichenfolge | `edit` | `edit`, `view` | `edit` - Felder. `view` - Werte Text (Sie sehen die Module der Felder, wie in der Aufzeichnungskarte) und „Veränder“ unter ihnen; „Veränder“ öffnet die Richtung, „Speichern“ und „Rückruf“ wieder die Anzeige. |
| `busy` | Ja/Nein | nein | — | Beim Speichern zeigt „Speichern“ einen Ladezustand in seiner Farbe. „Abbrechen“ wartet, alle Felder sind schreibgeschützt und erneute Klicks und Enter bleiben wirkungslos. Das Formular hat `aria-busy`. Bricht die Anwendung `submit` für eigenes Speichern ab, setzt sie den Ladezustand und beendet ihn mit `saved`, `set-errors`, einem neuen Wert oder `busy` gleich false. |
| `saved-at` | Zeichenfolge | leer | — | ISO-Datum und -Uhrzeit der letzten Speicherung. Bis zur nächsten Änderung steht unter den Schaltflächen „Gespeichert um 14:35“ in der lokalen Uhrzeit. Die nächste Änderung ersetzt die Meldung durch „Ungespeicherte Änderungen“. Ein nicht abgebrochenes `submit` oder die Aktion `saved` setzt den Zeitpunkt. Die Anwendung kann ihn auch per Code setzen. |
| `fields` | Liste | `[]` | — | Felder in Anzeigereihenfolge. Jedes Feld verwendet dieselbe Beschreibung wie `sf-view-properties`: Typ aus der Eigenschaftsregistrierung, Vorlage und Parameter (`propertyType`, `template` und `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, `currency`, `currencies`, `currencyDisplay`, `holder` für die russische Steuer-ID INN mit `any`, `organization` (10 Stellen) oder `person` (12 Stellen), `defaultCountry` für die Telefonnummer als Ländercode nach ISO 3166 Alpha-2, mit dem ein leeres Feld beginnt, andernfalls Land der Seite. Die Liste steht in `SF.fieldRenderers.registry`). Hinzu kommen die Formularschlüssel `key`, `label`, `hint`, `help`, `width` und `group`. `width` setzt `short` (20 Zeichen breit, 160 px bei 16 px Text), `medium` (28 Zeichen, 224 px) oder `full`. Ohne diese Angabe steht das Feld ab 44rem Formularbreite neben dem nächsten Feld. Nicht vom Feldmodul gerenderte Typen bleiben ausgeblendet. |
| `groups` | Liste | `[]` | — | Geordnete Gruppen, auf die die `group`-Schlüssel der Felder verweisen: `{key, label}`. Ab zwei Gruppen hat jede Gruppe eine Überschrift, getrennt durch einen Abstand von 24 und eine Linie. Felder ohne Zuordnung oder mit unbekannter Gruppe stehen in einer eigenen Gruppe am Ende. |
| `field-host` | Objekt | `null` | — | Schnittstelle zum Host der Felder, nur als Eigenschaft. `getFieldOptionsPage`, `getFieldOptionSearch`, `setFieldOptionSearch` und `loadFieldOptions` blättern und suchen bei der Auswahl von Datensätzen, Beziehungen oder Mitarbeitenden (Vorlage `reference_picker`). `getFieldUploads`, `startFieldUpload` und `retryFieldUpload` übertragen Dateien (Vorlage `upload`, bei der das Uploadfeld seine eigenen Fehler meldet). `getFieldText` und `formatFieldValue` liefern Texte und Formatierung des Hosts. `renderField(field, value, host, {editing, size})` rendert einen vom Komponentenset bereitgestellten Typ (`items`, `complex`, `ru.requisites`). Als letztes Argument erhält jeder Aufruf nach den Feldmodulargumenten den Formularhost dieses Feldes. Dessen `setFieldValue` schreibt etwa eine gespeicherte Datei in den Formularwert. Prüfungen, Werte und Übermittlung verbleiben im Formular. Ohne die Eigenschaft blättert die Auswahl im eigenen `options` des Feldes. Das Dateifeld hält die ausgewählten Dateien im Wert (`{name, size, mime, file}`, wobei die Anwendung `File` selbst zusammen mit den Werten übermittelt). |
| `origin` | Objekt | `{}` | — | Texte zur Herkunft eines Feldwerts: `own` als Beschriftung des eigenen Werts (etwa „Eigener Wert für simai.ru“, standardmäßig „Eigener Wert“), `above` benennt die übergeordnete Ebene vor deren Wert (etwa „für alle Websites“, standardmäßig „gemeinsam“), `inherited` benennt einen geerbten Wert dezent (etwa „Wie für alle Websites“; standardmäßig ohne Meldung, nur eigene und gesperrte Werte sind gekennzeichnet) und `locked` erklärt die Sperre (etwa „Auf übergeordneter Ebene gesperrt“). Herkunftstexte am Feld haben Vorrang. |
| `value` | Objekt | `{}` | — | Die Bedeutung der Schlüsselfelder: `{text: "Weitere Informationen", tone: "accent"}`. Das aus dem Code angegeben ist ein erhaltenes Zustand: die Form zeigt es, vergessen Fehler und wird nicht als veränderter angesehen. Das Lesen ist das, was jetzt in den Feldern ist und was bei der Erhaltung verschwindet: das Feld, das durch die Bedingung versteckt ist (`when.visible`), enthält es nicht, aber die Form erinnert sich an seine Bedeutung und sie wird zurückkehren, wenn das Feld wieder angezeigt wird. Ein Wert, den der Mensch nicht gefragt hat, gibt es nicht. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Render-Vorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene CSS-Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine gleichnamige Element-Eigenschaft in camelCase. Beispiel: `icon-start` → `iconStart`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `checkValidity()` | Objekt | Prüft jedes sichtbare Feld und zeigt Fehler wie „Speichern“, ohne das Formular zu senden. Gibt bei gültigen Werten `applied` zurück, sonst `{reason: invalid}`. Der Fokus bleibt unverändert. |
| `reset()` | Objekt | Jedes Feld kehrt ohne Ereignisse in den erhaltenen Zustand zurück; Fehler und Zusammenfassung gehen weg. |
| `refreshFields()` | Objekt | Die Antworten des Feldbesitzer haben sich geändert - die Optionsseite, die Download-Verlauf, das gespeicherte Datei - und die Felder werden neu mit dem getan, was er jetzt antwortet. Wenn der Herausforderung des Feldbesitzer mit dem Versprechen erfüllt, wird die Form selbst neu getan, sobald sie erfüllt ist. |
| `setErrors(args: object)` | Objekt | Antwort der Anwendung beim Absenden: `{Schlüssel: Nachricht}` legt eine Fehlermeldung für jedes benannte Feld fest, bis es geändert wird. Ab zwei Fehlern erhält die Zusammenfassung den Fokus wie nach „Speichern“. Ein leeres Objekt entfernt die Fehler. Das Formular wechselt aus der Ansicht zur Bearbeitung. `{reason: missing}` meldet einen Fehler, wenn kein Schlüssel zu einem angezeigten Feld passt. |
| `saved(args?: object)` | Objekt | Antwort der Anlage auf die Erhaltung, die sie auf sich genommen hat (abgeschafft `submit`): Werte in den Feldern werden erhaltet - `dirty` false, `busy` false, `saved-at` - angegebenen ISO-Zeitraum oder jetzt, in der Zeile des Zustands "Erhaltet in CH:MM"; das aus der Aussicht geöffnete Form wird zur Aussicht zurückgegeben. `{reason: mode}` in Übersicht, bei `apply="instant"` und `apply="answer"`. |
| `confirmLeave()` | Objekt | Die eigene Übertragung der Anlage fragt, bevor sie geht: Anwendung sofort, wenn es keine unbewahrt Änderungen in Form gibt, sonst nach der Frage „Sie gehen ohne Bewahrt?“ - Anwendung mit der Antwort „Nicht bewahrt“ (Feld zurück zu bewahrt), Ablehnung `{reason: stayed}` - mit der Antwort „Halt weiter“. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-form-input` | `{ key: string, value: any }` | Der Mensch hat den Wert des Feldes verändert: seine Schlüssel und neue Bedeutung (`undefined`, wenn das Feld von unschriebenem Text abgelehnt wurde). Es kommt als `sf-form-input`, nicht `input`: die eigenen Ereignisse `input` der Felder gehen durch die Form ohne Veränderung. |
| `sf-form-change` | `{ key: string, value: any }` | Nur bei `apply="instant"`: die Bedeutung des Feldes angewendet (ein für jede Fassung des Feldes): der gewählte Text - wenn das Steuerelement es festlegt (ihr `change`: Abfahrt vom Feld, Enter) oder die Person verlässt das Feld; die Wahl, die Flagge oder die Datei - sofort; nur die Bedeutung, die von der letzten angewandt ist. Es wird als `sf-form-change`, nicht `change` geschickt: die eigenen `change` Felder fließen durch die Form ohne Veränderung. |
| `sf-form-submit` | `{ value: object, inherited: array }` | `apply="submit"` folgt, wenn „Speichern“ oder Enter in einem einzeiligen Feld alle Felder erfolgreich geprüft hat. `value` enthält die Werte aller sichtbaren Felder, nach Schlüssel geordnet. Ausgeblendete Felder fehlen. Ohne Abbruch wird der Wert gespeichert (`dirty` false), und ein aus der Leseansicht geöffnetes Formular kehrt dorthin zurück. Bei Abbruch bleibt es unverändert, bis die Anwendung per `set-errors` oder mit neuem `value` antwortet. Ohne Abbruch steht in der Statuszeile „Gespeichert um HH:MM“ (`saved-at`). Speichert die Anwendung selbst, setzt sie beim Abbruch `busy` und antwortet mit `saved`. |
| `sf-form-answer` | `{ accepted: boolean, value?: object }` | `apply="answer"`: „Senden“ alle Felder richtig (`accepted` true, mit Bedeutung) oder klicken Sie auf „Rücklegung“ (`accepted` false). Es kommt in den Zustand `pending`; der Ergebnis stellt die Anwendung im Verarbeitungsunternehmen oder später: `accepted`, `declined` oder wieder `open`. |
| `sf-form-invalid` | `{ fields: array }` | Absenden oder `checkValidity()` findet ungültige Felder und liefert ihre Schlüssel in Anzeigereihenfolge. Jedes Feld zeigt seinen eigenen Fehler. Ab zwei Fehlern erhält eine Zusammenfassung mit Links zu den Feldern den Fokus. Meldet die Anwendung über `setErrors` einen Fehler für ein ausgeblendetes Feld, nennt die Zusammenfassung dessen Beschriftung ohne Link. Der Fehler blockiert die nächste Übermittlung nicht. |
| `sf-form-cancel` | `{ value: object }` | „Rückweis“: Felder zurück zum gespeicherten Zustand (`value`), Fehler verlassen; das aus der Anzeige geöffnete Form wird in die Anzeige zurückgegeben. |
| `sf-form-reset-field` | `{ key: string, value: any }` | „Gemeinsamen Wert wiederherstellen“ erscheint unter einem Feld mit eigenem Wert. Das Ereignis nennt den Feldschlüssel und den übernommenen Wert der übergeordneten Ebene. Ohne Abbruch setzt das Feld diesen Wert als Benutzeränderung, markiert `dirty` bis zum Speichern und übernimmt ihn bei `apply="instant"` sofort (`change`). Anschließend erhält das Feld den Fokus. Bei Abbruch bleibt es unverändert. |
| `sf-form-leave` | `{ href: string }` | `guard`: Klicken Sie auf eine Link, die von der Seite führt, bis es unbewahrt Änderungen in Form gibt; `href` - wo sie führt. Der Druck wird aufgehoben, bevor jemand anderes hören wird. Wenn nicht abgeschafft wird, fragt das Formular „Wenn nicht gespeichert werden?“ und nach „Nicht speichern“ drückt die Link erneut auf; wenn abgesagt wird, nimmt die Frage eine Anhang (eine Frage oder Aktion `reset` und ihre Übergabe). |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-form>`, Vertrag `smart.form` Version `1.16.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Es liegen keine Vorlagen vor. Weitere Informationen – [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Rolle `form`. Geben Sie möglichst eine Beschriftung oder `aria-label` an. Tab durchläuft die Felder in Anzeigereihenfolge und dann „Speichern“ und „Abbrechen“, in der Leseansicht „Bearbeiten“. Enter in einem einzeiligen Feld sendet das Formular. Bei zwei oder mehr Fehlern erhält die Zusammenfassung den Fokus. Tab erreicht ihre Links, Enter setzt den Fokus ins jeweilige Feld. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/form` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-form` |

## Siehe auch

- [Einstellungen](/de/smart/navigation/settings/) - Regeln des Menüs von Einstellungen anstelle der Form.
- [Formularfelder](/de/guide/components/form-fields/) - Form, die mit den Feldern manuell geschnitten wird.
- [Textfeld](/de/smart/forms/inputs/) - ein Feld, das die Form für eine Zeile zeichnet.
- [Bestätigung](/de/smart/actions/confirm/) - Frage mit Antwort an Ort, ohne Felder.
