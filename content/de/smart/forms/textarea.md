---
title: "Mehrzeiliges Textfeld"
description: "Erfasst mehrzeilige Kommentare, Beschreibungen und Rückmeldungen mit Beschriftung, Hinweis und Fehlertext."
---

# Mehrzeiliges Textfeld

:badge[sf-input-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.14.0]{variant=outline scheme=on-surface size=1/2}

Das mehrzeilige Textfeld erfasst freie Kommentare, Aufgabenbeschreibungen, Rückmeldungen oder Nachrichten. Beschriftung, Hinweis und Fehlertext funktionieren wie beim [Textfeld](/de/smart/forms/inputs/).

Die Variante mit CSS-Klassen für statisches Markup ohne JavaScript beschreibt [Mehrzeiliges Textfeld](/de/components/forms/textarea/).

## Beispiel

Füllen Sie die Anfrage aus und wählen Sie „Senden“. Eine zu kurze Beschreibung löst einen Fehler aus. Ergänzen Sie den Text und verlassen Sie das Feld, um den Fehler zu beheben. Unter dem Beispiel stehen die Ereignisse und gesendeten Werte.

:::example {id="smart-components/textarea/overview" label="Anfrage" preview=sandbox log_console=true log_open=false}
:::

Geben Sie die Beschriftung und den Namen für das Formular an:

```html
<sf-input-textarea label="Was ist passiert?" name="details" rows="4"></sf-input-textarea>
```

## Wann das Feld passt

- **Freier Text länger als eine Zeile**: Kommentar, Beschreibung, Rückschlag, Begleitbrief.
- ** Die Einladungsrate der Nachricht**, die nach dem Text wächst, ist `flush` in seinem Block, siehe [Eingabezeile für Nachrichten](#eingabezeile-für-nachrichten).

## Wann ein anderes Feld passt

- * Bedeutung in einer Zeile: Name, Post, Thema - [Textfeld](/de/smart/forms/inputs/).
- **Text mit Titeln, Listen und Links** [Formatierter Text](/de/smart/forms/rich-text/).

## Häufige Aufgaben

### Hilfe an der Beschriftung

`help` • [Referenz](#attribute)

`help` setzt ein „?“ hinter die Beschriftung, das beim Anklicken weitere Informationen öffnet. Die Zeile bleibt gleich hoch. Der zugängliche Name lautet „Details: Hinweis für den Lieferdienst“. `hint` erscheint immer unter dem Feld.

:::example {id="smart-components/textarea/help" label="Hilfe an der Beschriftung"}
:::

### Textlänge

`maxlength`, `counter`, `minlength` • [Referenz](#attribute)

Mit `maxlength` erscheint ein Zeichenzählger, wenn der Text 80 Prozent der Grenze erreicht hat. Über die Grenze werden der Zähler und das Rahmen die Farben des Fehlers, und die Form wird nicht gesendet, aber der Text wird nicht geschnitten: der Mensch entscheidet selbst, was er entfernen soll. `counter` zeigt der Zähler immer. Kurz `minlength` die Form wird auch nicht gesendet. Nennen Sie die Beschränkung in der Hinweisung, wie in [Beispiel:](#beispiel): der Mensch muss sie vor dem Fehler wissen.

:::example {id="smart-components/textarea/counter" label="Zeichenzähler"}
:::

### Automatische Höhe

`auto-grow`, `min-rows`, `max-rows` • nach Standard von `3` bis `10` der Zeilen • [Referenz](#attribute)

Das Feld wächst zusammen mit dem Text: von drei Zeilen bis zu zehn, weiterhin wird in den Text geschwollen und beim Entfernen des Textes reduziert. Andere Grenzen stellen `min-rows` und `max-rows`. Drucken Sie in das erste Feld mehrere Zeilen.

:::example {id="smart-components/textarea/auto-grow" label="Automatische Höhe" preview=inline}
:::

Eine Linie ist die Höhe des Textfeldes und der Button der gleichen Größe. `Enter` übertragen die Linie: Absendung nach `Enter` - das Verhalten des Chat-Fensters, nicht das Feld.

### Code und technischer Text

`spell-check`, `wrap` • [Referenz](#attribute)

Schalten Sie die Rechtschreibung für Code, Adressen und Dienstdateien aus: `spell-check="false"` `wrap="hard"` sendet auch die Streckenübertragung, die das Feld in seiner Breite gezeichnet hat.

:::example {id="smart-components/textarea/code" label="Konfigurationsdatei ohne Rechtschreibprüfung"}
:::

### Eingabezeile für Nachrichten

`appearance="flush"` • [Referenz](#attribute)

Ein Feld ohne Rahmen wird in einen gemeinsamen Block mit einem Ausleiter eingebettet: Rahmen, Hintergrund und Fokusbildung zeichnen den Block, und das Feld nimmt seine ganze Breite ein und wächst nach Text.

:::example {id="smart-components/textarea/flush" label="Nachrichteneingabe"}
:::

Beispielblock - seine Seite-Bild: ein Feld in der Schaltfläche, die eine freie Breite erfasst, und die Button neben. Fokusblock zeigt, wenn die Fokus innerhalb davon, - das Feld selbst das Fokus-Frame nicht zeichnet. Nennen Sie das Feld durch `label` oder `aria-label`, wie im Beispiel.

### Geerbter Wert

`inherited-value`, `inherited-text`, `reset-label` • [Referenz](#attribute)

Ohne eigenen Text greift der geerbte Text, etwa eine Signatur aus den Websiteeinstellungen oder Text aus dem übergeordneten Abschnitt. Er erscheint im leeren Feld als Hinweis mit „Geerbt“ und wird nicht mit dem Formular übermittelt. Geben Sie eine eigene Signatur ein und setzen Sie das Feld zurück, um den geerbten Text wieder anzuzeigen.

:::example {id="smart-components/textarea/inherited" label="Beschriftung" preview=sandbox log_console=true log_open=false}
:::

## Aussehen

### Ansicht

`appearance` • Standardwert: `bordered` • [Referenz](#attribute)

Feld mit Rahmen - Standard-Show. Schleim - nur für die Suche und Filter über der Tabelle; wenn was zu nehmen - in der Leitlinie [Formen: Hintergrund und Gruppenordnung](/de/guide/colour/forms/#die-passende-feldvariante-wählen).

:::example {id="smart-components/textarea/appearance" label="Varianten" preview=inline}
:::

| Wert | Wann das Feld passt |
|:---|:---|
| `bordered` | Jede Form, wo immer - der Blick nach dem Vorstand |
| `filled` | nur die Suche und Filter über einem Tabelle oder einer Liste, in einem weißen Platz; mit einem Rahmen in einer Form nicht mischen |
| `flush` | Feld innerhalb seines Blocks, z.B. [Die Zeilen der Eingabe der Nachricht](#eingabezeile-für-nachrichten) |

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

Nehmen Sie die gleiche Größe wie bei anderen Formbändern: Rückschnitte und Text des Feldes passen mit einem Textfeld der gleichen Größe zusammen.

:::example {id="smart-components/textarea/sizes" label="Größen" preview=inline}
:::

### Höhe

`rows` • Standardwert: `3` • [Referenz](#attribute)

`rows` ohne `auto-grow` stellt eine konstante Höhe: zwei Zeilen sind kurz, sechs - detailliert; der lange Text wird in den Innenraum dreht. `resize` fügt dem Feld eine Handschirm hinzu, die vertikal ausstreckt wird; auf der Sensor-Screene gibt es keine Handschirm.

:::example {id="smart-components/textarea/rows" label="Zwei und sechs Zeilen" preview=inline}
:::

## Zustände

### Deaktiviert

`disabled` • [Referenz](#attribute)

Das nicht verfügbare Feld kann nicht geändert werden, und es wird nicht mit der Form verschwinden.

:::example {id="smart-components/textarea/state-disabled" label="Deaktiviertes Feld"}
:::

### Schreibgeschützt

`readonly` • [Referenz](#attribute)

Der Text kann nur zum Lesen ausgezeichnet und kopiert werden, und er geht mit dem Formular.

:::example {id="smart-components/textarea/state-readonly" label="Schreibgeschützt"}
:::

### Fehler

`invalid`, `error-message` • [Referenz](#attribute)

Eine Fehlermeldung zeigt Korrekturbedarf an. Sie erscheint anstelle des Hinweises und ist dem Feld zugeordnet. Wie bei [Beispiel:](#beispiel) setzt und entfernt die Seite den Fehler.

:::example {id="smart-components/textarea/state-error" label="Feld mit Fehler"}
:::

## Steuerung per Code

### Wert und Ereignisse

`value` • [Referenz](#ereignisse)

`<sf-input-textarea>` enthält ein natives `<textarea>` mit `name`. Der Text steht damit in `FormData` und in den gesendeten Formulardaten. Der Browser prüft `required` und die Länge vor dem Absenden. Die Eigenschaft `value` des Elements liest und setzt den aktuellen Text.

| Ereignis | Auslöser |
|:---|:---|
| `input` | bei jeder Änderung des Textes |
| `change` | Text angenommen: Mensch ist aus dem veränderten Feld gegangen |
| `sf-field-reset` | Der Mensch drückte den Abzug auf den vererbten Text |

`input` und `change` steigen vom Feld über `<sf-input-textarea>` auf. Sie haben kein `detail`. Lesen Sie den Text aus `event.target.value`. Das Protokoll unter [Beispiel:](#beispiel) zeigt die Ereignisse.

```js
const details = document.querySelector('sf-input-textarea[name="details"]');
details.addEventListener('change', (event) => {
  saveDraft(event.target.value);
});
details.focus();
```

`focus()` auf `<sf-input-textarea>` selbst übersetzt Fokus in das Feld - die Suche nach `<textarea>` nicht erforderlich.

## Barrierefreiheit

- Stellen Sie einen sichtbaren Beschriftung in `label`: es ist mit dem Feld verbunden und gibt ihm einen Namen. Ein `placeholder` nennt keinen Namen; ohne sichtbare Beschriftung geben Sie `aria-label`.
- Hinweis und Meldung über einen Fehler sind mit dem Feld über `aria-describedby` verbunden; bei `invalid` erhält das Feld `aria-invalid` und `aria-errormessage`.
- Das Feld ist die gewöhnliche Stopp `Tab`; `Enter` trägt eine Linie und sendet keine Form.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Der Grad der Feldgröße wie bei sf-input (1/3, 1/2, 1, 2, 3): Textgröße, Seitenabschnitte und Höhe einer Linie - wie bei sf-input derselben Größe. |
| `width` | Zeichenfolge | leer | Leerzeichen, `short`, `medium`, `long` | Passt die Feldbreite an den erwarteten Wert an. `short` entspricht 20 Zeichen auf der Breitenskala (`--sf-field--width-short`; Datum, Zahl, Code), `medium` entspricht 28 Zeichen (Name, Telefon), `long` 44 Zeichen (Pfad, E-Mail, Adresse). Das Feld überschreitet weder diese noch die Containerbreite. Die Zeichenbreite folgt Schriftgröße, Dichte und Bildschirmtyp: bei Schriftgröße 16 sind es 160 / 224 / 352 px, in kompakter Dichte und auf dem Smartphone 140 / 196 / 308 px. Leer (Standard) bedeutet die volle Containerbreite. |
| `appearance` | Zeichenfolge | `bordered` | `bordered`, `filled`, `flush` | Feldtyp: Block mit einem Rahmen, mit einer Füllung oder `flush` - ohne seinen Block, innerhalb des Komponentenelementes, das selbst den Block und Fokus zeichnet. |
| `label` | Zeichenfolge | leer | — | Sichtbare Beschriftung oberhalb des Felds. Sie dient auch als zugänglicher Name. Ohne sichtbare Beschriftung setzen Sie `aria-label`. |
| `required` | Ja/Nein | nein | — | Das Feld muss gefüllt sein: bei der Beschriftung ist die Verpflichtung, bei dem Feld - die Einschränkung `required`. |
| `placeholder` | Zeichenfolge | leer | — | Beispiel im leeren Feld in zurückhaltender Farbe. Es verschwindet beim Tippen und ersetzt die Beschriftung nicht. |
| `autocomplete` | Zeichenfolge | leer | — | Autoverfüllungs-Anzeige für den Browser, wie `autocomplete` (email, tel, current-password, off). |
| `inputmode` | Zeichenfolge | leer | * Leere, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Welche Tastatur wird das Telefon wie `inputmode` des Browsers (numeric, decimal, tel, email, url, search) öffnen. |
| `minlength` | Zahl | — | — | Die geringste Anzahl von Zeichen, wie `minlength` des Browsers; der kürzere Text ist falsch. |
| `maxlength` | Zahl | — | — | Wie viele Zeichen sollte der Text am höchsten haben? Der Zähler wird von 80 Prozent der Grenze angezeigt; außerhalb des Zählers und des Rahmens wird die Farbe des Fehlers genommen, das Feld wird falsch (too-long) und die Form wird nicht gesendet. Der Text wird nie geschnitten, wie eine System-Maxlength würde. |
| `counter` | Ja/Nein | nein | — | Mit maxlength: Die Zähler werden immer angezeigt, nicht nur bei 80% der Grenze. |
| `spell-check` | Ja/Nein | ja | — | Überprüft der Browser die Rechtschreibung wie `spellcheck`. |
| `wrap` | Zeichenfolge | `soft` | `soft`, `hard` | Wie der Text geschickt wird: `soft` - wie er erfasst; `hard` - auch mit den Übertragungen der Zeilen, die das Feld in seiner Breite wie `wrap` des Browsers zu entwerfen. |
| `text` | Zeichenfolge | `plain` | `plain`, `code` | Welches Text im Feld. plain - Wörter. code - ein Stück von Code oder Einstellungen (Schrift des Rechners, robots.txt, JSON): ein Single-Schiff Text System, ohne die Orphographie und Auto-Austausch zu überprüfen, Zeilen wie gesammelt - ohne Transfer, das Feld wird an der Seite ins Inneren dreht. Es ist kein Code-Editor: ohne Unterlicht und Hinweise. |
| `hint` | Zeichenfolge | leer | — | Eine Hinweislinie unter dem Feld; bei einem Fehler an seiner Stelle eine Fehlermeldung. |
| `help` | Zeichenfolge | leer | — | Erläuterung hinter „?“ (sf-help-mark, Darstellung C133) am Beschriftungstext (C153 (8)), eine Textstufe kleiner als der Wert. Die Höhe der Beschriftungszeile bleibt gleich. Der zugängliche Name nennt das Thema („Details: &lt;Beschriftung&gt;“). Ohne Angabe erscheint kein Symbol. |
| `name` | Zeichenfolge | leer | — | Name, unter dem die Bedeutung mit dem Formular wie `name` des Browsers verschwindet. |
| `rows` | Zahl | `3` | — | Wie viele Zeilen zeigen ein Feld mit konstanten Höhen; längerer Text dreht sich in. Ohne Auto-Grow bestimmt die Höhe (das Feld wächst nicht); mit Auto-Grow - die geringste Anzahl von Zeilen, wenn nicht Min-Rows angegeben. |
| `auto-grow` | Ja/Nein | ja | — | Das Feld wird unter Text zwischen min-rows und max-rows angepasst und nach max-rows nach innen durchgedreht (das Formbild wächst von 3 bis 10 Zeilen). Wenn nicht auto-grow="false" angegeben ist, sind keine rows ohne auto-grow (beständige Höhe) und das Feld ist nicht fest (dann gibt das Größe den Komponenten an: das Feld wächst nur mit auto-grow, von 1 Zeile und ohne Grenze, wenn min-rows und max-rows nicht anders sagen). CSS field-sizing dort, wo es ist, ist sonst das Skript. |
| `min-rows` | Zahl | `3` | — | Die geringste Anzahl der Zeilen des Wachstumsfeldes: nicht angegeben - Röhren, wenn angegeben, sonst 3 (in dem Feld der Schaltfläche - 1). Eine Zeile - die Höhe des Eingangsfeldes der gleichen Größe. |
| `max-rows` | Zahl | `10` | — | Wie viele Zeilen am meisten zeigt das Wachstumfeld vor dem Start der Schwingung in: nicht angegeben - 10 (das Feld hat keine Grenzen); weniger Min-rows wird Min-rows. |
| `resize` | Ja/Nein | nein | — | Zeichnet den Browserhalter für die Änderung der Höhe bei einem Feld mit einer ständigen Höhe (rows oder auto-grow="false"). Standardmäßig ausgeschaltet; auf dem Touchscreen wird nie gezeichnet, das wachsende Feld nicht. |
| `disabled` | Ja/Nein | nein | — | Das Feld nimmt keine Einführung und keine Ausrichtung an und verlässt sich nicht mit der Form; es sieht unzugänglich aus. |
| `readonly` | Ja/Nein | nein | — | Der Wert kann gelesen, ausgezeichnet und kopiert werden, aber nicht geändert werden; er verschwindet mit der Form. |
| `invalid` | Ja/Nein | nein | — | Kennzeichnet den Wert als falsch: Fehlerrahmen, `aria-invalid` bei Feld und `error-message` unter ihm. |
| `error-message` | Zeichenfolge | leer | — | Text unter dem Feld, bis die Bedeutung falsch ist, Farbe der Fehler statt der Hinweise; für Hilfstechnologie - eine Meldung von Fehlerfeld. |
| `mask` | Ja/Nein | nein | — | Einleitungsmaske: Die Aufstellung hält `mask-pattern` (oder `mask-options`), die ständigen Symbole wird von der Maske gezeichnet. |
| `mask-pattern` | Zeichenfolge | leer | — | Maske mit aktivem `mask`: `0` steht für eine Ziffer, `a` für einen Buchstaben, `*` für ein beliebiges Zeichen, `{...}` für einen festen Teil des Werts, `[ ]` für den optionalen Rest und `\` für die Maskierung des Folgezeichens. Andere Zeichen werden lediglich angezeigt. Beispiel: `+{7} (000) 000-00-00`. |
| `mask-options` | Zeichenfolge | leer | — | Die vollständige Maske in JSON - so dass es nicht `mask-pattern` ausdrücken; wichtiger `mask-pattern`. |
| `value` | Zeichenfolge | leer | — | Der aktuelle Text. Wenn die Seite ihn schreibt, steuert er das Feld; die Eigenschaft `value` liest das eingegrafte. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name direkt am Feld, wenn keine sichtbare Beschriftung vorhanden ist. Eine sichtbare Beschriftung hat Vorrang. |
| `aria-labelledby` | Zeichenfolge | leer | — | `id` der Elemente, die ein Feld nennen; wird auf das Feld selbst gestellt. |
| `inherited-value` | Zeichenfolge | leer | — | Die Bedeutung, zu der das Feld zurückkehrt, bis es nicht sein hat. Angezeigt als vererbt - die Farbe des Sprichwortes und mit dem Zeichen "vererbt" unter dem Feld, nie als Bedeutung: die Bedeutung der Form bleibt leer. Wenn das Feld seine Bedeutung hat, wird die Abschiebebuch hier zurückgegeben. |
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
| `setState(nextState: object)` | Ja/Nein | Die Installation des Value sendet den Eingang zurück. Es gibt falsche, wenn die Textarea nicht abgeschafft ist. |
| `resetToInherited()` | Ja/Nein | Gibt das Feld auf den ursprünglichen Wert zurück, wie ein Reset-Button: das angefohlene `sf-field-reset` sendet, das Feldwert löscht und den Fokus auf das Feld zurückgibt. Gibt `false` zurück, wenn nichts zurückgesetzt werden kann, das Feld nicht verfügbar ist, es nur für Lesezugriff ist oder die Aktion abgebrochen wurde. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `null` | Der Mann ist aus dem Feld gegangen. |
| `input` | `null` | Der Wert ändert sich, wenn man ihn einführt. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | Die Person wählt „Geerbte Farbe wiederherstellen“. Dieses Ereignis ist allen solchen Feldern gemeinsam. Ein Formular empfängt sie und unterscheidet die Felder anhand von `detail.tag`. Das Ereignis kommt vor dem Leeren. `preventDefault()` erhält den Wert. Andernfalls leert sich das Feld, löst das reguläre `change` aus, zeigt den geerbten Wert und erhält den Fokus. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-textarea>`, Vertrag `smart.input-textarea` Version `1.14.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Liest sich wie ein Textfeld; eine Beschriftung oder `aria-label` benötigt wird; mit der Tastatur: `Tab`; eine gewöhnliche Berichtigung des mehrzehnfachen Texts. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-textarea` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-textarea` |

## Siehe auch

- [Textfeld](/de/smart/forms/inputs/) - eine kurze Bedeutung in einer Zeile.
- [Formatierter Text](/de/smart/forms/rich-text/) - Text mit Titeln, Listen und Links.
- [Mehrzeilenfeld in Klassen](/de/components/forms/textarea/) zeigt dasselbe Feld in statischem Markup.
- Rezepte: [„Form der Anpassung“](/de/recipes/edit/settings-form/)
