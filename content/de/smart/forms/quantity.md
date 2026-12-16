---
title: "Menge"
description: "Erfasst eine Zahl oder ändert sie mit „−“ und „+“ in vorgegebenen Grenzen und Schritten."
---

# Menge

:badge[sf-input-quantity]{value=1.13.2 variant=outline scheme=on-surface size=1/2}

Das Mengenfeld ist für kleine Zahlen gedacht, die sich in Schritten ändern, etwa Artikel im Warenkorb, Gäste oder Einträge pro Seite. Sie können die Zahl eingeben oder „−“ und „+“ verwenden. Die gesetzten Grenzen bleiben dabei wirksam.

Die Variante mit CSS-Klassen für statisches Markup ohne JavaScript beschreibt [Menge](/de/components/forms/quantity/).

## Beispiel

Ändern Sie eine Menge im Warenkorb. Zeilen- und Gesamtsumme werden neu berechnet. Der Lagerbestand ist die Obergrenze; dort ist „+“ deaktiviert. An der Untergrenze wird „−“ zu einem Papierkorb (`removable`): Klicken Sie darauf, verschwindet die Zeile aus dem Warenkorb, und eine Meldung bietet „Rückgängig“ an. Das Protokoll unter dem Beispiel zeigt die Ereignisse.

:::example {id="smart-components/quantity/overview" label="Warenkorb" preview=sandbox log_console=true log_open=false}
:::

Geben Sie Beschriftung, Formularnamen und Grenzen an:

```html
<sf-input-quantity label="Gäste" name="guests" value="2" min="1" max="8"></sf-input-quantity>
```

## Wann das Feld passt

- **Kleine ganze Zahlen mit schrittweiser Änderung:** Artikelmengen, Gäste, Plätze oder Einträge pro Seite.
- **Zahlen mit bekannten Grenzen**: von 1 bis zum Rest im Lager, von 5 bis 100.

## Wann ein anderes Feld passt

- ** Geldsumme, Länge, Gewicht des Käufers** - die Zahl wird als Ganzes gedruckt, die Button nur stören: [Textfeld](/de/smart/forms/inputs/#werttyp) mit `input-type="number"`.
- **Wert auf der Skala, die wichtiger ist, als zu sehen, als zu erwerben**: Lärm, Preisbereich - [Bereichsschieberegler](/de/smart/forms/range-slider/).
- **Aus mehreren bekannten Werte** [Optionsfelder](/de/smart/forms/radio/).

## Häufige Aufgaben

### Hilfe an der Beschriftung

`help` • [Referenz](#attribute)

`help` setzt ein „?“ hinter die Beschriftung, das beim Anklicken weitere Informationen öffnet. Die Zeile bleibt gleich hoch. Der zugängliche Name lautet „Details: Stückzahl pro Packung“. `hint` erscheint immer unter dem Feld.

:::example {id="smart-components/quantity/help" label="Hilfe an der Beschriftung"}
:::

### Grenzen und Schrittweite

`min`, `max`, `step`, `page-step` • nach Standard `step="1"` • [Referenz](#attribute)

Die Grenzen lassen nicht über die zulässige hinaus: die eingegebenen Zahl wird in der Ausland zu ihr gezogen. Schritt - wie viel die Bedeutung "−", "+" und die Schildkröte ändern, `page-step` - die Tasten `PageUp` und `PageDown` (nach Standard zehn Schritte).

:::example {id="smart-components/quantity/bounds" label="Schrittweite und Jahr"}
:::

`grouping="false"` schreibt die Zahlen im Verlauf, ohne einen Teiler von Tausenden, - für das Jahr oder den Code, wie in dem zweiten Feld.

### Dezimalzahl

`step`, `precision` • [Referenz](#attribute)

Die Zahl der Zeichen nach der Ziffer wird aus dem Schritt genommen: bei `0.25` ihrer zweiten `precision`2 §2 legt es deutlich fest.

:::example {id="smart-components/quantity/decimals" label="Gewicht und Schrittweite"}
:::

`value` geschrieben mit einem Punkt (`2.5`); im Feld die Zahl nach den Regeln der Sprache angezeigt Seite - auf der russischen Seite mit einem Zähne und einem Teiler tausend.

### Geerbter Wert

`inherited-value`, `inherited-text`, `reset-label` • [Referenz](#attribute)

Die Erbewertung wirkt, solange das Feld nicht hat, zum Beispiel die Wert der Elternteil. Es wird in einem leeren Feld mit dem Farbzeichen "Erbewertung" sichtbar, aber nicht mit der Form. Stellen Sie Ihre Zahl und drücken Sie den Entfernung-Taste - das Feld wird zu dem Erbe zurückkehren.

:::example {id="smart-components/quantity/inherited" label="Einträge pro Seite"}
:::

## Aussehen

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

Größe stellt ein Feld in eine Zeile mit den Tasten und anderen Feldern: ein Feld jeder Größe der gleichen Höhe mit einem Tasten der gleichen Größe.

:::example {id="smart-components/quantity/sizes" label="Größen"}
:::

Das Feld gibt eine Seite die Breite: In den Beispielen auf dieser Seite ist es nach der Zahl, nicht nach der ganzen Spalte.

## Zustände

### Grenzwert erreicht

`min`, `max` • [Referenz](#attribute)

An der Grenze ist der Knopf auf ihre Seite nicht erreichbar: weiter geht es nirgendwohin.

:::example {id="smart-components/quantity/state-bound" label="Ober- und Untergrenzen"}
:::

### Schreibgeschützt

`readonly` • [Referenz](#attribute)

Der Wert ist sichtbar und verschwindet mit der Form, aber die Tasten und Tasten ändern ihn nicht.

:::example {id="smart-components/quantity/state-readonly" label="Schreibgeschützt"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

Der Wert ist sichtbar, aber er ändert sich nicht und verschwindet nicht mit der Form.

:::example {id="smart-components/quantity/state-disabled" label="Deaktiviertes Feld"}
:::

### Fehler

`invalid`, `error-message` • [Referenz](#attribute)

Ein Fehler zeigt, dass die Zahl nicht passt, obwohl es in den Grenzen des Feldes ist: zum Beispiel, auf dem Lager weniger als verlangt. Die Nachricht steht an der Stelle der Erklärung, das Feld erhält `aria-invalid`.

:::example {id="smart-components/quantity/state-error" label="Mehr als auf Lager"}
:::

## Steuerung per Code

### Wert und Ereignisse

`value` • [Referenz](#ereignisse)

Die Eigenschaft `value` gibt eine Zahl oder `null` zurück.

| Ereignis | Auslöser |
|:---|:---|
| `input` | Wert verändert: bei der Einführung - wenn Text als eine andere Zahl gelesen wird, auf einem Button oder Tastatur - in jedem Schritt |
| `change` | Wert ist erhalten: nach Eingabe (nach `Enter` oder Abzug aus dem Feld), ein einziges Mal auf die ganze Behaltung der Schaltfläche oder auf das Tastendruck |
| `sf-field-reset` | Der Mensch hat einen Abzug zu einem vererbten Wert gedrückt. |

`detail` der Ereignisse `input` und `change` enthält `value`, `text`, `name` und `source` für die Quelle der Änderung. Das Protokoll unter [Beispiel:](#beispiel) zeigt die Ereignisse.

```js
const guests = document.querySelector('sf-input-quantity[name="guests"]');
guests.addEventListener('change', (event) => {
  updateTotal(event.detail.value);
});
```

`setValue()`, `clear()`, `stepUp()` und `stepDown()` ändern die Zahl aus dem Code ohne Ereignisse; `setError()` zeigt oder entfernt einen Fehler.

## Barrierefreiheit

- Das Feld - `spinbutton` mit `aria-valuenow`, `aria-valuemin`, `aria-valuemax` und `aria-valuetext` in Form der Sprache der Seite; es nennt `label` oder `aria-label`. In der Koffer aus dem Beispiel ist keine Beschriftung, daher nennt jedes Feld Waren über `aria-label`.
- `↑` und `↓` ändern den Wert in Schritt, `PageUp` und `PageDown` - in zehn Schritte, `Home` und `End` übertragen die Grenzen, `Enter` bewahrt die Einführung, `Escape` annulliert sie.
- „−“ und „+“ sind echte Buttonen mit den Namen „Verringerung des Wertes“ und „Vergrößung des Wertes“; die Namen ändern `decrement-label` und `increment-label`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `name` | Zeichenfolge | leer | — | Name in Form: versteckte Eingabe sendet einen Wert mit einem Punkt und ohne Trennungen (`2567.50`), was auch immer im Feld sichtbar ist. |
| `label` | Zeichenfolge | leer | — | Beschriftung oberhalb des Felds, zugleich zugänglicher Name für die Rolle spinbutton. Der Slot `label` nimmt Markup anstelle einer Zeichenfolge entgegen. |
| `hint` | Zeichenfolge | leer | — | Erläuterung unter dem Feld; der Slott `hint` nimmt die Kennzeichnung statt der Zeile an. |
| `help` | Zeichenfolge | leer | — | Erläuterung hinter „?“ (sf-help-mark, Darstellung C133) am Beschriftungstext (C153 (8)), eine Textstufe kleiner als der Wert. Die Höhe der Beschriftungszeile bleibt gleich. Der zugängliche Name nennt das Thema („Details: &lt;Beschriftung&gt;“). Ohne Angabe erscheint kein Symbol. |
| `placeholder` | Zeichenfolge | leer | — | Siehst du es in einem leeren Feld? |
| `min` | Zahl | — | — | Die niedrige Grenze: auf der „−“ wird ausgeschaltet, Home wird zu ihr übertragen, die eingegebenen Mindestwert bei Bestätigung bleibt und wird durch Fehlerfeld angezeigt. Leere - keine Grenzen; ohne Grenze oder mit einer Grenze unter Null kann ein Mins eingegeben werden. |
| `max` | Zahl | — | — | Die obere Grenze: „+“ ist nicht verfügbar, End geht zu ihr, die eingegebenen Werte über sie, wenn sie beibehalten wird, fallen zu ihr. |
| `step` | Zahl | `1` | — | Wie viele Werte ändern sich „−“, „+“, ArrowUp und ArrowDown. Eine positive Zahl; alles andere gilt als 1. Seine Zeichen nach dem Schnitt sind die Feldzeichen, wenn `precision` nicht anders angibt. |
| `page-step` | Zahl | — | — | Wie viel PageUp und PageDown ändern, die leere - zehn Schritte. |
| `precision` | Ganzzahl | — | von 0; bis 20 | Die Zeichen nach dem Schnitt sind sichtbar und gespeichert; leer - aus `step` (in 0.25 von ihnen zwei). |
| `grouping` | Ja/Nein | ja | — | Es teilt Tausende nach den Sprache-Regeln der Seite („2 567“); `grouping="false"` schreibt die Zahlen in Folge - für das Jahr oder Code. |
| `appearance` | Zeichenfolge | `bordered` | `bordered`, `filled` | Feldarten wie `appearance` bei sf-input (C283): `bordered`, nach Vorabgabe - ein Feld mit einem Rahmen; `filled` - eine Füllung des Containeres ohne Rahmen und mit einer unteren Linie, wie sf-input--filled und Klasse sf-quantity--filled. |
| `steppers` | Zeichenfolge | `sides` | `sides`, `none` | Art (Besitzerentscheidung C53): `sides` legt „−“ und „+“ auf beiden Seiten des Zahlen - für eine Menge, die sich in mehreren Schritten ändert (Kasten, Gäste, Aufzeichnungen auf der Seite); `none` - ein einfaches Zahllfeld für die genaue Wert (Jahre, Gewicht, Preis), Schildkröten, PageUp/PageDown und Home/End ändern es weiterhin Schritt für Schritt. |
| `unit` | Zeichenfolge | leer | — | Die Einheit nach dem Zahlen im Feld, die in einer vertieften Farbe („kg“, „%“, „₽“); der Zähler (spinbutton) spricht es zusammen mit dem Wert („2,5 kg“). |
| `digits` | Ganzzahl | — | Von 1 bis 20 | Wenn eine leere Zahl die längste von min, max, Wert und vererbte Werte mit zehn Zeichen des Feldes ist, nicht weniger als 2, und ohne max - 6. Feld in einer Kolonne, geben Sie eine Zahl, damit die Kolonne gleich ist. |
| `locale` | Zeichenfolge | leer | — | Die Sprache, in der die Zahl gelesen und geschrieben wird; wenn nicht angegeben - die Sprache der Seite (`lang`), so auf der russischen Seite der zehndeckende Teiler - die Spitze. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Die Größe des Feldes wie bei sf-input (1/3, 1/2, 1, 2, 3): Rahmen, „−“/„+“ und die Zahl einer Größe. |
| `width` | Zeichenfolge | leer | Leerzeichen, `short`, `medium`, `long` | Passt die Feldbreite an den erwarteten Wert an. `short` entspricht 20 Zeichen auf der Breitenskala (`--sf-field--width-short`; Datum, Zahl, Code), `medium` entspricht 28 Zeichen (Name, Telefon), `long` 44 Zeichen (Pfad, E-Mail, Adresse). Das Feld überschreitet weder diese noch die Containerbreite. Die Zeichenbreite folgt Schriftgröße, Dichte und Bildschirmtyp: bei Schriftgröße 16 sind es 160 / 224 / 352 px, in kompakter Dichte und auf dem Smartphone 140 / 196 / 308 px. Leer (Standard) bedeutet die volle Containerbreite. |
| `required` | Ja/Nein | nein | — | Das Feld muss eine Zahl haben: Das Feld muss es sein, also wird das Formular nicht weitergehen, solange es leer ist. |
| `disabled` | Ja/Nein | nein | — | Das ist sichtbar, aber es ändert sich nicht: Feld und beide Tasten sind nicht zugänglich, versteckte Eingabe wird nicht gesendet. |
| `readonly` | Ja/Nein | nein | — | Das ist sichtbar, aber es ändert sich nicht: das Feld ist nur zum Lesen, die Tasten sind nicht verfügbar, die Tasten ändern nicht den Wert. |
| `invalid` | Ja/Nein | nein | — | Fehlerzustand: Ende und Nachricht sind in der Farbe des Fehlers gefärbt, bei aria-invalid. |
| `error-message` | Zeichenfolge | leer | — | Fehler, der statt der Erklärung sichtbar ist, solange das Feld mit einem Fehler ist; der Slot `error` nimmt die Kennzeichnung statt der Zeile an. |
| `decrement-label` | Zeichenfolge | — | — | Der Name „−“ ist verfügbar. Wenn nicht angegeben, wird der Name in der Sprache der Seite („Verringerung des Wertes“, „Decrease value“). |
| `increment-label` | Zeichenfolge | — | — | Der Name „+“ ist verfügbar. Wenn nicht angegeben, in der Sprache der Seite („Erhöhen Sie den Wert“, „Increase value“). |
| `removable` | Ja/Nein | nein | — | Abholungsmodus für die Runde der Koffer: Auf der unteren Grenze „−“ wird eine Koffer in derselben Button und gleicher graues Farbe, in Tab-Rade; Drücken Sie auf sie oder geben Sie „0“ und Enter, wenn 0 unter `min`, sendet die abgesagt Ereignis `sf-input-quantity-remove` (in `detail` - `{value, name, source}`, siehe. „Eventen“ Die „−“ wird auf der Grenze gestoppt: Die Entfernung erfordert einen neuen Druck. Das Feld entfernt sich nie selbst: die Seite entfernt die Zeile und bietet „Zurück“. Die unteren Grenze ist erforderlich; nach Standard ausgeschaltet. |
| `remove-label` | Zeichenfolge | — | — | Der Name der Koffer ist in Entfernung (C122) und keine Einstellungen auf der Seite („Entfernen“, „Remove“); die Koffer des Laden steht mit dem Schrift „Entfernen aus der Koffer“. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name der Rolle spinbutton ohne sichtbare interne Beschriftung. Formulare, die über die Feldrenderer eine Beschriftung neben dem Feld ausgeben, können es benennen, ohne eine zweite Beschriftung anzuzeigen. |
| `value` | Zeichenfolge | leer | — | Die Zahl im Feld mit einem Punkt (`2567.5`); leer - keine Zahlen. die Eigenschaft kehrt die Zahl oder null zurück und erhält die Zahl, die Text der Zahl oder null. Umgeben an die Zeichen des Feldes. |
| `inherited-value` | Zeichenfolge | leer | — | Die Bedeutung, zu der das Feld zurückkehrt, bis es keine Zahl hat, ist die Standardwert aus der Elterninstellung. In einem leeren Feld ist die Farbe der Anzeige mit dem Etikett "erbe" sichtbar, niemals als Bedeutung: die Bedeutung der Form bleibt leer. Wenn das Feld seine Zahl hat, kehrt die Abschiebebuch zurück. |
| `inherited-text` | Zeichenfolge | leer | — | Das Wort der Zeichnung, die während der Erbewertung angezeigt wird. Wenn nicht angegeben - in der Sprache der Seite („Erbewertung“, „Inherited“). |
| `reset-label` | Zeichenfolge | leer | — | Der benutzerdefinierte Name des Buttons, der das Feld zur vererbten Wert zurückgibt. Wenn nicht angegeben, in der Sprache der Seite („Return to inherited“, „Reset to inherited“). |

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
| `clear()` | Objekt | Das gleiche wie setValue (null) - das gleiche wie ein Tag. |
| `stepUp(args?: object)` | Objekt | Erhöht den Wert innerhalb der Grenzen um `count` Schritte (Standard 1), ohne Ereignisse auszulösen. Gibt das Element zurück. |
| `stepDown(args?: object)` | Objekt | Verringert den Wert auf `count` Schritte (nach Standard 1) innerhalb der Grenzen. Ereignisse nicht senden. |
| `setError(args: object)` | Objekt | Er zeigt die Fehlermeldung und den Fehlerzustand an oder löscht sie beide mit leeren Nachrichten. Er schreibt die Fehlermeldung und den invalid auf. Er stellt das Tag zurück. |
| `setValue(value: number\|string\|null)` | Objekt | Es gibt eine Zahl aus dem Code: eine Zahl, ein Text von einer Nummer mit einem Punkt oder null - keine Bedeutung. Es dreht sich um die Zeichen des Feldes, aber nicht auf die Grenzen. Ereignisse senden nicht: eine Bedeutung aus dem Code ist keine Änderung. Es gibt einen Tag zurück. |
| `resetToInherited()` | Ja/Nein | Gibt das Feld wie eine Abgabe-Taste zurück, zuerst sf-field-reset (abgeschafft), dann input und change. Gibt zurück, ob es abgeschafft wurde. |
| `getInputElement()` | Objekt oder leer | Gibt das Spinbutton- oder null-Textfeld bis zum Abzug zurück. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | Wert gespeichert: einmal für jede von einem Menschen gemacht Änderung - Speichern des eingegebenen Text (Enter oder Abwärtsfeld), Drücken der Button (ein auf alle Halt), Tastatur, Entfernen. Eine Speicherung, die nur den Text neu schreibt, sendet keine Ereignisse. |
| `input` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | Die Bedeutung bewegt sich: bei der Einführung - jedes Mal, wenn der Text als eine andere Zahl gelesen wird; bei jedem Schritt ein Button oder eine Schaltfläche; vor jeder Änderung, deren Wert noch nicht gemeldet wurde. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | Die Person wählt „Geerbte Farbe wiederherstellen“. Dieses Ereignis ist allen solchen Feldern gemeinsam. Ein Formular empfängt sie und unterscheidet die Felder anhand von `detail.tag`. Das Ereignis kommt vor dem Leeren. `preventDefault()` erhält den Wert. Andernfalls leert sich das Feld, löst das reguläre `change` aus, zeigt den geerbten Wert und erhält den Fokus. |
| `sf-input-quantity-remove` | `{ value: number, name: string, source: "button" \| "typing" }` | C122 zu Beforderung, die Zeile, die das Feld betrachtet, in der Entfernung zu entfernen: Sie drücken den Korb oder geben Sie "0" und Enter bestätigt. Das Feld selbst ändert nichts; die Linie entfernt die Seite. Wenn nach dem eingegebenen 0 die Anfrage nicht abgesagt wurde, wird die Einführung abgelehnt; wenn abgesagt wurde, wird die 0 als eine Zahl außerhalb der Grenze angenommen (sie bleibt mit einem Fehler). |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-quantity>`, Vertrag `smart.input-quantity` Version `1.13.2` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Liest sich als Zahlenfeld; eine Beschriftung oder `aria-label` erforderlich; mit der Tastatur: `Tab`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`, `Enter`, `Esc`. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/input-quantity` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-input-quantity` |

## Siehe auch

- [Bereichsschieberegler](/de/smart/forms/range-slider/) ist die Wert, die nach der Skala ausgewählt wird.
- [Textfeld](/de/smart/forms/inputs/) ist eine freiwillige Zahl ohne Knochen.
- [Anzahl der Klassen](/de/components/forms/quantity/) zeigt dasselbe Feld in statischem Markup.
- Rezepte: [Die Auftragsabwicklung](/de/recipes/edit/checkout/)
